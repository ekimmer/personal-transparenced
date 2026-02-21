## 1. Middleware Infrastructure
- [ ] 1.1 Add `AuthenticatedRedirectMiddleware` class to `frontend/src/routes/middleware.jsx` that redirects authenticated users to their role dashboard
- [ ] 1.2 Add devops bypass logic to `RoleMiddleware.execute()` — if `userGroup === 'devops'` or context indicates devops mode, return `{ success: true }`
- [ ] 1.3 Add `createFullChain(allowedGroups, requiredPermissions)` factory to `frontend/src/routes/middleware.jsx`
- [ ] 1.4 Add `createAuthenticatedRedirectChain()` factory that builds `AuthenticatedRedirectMiddleware → LoggingMiddleware`

## 2. Route Configuration
- [ ] 2.1 Add `middleware: createAuthenticatedRedirectChain()` to public auth routes in `routes/config.jsx`: `/login`, `/signup`, `/forgot-password`, `/confirm-email`
- [ ] 2.2 Migrate routes with non-empty `meta.permissions` from `createRoleChain` to `createFullChain` (admin billing, admin settings, parent settings, tutor settings, student settings, and other routes with `permissions` arrays)

## 3. HomeRedirect Updates
- [ ] 3.1 Add `pending` role handling to `HomeRedirect.jsx` — redirect to `/signup`
- [ ] 3.2 Add `suspended` group handling to `HomeRedirect.jsx` — redirect to `/permission-denied`

## 4. Validation
- [ ] 4.1 Manually verify: authenticated admin visiting `/login` is redirected to `/admin/dashboard`
- [ ] 4.2 Manually verify: devops user can navigate to `/admin/dashboard`, `/tutor/dashboard`, `/parent/dashboard`, `/student/dashboard`
- [ ] 4.3 Manually verify: unauthenticated user can still access `/login`, `/signup`, `/landing` normally
- [ ] 4.4 Manually verify: user with `pending` role at `/` is redirected to `/signup`
