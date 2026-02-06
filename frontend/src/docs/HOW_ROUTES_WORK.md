# How Routes Work - Current System Explained

## Current Route System

### How It Works Now

1. **Route Building**: Routes are built from `ROUTE_CONFIG` in `src/routes/config.jsx`
2. **Dynamic Building**: Routes are built based on `userRole` from `UserContext`
3. **Access Control**: `RouteGuard` middleware checks permissions before allowing access

### Route Structure

```
ROUTE_CONFIG = {
  public: { ... },      // Always accessible
  admin: { ... },       // Admin routes
  parent: { ... },      // Parent routes
  tutor: { ... },       // Tutor routes
  student: { ... }     // Student routes
}
```

### Current Flow

1. **App loads** → `UserContext` initializes
2. **AuthContext** loads user session
3. **UserContext** reads role from:
   - localStorage (if in dev mode)
   - authRole from AuthContext
4. **Router** builds routes based on `userRole`
5. **RouteGuard** checks permissions when accessing routes

## Problems Identified

### 1. Refresh Issue ✅ FIXED
**Problem**: On page refresh, role starts as "unsigned", so routes don't exist until role loads from localStorage.

**Solution**: 
- ✅ **Build ALL routes upfront** (not just for current role)
- ✅ Middleware handles access control
- ✅ Routes always exist, preventing 404s on refresh

### 2. Route Complexity
**Current**: Routes only built for current role
**Fixed**: Routes built for all roles, middleware controls access

### 3. Role Loading
**Current**: Role loads asynchronously from localStorage
**Status**: Still async, but routes exist so navigation works

## Route Structure Recommendation

### Should You Use Shared Routes?

**YES** - For common features like dashboard, settings, calendar.

**Benefits**:
- ✅ Cleaner URLs: `/dashboard` vs `/parent/dashboard`
- ✅ Easier sharing/bookmarking
- ✅ Less code duplication
- ✅ Better UX
- ✅ Routes always exist (no refresh issues)

**Keep Role-Prefixed For**:
- Role-specific features: `/admin/approvals`, `/tutor/crm`
- Unique functionality that doesn't exist for other roles

### Recommended Structure

```javascript
ROUTE_CONFIG = {
  public: { ... },
  
  // Shared routes - same concept, different data
  shared: {
    dashboard: { path: '/dashboard', ... },
    settings: { path: '/settings', ... },
    calendar: { path: '/calendar', ... },
  },
  
  // Role-specific routes - unique features
  admin: {
    approvals: { path: '/admin/approvals', ... },
    system: { path: '/admin/system', ... },
  },
  parent: {
    students: { path: '/parent/students', ... },
    billings: { path: '/parent/billings', ... },
  },
  tutor: {
    crm: { path: '/tutor/crm', ... },
  },
  student: {
    jobs: { path: '/student/jobs', ... },
  }
}
```

## Current Route Building (After Fix)

### Before (Problematic)
```javascript
// Only builds routes for current role
if (userRole && userRole !== 'unsigned') {
  const roleRoutes = ROUTE_CONFIG[userRole];
  // Build routes...
}
// ❌ On refresh: role is "unsigned", routes don't exist
```

### After (Fixed)
```javascript
// Build ALL routes upfront
const allRoles = ['admin', 'parent', 'tutor', 'student'];
allRoles.forEach(role => {
  const roleRoutes = ROUTE_CONFIG[role];
  // Build routes for all roles...
});
// ✅ Routes always exist, middleware controls access
```

## How Access Control Works

1. **Route exists** (always built)
2. **User navigates** to route
3. **RouteGuard** checks:
   - Is user authenticated?
   - Does user have required role?
   - Does user have required permissions?
4. **If authorized**: Show page
5. **If not authorized**: Redirect to login or permission denied

## Migration to Shared Routes

### Step 1: Add Shared Routes
```javascript
// src/routes/config.jsx
export const ROUTE_CONFIG = {
  // ... existing public routes
  
  shared: {
    dashboard: {
      path: '/dashboard',
      component: lazy(() => import('../pages/shared/Dashboard.jsx')),
      middleware: createRoleChain(['admin', 'parent', 'tutor', 'student']),
      // Layout determined by role in component
    },
    settings: {
      path: '/settings',
      component: lazy(() => import('../pages/shared/Settings.jsx')),
      middleware: createRoleChain(['admin', 'parent', 'tutor', 'student']),
    },
  },
  
  // Keep role-specific routes
  admin: { ... },
  parent: { ... },
}
```

### Step 2: Update Router
```javascript
// In Router.jsx, add shared routes
const allRoles = ['admin', 'parent', 'tutor', 'student'];
const sharedRoutes = ROUTE_CONFIG.shared || {};

// Build shared routes
Object.values(sharedRoutes).forEach(route => {
  // Add to routes...
});

// Build role-specific routes
allRoles.forEach(role => {
  // ... existing code
});
```

### Step 3: Update Navigation
```javascript
// src/constants/navigation.js
export const parent_sidebar = {
  'Dashboard': {
    to: '/dashboard',  // Changed from '/parent/dashboard'
    icon: 'Home.svg'
  },
  'Settings': {
    to: '/settings',  // Changed from '/parent/settings'
    icon: 'Settings.svg'
  },
  'Students': {
    to: '/parent/students',  // Keep role-specific
    icon: 'People.svg'
  },
}
```

## Summary

### What Changed
1. ✅ **Routes always built** - No more refresh issues
2. ✅ **Simpler logic** - No conditional route building
3. ✅ **Middleware handles access** - Routes exist, access is controlled

### What to Do Next
1. **Keep current structure** for now (it works)
2. **Consider shared routes** for dashboard, settings, calendar
3. **Keep role-prefixed** for unique features

### Current State
- ✅ Routes work on refresh
- ✅ Role switching works
- ✅ Access control works
- ⚠️ Could be simplified with shared routes (optional improvement)

