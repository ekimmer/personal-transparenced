## ADDED Requirements

### Requirement: Authenticated User Redirect from Auth Routes
The system SHALL redirect authenticated users who navigate to public auth routes (`/login`, `/signup`, `/forgot-password`, `/confirm-email`) to their role-specific dashboard.

#### Scenario: Logged-in admin visits /login
- **WHEN** an authenticated user with role `admin` navigates to `/login`
- **THEN** the system redirects to `/admin/dashboard`

#### Scenario: Logged-in tutor visits /signup
- **WHEN** an authenticated user with role `tutor` navigates to `/signup`
- **THEN** the system redirects to `/tutor/dashboard`

#### Scenario: Unauthenticated user visits /login
- **WHEN** an unauthenticated user navigates to `/login`
- **THEN** the login page renders normally without redirect

### Requirement: Post-Login Role-Based Redirect
The system SHALL redirect users to their role-specific dashboard after successful authentication, with explicit handling for edge-case roles.

#### Scenario: Standard role redirect after login
- **WHEN** a user with role `parent` successfully authenticates
- **AND** navigates to `/` (HomeRedirect)
- **THEN** the system redirects to `/parent/dashboard`

#### Scenario: Pending role redirect
- **WHEN** a user with role `pending` navigates to `/`
- **THEN** the system redirects to `/signup` for profile completion

#### Scenario: Suspended user redirect
- **WHEN** a user with group `suspended` navigates to `/`
- **THEN** the system redirects to `/permission-denied`

#### Scenario: Devops role redirect
- **WHEN** a user with role `devops` navigates to `/`
- **THEN** the system redirects to `/devops/portal`

### Requirement: DevOps Cross-Role Route Access
The system SHALL allow users with the `devops` group (or devops mode enabled) to access any role-restricted route without middleware rejection.

#### Scenario: Devops user accesses admin route
- **WHEN** a user with group `devops` navigates to `/admin/dashboard`
- **AND** the route middleware requires role `admin`
- **THEN** the `RoleMiddleware` bypasses the role check and grants access

#### Scenario: Devops user accesses tutor route
- **WHEN** a user with group `devops` navigates to `/tutor/dashboard`
- **AND** the route middleware requires role `tutor`
- **THEN** the `RoleMiddleware` bypasses the role check and grants access

#### Scenario: Non-devops user blocked from cross-role access
- **WHEN** a user with role `parent` navigates to `/admin/dashboard`
- **AND** the route middleware requires role `admin`
- **THEN** the system redirects to `/permission-denied`

### Requirement: Permission-Based Route Access Control
The system SHALL enforce granular permission checks on routes that declare required permissions in their `meta.permissions` array, using the `PermissionMiddleware` in the middleware chain.

#### Scenario: User with required permissions accesses route
- **WHEN** an authenticated `admin` user with permissions `['admin:billing:read', 'admin:billing:write']` navigates to `/admin/billing`
- **AND** the route requires permissions `['admin:billing:read', 'admin:billing:write']`
- **THEN** access is granted

#### Scenario: User missing required permissions
- **WHEN** an authenticated `admin` user with permissions `['admin:billing:read']` navigates to `/admin/billing`
- **AND** the route requires permissions `['admin:billing:read', 'admin:billing:write']`
- **THEN** the system redirects to `/permission-denied`

#### Scenario: Route with no declared permissions
- **WHEN** a route has an empty or missing `meta.permissions` array
- **THEN** the permission check is skipped and only role-based access is enforced

### Requirement: Combined Role and Permission Chain Factory
The system SHALL provide a `createFullChain(allowedGroups, requiredPermissions)` factory that builds a middleware chain enforcing authentication, role check, permission check, and logging in sequence.

#### Scenario: Full chain on admin billing route
- **WHEN** `/admin/billing` uses `createFullChain(['admin'], ['admin:billing:read', 'admin:billing:write'])`
- **THEN** the middleware chain executes: `AuthMiddleware` → `RoleMiddleware(['admin'])` → `PermissionMiddleware(['admin:billing:read', 'admin:billing:write'])` → `LoggingMiddleware`
