# Change: Configure RBAC Routing Rules for Authenticated Users

## Why
The current routing system has a middleware chain (`Auth → Role → Logging`) but several behaviors are missing or incomplete: authenticated users can still visit `/login` and `/signup`, there's no centralized post-login redirect beyond the `/` HomeRedirect, devops users are locked to `/devops/*` routes and can't preview other role pages via the router, and the `createPermissionChain` factory exists but is never used in any route config. These gaps lead to confusing navigation states and an underutilized permission model.

## What Changes
- Add authenticated-user redirect middleware that bounces logged-in users away from public auth routes (`/login`, `/signup`, `/forgot-password`) to their role dashboard
- Formalize post-login redirect behavior: after successful login, users land on their role-specific dashboard; handle edge cases for `pending`, `suspended`, and unknown roles
- Grant devops users cross-role route access so they can navigate admin, tutor, parent, and student routes without middleware rejection
- Activate the permission-based middleware (`createPermissionChain`) and wire it into routes that declare `meta.permissions`, enabling granular access control alongside role checks
- Add a `createFullChain(allowedGroups, requiredPermissions)` factory that combines role and permission checks in a single chain

## Impact
- Affected specs: `rbac-routing` (new capability)
- Affected code:
  - `frontend/src/routes/middleware.jsx` — new `AuthenticatedRedirectMiddleware`, update `RoleMiddleware` for devops bypass, new `createFullChain` factory
  - `frontend/src/routes/config.jsx` — add middleware to public auth routes, wire `createFullChain` on routes with permissions
  - `frontend/src/components/HomeRedirect.jsx` — align redirect logic with new rules (pending/suspended handling)
  - `frontend/src/contexts/UserContext.jsx` — no changes expected (role resolution stays as-is)
  - `frontend/src/routes/Router.jsx` — no structural changes expected
