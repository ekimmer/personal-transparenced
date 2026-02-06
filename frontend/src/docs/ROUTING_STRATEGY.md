# Routing Strategy Guide

## Recommended Approach: Hybrid Routing

Use **shared routes** for conceptually similar pages that differ mainly by data/permissions, and **role-prefixed routes** for truly role-specific functionality.

## Decision Matrix

### Use Shared Routes (`/dashboard`, `/settings`, `/calendar`) When:
- ✅ The page concept is the same across roles
- ✅ Main difference is data/permissions, not functionality
- ✅ Users might share/bookmark URLs
- ✅ You want cleaner, simpler URLs
- ✅ The page structure is similar

**Examples:**
- `/dashboard` - All roles have dashboards, just different data
- `/settings` - All roles have settings, different options
- `/calendar` - All roles have calendars, different events
- `/reports` - All roles have reports, different metrics

### Use Role-Prefixed Routes (`/admin/approvals`, `/tutor/crm`) When:
- ✅ The functionality is unique to that role
- ✅ The page doesn't exist for other roles
- ✅ You want clear separation in code organization
- ✅ The URL should clearly indicate role-specific content

**Examples:**
- `/admin/approvals` - Only admins approve users
- `/admin/system` - Only admins manage system settings
- `/tutor/crm` - Only tutors have CRM functionality
- `/parent/billings` - Only parents manage billing

## Implementation Pattern

### Shared Route Structure

```jsx
// src/routes/config.jsx
export const ROUTE_CONFIG = {
  // Shared authenticated routes
  shared: {
    dashboard: {
      path: '/dashboard',
      name: 'Dashboard',
      component: lazy(() => import('../pages/shared/Dashboard.jsx')),
      // Layout determined by role in component
      middleware: createRoleChain(['admin', 'tutor', 'parent', 'student']),
      meta: {
        title: 'Dashboard',
        requiresAuth: true,
        // Permissions checked in component
      }
    },
    settings: {
      path: '/settings',
      name: 'Settings',
      component: lazy(() => import('../pages/shared/Settings.jsx')),
      middleware: createRoleChain(['admin', 'tutor', 'parent', 'student']),
      meta: {
        title: 'Settings',
        requiresAuth: true,
      }
    },
    calendar: {
      path: '/calendar',
      name: 'Calendar',
      component: lazy(() => import('../pages/shared/Calendar.jsx')),
      middleware: createRoleChain(['admin', 'tutor', 'parent', 'student']),
      meta: {
        title: 'Calendar',
        requiresAuth: true,
      }
    },
  },
  
  // Role-specific routes
  admin: {
    approvals: {
      path: '/admin/approvals',
      // ... admin-only routes
    }
  },
  // ... other roles
}
```

### Shared Component Pattern

```jsx
// src/pages/shared/Dashboard.jsx
import { useUser } from '../../contexts/UserContext'
import AdminDashboard from '../admin/AdminDashboard'
import TutorDashboard from '../tutor/TutorDashboard'
import ParentDashboard from '../parent/ParentDashboard'
import StudentDashboard from '../student/StudentDashboard'

function Dashboard() {
  const { role } = useUser()

  // Render role-specific dashboard
  switch (role) {
    case 'admin':
      return <AdminDashboard />
    case 'tutor':
      return <TutorDashboard />
    case 'parent':
      return <ParentDashboard />
    case 'student':
      return <StudentDashboard />
    default:
      return <Navigate to="/login" />
  }
}

export default Dashboard
```

### Alternative: Single Component with Conditional Rendering

```jsx
// src/pages/shared/Dashboard.jsx
import { useUser } from '../../contexts/UserContext'
// Use your data hook (e.g. useDatabase, apiClient)

function Dashboard() {
  const { role, user } = useUser()
  const { db } = useData()  // Replace with your AWS/API data hook
  const [data, setData] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      // Fetch role-specific data
      const { data } = await db.select('dashboard_data', {
        filter: { role, user_id: user.id }
      })
      setData(data)
    }
    fetchData()
  }, [role, user])

  // Render role-specific sections
  return (
    <div>
      {role === 'admin' && <AdminDashboardContent data={data} />}
      {role === 'tutor' && <TutorDashboardContent data={data} />}
      {role === 'parent' && <ParentDashboardContent data={data} />}
      {role === 'student' && <StudentDashboardContent data={data} />}
    </div>
  )
}
```

## Migration Strategy

### Step 1: Identify Shared Routes
- Dashboard
- Settings
- Calendar
- Reports (if similar structure)

### Step 2: Create Shared Route Config
```jsx
// Add to ROUTE_CONFIG
shared: {
  dashboard: { path: '/dashboard', ... },
  settings: { path: '/settings', ... },
}
```

### Step 3: Update Router
```jsx
// In Router.jsx, add shared routes
const sharedRoutes = ROUTE_CONFIG.shared || {}
Object.values(sharedRoutes).forEach(route => {
  // Add to routes array
})
```

### Step 4: Update Navigation
```jsx
// In navigation.js
export const parent_sidebar = {
  'Dashboard': {
    to: '/dashboard',  // Changed from '/parent/dashboard'
    label: 'Dashboard',
    icon: 'Dashboard.png'
  },
  // ...
}
```

### Step 5: Create Shared Components
- Move common logic to shared components
- Keep role-specific logic in role components
- Use conditional rendering or component switching

## Benefits of This Approach

1. **Cleaner URLs**: `/dashboard` vs `/parent/dashboard`
2. **Easier Sharing**: Users can share `/dashboard` without role context
3. **Less Duplication**: Shared components reduce code duplication
4. **Better UX**: Consistent navigation across roles
5. **Flexible**: Can still use role-prefixed routes when needed

## Layout Handling

For shared routes, you can:

**Option 1: Role-based layout in component**
```jsx
function Dashboard() {
  const { role } = useUser()
  const Layout = getLayoutForRole(role) // AdminLayout, TutorLayout, etc.
  return <Layout><DashboardContent /></Layout>
}
```

**Option 2: Layout in route config (current approach)**
```jsx
dashboard: {
  path: '/dashboard',
  component: lazy(() => import('../pages/shared/Dashboard.jsx')),
  // Layout determined dynamically or use a shared layout
  layout: lazy(() => import('../layouts/AppLayout.jsx')),
}
```

## Navigation Updates

Update `src/constants/navigation.js` to use shared routes:

```jsx
export const parent_sidebar = {
  'Dashboard': {
    to: '/dashboard',  // Shared route
    label: 'Dashboard',
    icon: 'Dashboard.png'
  },
  'Students': {
    to: '/parent/students',  // Role-specific
    label: 'My Students',
    icon: 'Students.png'
  },
  'Settings': {
    to: '/settings',  // Shared route
    label: 'Settings',
    icon: 'Settings.png'
  },
}
```

## Security Considerations

1. **Route Guards**: Still enforce role checks in middleware
2. **Component-Level**: Check permissions in shared components
3. **Data Filtering**: Always filter data by role in queries
4. **UI Elements**: Conditionally show/hide based on permissions

## Example: Complete Shared Route

```jsx
// src/routes/config.jsx
shared: {
  dashboard: {
    path: '/dashboard',
    name: 'Dashboard',
    component: lazy(() => import('../pages/shared/Dashboard.jsx')),
    layout: null, // Will be determined by role in component
    middleware: createRoleChain(['admin', 'tutor', 'parent', 'student']),
    meta: {
      title: 'Dashboard',
      requiresAuth: true,
      permissions: [] // Checked in component
    }
  }
}

// src/pages/shared/Dashboard.jsx
import { useUser } from '../../contexts/UserContext'
import AdminLayout from '../../layouts/AdminLayout'
import TutorLayout from '../../layouts/TutorLayout'
// ... other layouts

function Dashboard() {
  const { role } = useUser()
  
  const getLayout = () => {
    switch (role) {
      case 'admin': return AdminLayout
      case 'tutor': return TutorLayout
      case 'parent': return ParentLayout
      case 'student': return StudentLayout
      default: return null
    }
  }
  
  const Layout = getLayout()
  const content = <DashboardContent role={role} />
  
  return Layout ? <Layout>{content}</Layout> : content
}
```

## Recommendation Summary

**Merge these routes:**
- ✅ `/dashboard` (all roles)
- ✅ `/settings` (all roles)
- ✅ `/calendar` (all roles)
- ✅ `/reports` (if structure is similar)

**Keep role-prefixed:**
- ✅ `/admin/approvals` (admin-only)
- ✅ `/admin/system` (admin-only)
- ✅ `/tutor/crm` (tutor-only)
- ✅ `/parent/billings` (parent-specific)
- ✅ `/parent/students` (parent-specific)

This gives you the best of both worlds: clean URLs for common pages, and clear separation for role-specific functionality.

