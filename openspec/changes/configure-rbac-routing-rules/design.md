## Context
TransparencED uses a middleware chain pattern for route access control. Routes are defined declaratively in `routes/config.jsx` and guarded by `RouteGuard` in `routes/Router.jsx`. The middleware chain currently supports Auth, Role, Permission, FeatureFlag, RateLimit, and Logging middlewares, but only `createRoleChain` (Auth + Role + Logging) is used in practice.

Five roles exist: `admin`, `tutor`, `parent`, `student`, `devops`. Cognito groups (`devops`, `admin`, `user`, `suspended`) map to app roles. The `devops` role is a super-role for development/testing.

## Goals / Non-Goals
- **Goals:**
  - Authenticated users are redirected away from auth-only public routes
  - Post-login redirects land users on role-specific dashboards with proper edge-case handling
  - Devops users can access any role's routes for testing
  - Permission-based middleware is activated for routes that declare permissions
  - All new behavior uses the existing middleware chain pattern (no new abstractions)

- **Non-Goals:**
  - Backend route protection (already handled by `authRequired` middleware + Cognito JWT verification)
  - Changes to the Cognito group → app role mapping logic in `UserContext`
  - Implementing a full ABAC (attribute-based access control) system
  - Adding new Cognito groups or changing the group structure

## Decisions

### 1. AuthenticatedRedirectMiddleware for public route guarding
- **Decision:** Create a new `AuthenticatedRedirectMiddleware` class that checks if the user is already authenticated and redirects to their role dashboard.
- **Why:** This keeps the middleware chain pattern consistent. The alternative — adding redirect logic inside individual page components — scatters the concern and is harder to maintain.
- **Applied to:** `/login`, `/signup`, `/forgot-password`, `/confirm-email`. NOT applied to `/landing` (marketing page viewable by everyone) or invite-accept routes (which need to work for both new and existing users).

### 2. Devops bypass in RoleMiddleware
- **Decision:** Modify `RoleMiddleware.execute()` to check if `userGroup === 'devops'` or `isDevops` flag is true, and if so, always return `{ success: true }`.
- **Why:** Simpler than adding `'devops'` to every role chain in config.jsx. Single point of change. The devops role is explicitly a super-role per project conventions.
- **Alternative considered:** Adding `'devops'` to every `createRoleChain` call — rejected because it's repetitive and easy to forget on new routes.

### 3. createFullChain factory
- **Decision:** Add `createFullChain(allowedGroups, requiredPermissions)` that builds `Auth → Role → Permission → Logging`.
- **Why:** Routes that declare both role restrictions and permissions in their meta should enforce both. Keeps the existing `createRoleChain` and `createPermissionChain` factories unchanged for backward compatibility.
- **Usage:** Routes with `meta.permissions` arrays will migrate from `createRoleChain` to `createFullChain`.

### 4. Post-login redirect centralized in HomeRedirect
- **Decision:** Keep `HomeRedirect` at `/` as the canonical post-login landing, but add handling for `pending` (redirect to profile completion) and `suspended` (redirect to permission-denied with suspension message) roles.
- **Why:** The Login component already redirects to `/` on success. Centralizing role-based redirect logic in one component avoids duplication.
- **New redirect targets:**
  - `pending` → `/signup` (profile completion / onboarding flow)
  - `suspended` → `/permission-denied`
  - `unsigned` → `/landing`
  - Known role → `/{role}/dashboard` (or `/devops/portal` for devops)

### 5. Permission enforcement is additive, not replacing role checks
- **Decision:** `createFullChain` enforces role first, then permissions. A user must pass both checks.
- **Why:** Permissions are more granular than roles. Role check is the coarse gate; permission check is the fine gate. This matches the existing `meta.permissions` arrays which are scoped by role prefix (e.g., `admin:billing:write`).

## Risks / Trade-offs
- **Risk:** Devops bypass could mask real permission bugs if devops testers never see permission-denied states.
  - **Mitigation:** DevOps Experience page (`/devops/experience`) already allows role preview — the bypass only affects route-level middleware, not data access.
- **Risk:** Activating permission checks on existing routes could lock out users who don't have permissions assigned yet.
  - **Mitigation:** Task plan stages permission activation: first add the middleware infrastructure, then wire it into one route as a pilot, then expand. Permission check only applies when `requiredPermissions` array is non-empty.

## Open Questions
- Where are user permissions stored and resolved? Currently `user.permissions` is referenced in `PermissionMiddleware` but never populated in `UserContext`. Implementation will need to either populate this from DynamoDB memberships or defer permission enforcement to a follow-up change.
