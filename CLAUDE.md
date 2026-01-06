# CLAUDE.md - Development Guide

This file provides comprehensive guidance for AI assistants (like Claude) when working with the TransparencED Tutor Insight Engine codebase. Use this as a reference for understanding architecture, patterns, and conventions.

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture & Tech Stack](#architecture--tech-stack)
3. [Project Structure](#project-structure)
4. [Code Patterns & Conventions](#code-patterns--conventions)
5. [Routing System](#routing-system)
6. [Authentication & Authorization](#authentication--authorization)
7. [Database & API Patterns](#database--api-patterns)
8. [Component Patterns](#component-patterns)
9. [Layout System](#layout-system)
10. [Common Development Tasks](#common-development-tasks)
11. [Testing & Quality](#testing--quality)
12. [Deployment](#deployment)
13. [Common Gotchas](#common-gotchas)

---

## Project Overview

**TransparencED - Tutor Insight Engine** is a comprehensive tutoring platform that provides transparency, efficiency, and insights for tutors, students, parents, and administrators.

### Key Features
- Multi-role authentication (Admin, Tutor, Parent, Student)
- Resource management and training materials
- CRM system with dual pipelines (students & tutors)
- Session tracking and scheduling
- Notes system with filtering and export
- Communication platform (messaging & email)
- Progress analytics and reporting
- Health tracking and risk assessment

---

## Architecture & Tech Stack

### Frontend Stack
- **Framework**: React 19 with Vite
- **Styling**: TailwindCSS 4.x
- **Routing**: React Router DOM v7
- **State Management**: React Context API
- **Icons**: Lucide React
- **Calendar**: react-big-calendar
- **Payments**: Stripe (@stripe/stripe-js)

### Backend Stack
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **API**: Custom API server (in `/api` directory) - Note: The API in `/api` appears to be for a different project (Brama AI). The main app uses Supabase directly.

### Development Tools
- **Build Tool**: Vite 7
- **Linting**: ESLint 9
- **Testing**: Jest
- **Package Manager**: npm

---

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Sidebar.jsx
│   ├── Header.jsx
│   ├── Resources.jsx
│   ├── CRM.jsx
│   └── ...
├── contexts/           # React Context providers
│   ├── AuthContext.jsx # Authentication state
│   └── UserContext.jsx # User role and profile state
├── hooks/              # Custom React hooks
│   ├── useSupabase.js  # Supabase operations hook
│   ├── useNavigation.js
│   └── useUserSettings.js
├── layouts/            # Layout components
│   ├── AppLayout.jsx   # Base layout with sidebar/header
│   ├── PublicLayout.jsx
│   ├── AdminLayout.jsx
│   ├── TutorLayout.jsx
│   ├── ParentLayout.jsx
│   └── StudentLayout.jsx
├── pages/              # Page components (route components)
│   ├── admin/          # Admin-specific pages
│   ├── tutor/          # Tutor-specific pages
│   ├── parent/         # Parent-specific pages
│   ├── student/        # Student-specific pages
│   ├── public/         # Public pages (landing, login, etc.)
│   └── templates/       # Reusable page templates
├── routes/             # Routing configuration
│   ├── Router.jsx      # Main router component
│   ├── config.jsx      # Route definitions and metadata
│   └── middleware.jsx  # Route guards and middleware
├── services/           # API and business logic services
│   ├── apiClient.js    # API client wrapper
│   ├── paymentService.js
│   ├── twoFactorService.js
│   └── userService.js
├── constants/          # Application constants
│   ├── navigation.js   # Sidebar navigation configs
│   └── publicThemes.js
├── utils/              # Utility functions
└── data/                # Mock data and fixtures
```

---

## Code Patterns & Conventions

### Component Structure

```jsx
// Standard component pattern
import { useState, useEffect } from 'react'
import { useUser } from '../contexts/UserContext'
import { useSupabase } from '../hooks/useSupabase'

function MyComponent() {
  const { user, role } = useUser()
  const { db, loading, error } = useSupabase()
  const [data, setData] = useState(null)

  useEffect(() => {
    // Fetch data
  }, [])

  return (
    <div className="p-6">
      {/* Component content */}
    </div>
  )
}

export default MyComponent
```

### Naming Conventions
- **Components**: PascalCase (e.g., `ParentDashboard.jsx`)
- **Hooks**: camelCase starting with "use" (e.g., `useSupabase.js`)
- **Utilities**: camelCase (e.g., `calculations.js`)
- **Constants**: camelCase (e.g., `navigation.js`)
- **Contexts**: PascalCase with "Context" suffix (e.g., `AuthContext.jsx`)

### File Organization
- One component per file
- Export default for main component
- Named exports for utilities and hooks
- Co-locate related files (e.g., component + styles)

### Styling Conventions
- Use TailwindCSS utility classes
- Prefer utility classes over custom CSS
- Use responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`)
- Common patterns:
  - `p-6` for padding
  - `flex items-center justify-between` for flex layouts
  - `bg-white rounded-lg shadow` for cards
  - `text-gray-600` for secondary text

---

## Routing System

### Route Configuration

Routes are defined in `src/routes/config.jsx` using the `ROUTE_CONFIG` object:

```jsx
{
  role: {
    routeName: {
      path: '/role/route',
      name: 'Route Name',
      component: lazy(() => import('../pages/...')),
      layout: lazy(() => import('../layouts/...')),
      middleware: createRoleChain(['role']),
      meta: {
        title: 'Page Title',
        description: 'Page description',
        requiresAuth: true,
        permissions: ['role:action']
      }
    }
  }
}
```

### Route Structure
- **Public routes**: `ROUTE_CONFIG.public.*`
- **Role-specific routes**: `ROUTE_CONFIG.admin.*`, `ROUTE_CONFIG.tutor.*`, etc.
- Each route can have:
  - `component`: The page component
  - `layout`: The layout wrapper (optional)
  - `middleware`: Route guard (role/permission checks)
  - `meta`: Metadata (title, description, permissions)

### Adding a New Route

1. Add route definition to `src/routes/config.jsx`:
```jsx
parent: {
  newPage: {
    path: '/parent/new-page',
    name: 'New Page',
    component: lazy(() => import('../pages/parent/NewPage.jsx')),
    layout: lazy(() => import('../layouts/ParentLayout.jsx')),
    middleware: createRoleChain(['parent']),
    meta: {
      title: 'New Page',
      requiresAuth: true,
      permissions: ['parent:read']
    }
  }
}
```

2. Create the page component in `src/pages/parent/NewPage.jsx`
3. Add navigation item to `src/constants/navigation.js` if needed:
```jsx
export const parent_sidebar = {
  // ... existing items
  'New Page': {
    to: '/parent/new-page',
    label: 'New Page'
  }
}
```

### Route Guards

Routes use middleware chains defined in `src/routes/middleware.jsx`:
- `createRoleChain(['admin'])`: Requires specific role
- `createPermissionChain(['admin:read'])`: Requires specific permission

The `RouteGuard` component in `Router.jsx` handles access control automatically.

---

## Authentication & Authorization

### Authentication Flow

1. **AuthContext** (`src/contexts/AuthContext.jsx`):
   - Manages authentication state
   - Provides `login`, `logout`, `signup`, `signInWithGoogle`
   - Uses `apiClient` for API calls
   - Handles session management

2. **UserContext** (`src/contexts/UserContext.jsx`):
   - Wraps AuthContext
   - Manages user role state
   - Supports role switching for devops users
   - Provides `role`, `user`, `loading`, `isDevops`

### Using Authentication

```jsx
import { useAuth } from '../contexts/AuthContext'
import { useUser } from '../contexts/UserContext'

function MyComponent() {
  const { user, login, logout } = useAuth()
  const { role, isDevops } = useUser()

  // Check if user is authenticated
  if (!user) {
    return <div>Please log in</div>
  }

  // Check role
  if (role !== 'admin') {
    return <div>Access denied</div>
  }
}
```

### Role System

Roles:
- `unsigned`: Not logged in
- `pending`: Account created but not approved
- `admin`: Administrator
- `tutor`: Tutor
- `parent`: Parent
- `student`: Student
- `devops`: Special role for development (can switch roles)

### Permission System

Permissions follow the pattern: `role:resource:action`
- Examples: `admin:read`, `tutor:students:write`, `parent:billing:read`

---

## Database & API Patterns

### Supabase Integration

The app uses Supabase for database operations. Use the `useSupabase` hook:

```jsx
import { useSupabase } from '../hooks/useSupabase'

function MyComponent() {
  const { db, loading, error } = useSupabase()

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await db.select('table_name', {
        filter: { column: 'value' },
        orderBy: { column: 'created_at', ascending: false },
        limit: 10
      })
      
      if (error) {
        console.error('Error:', error)
        return
      }
      
      setData(data)
    }
    
    fetchData()
  }, [])

  // Insert
  const handleCreate = async () => {
    const { data, error } = await db.insert('table_name', {
      column1: 'value1',
      column2: 'value2'
    })
  }

  // Update
  const handleUpdate = async (id) => {
    const { data, error } = await db.update('table_name', 
      { column: 'new_value' },
      { id }
    )
  }

  // Delete
  const handleDelete = async (id) => {
    const { data, error } = await db.delete('table_name', { id })
  }
}
```

### API Client

For API calls (if using the API server), use `apiClient`:

```jsx
import apiClient from '../services/apiClient'

// Auth operations
const { user, session } = await apiClient.auth.signInWithPassword({ email, password })
const { user } = await apiClient.auth.signUp({ email, password, fullName })
await apiClient.auth.signOut()

// Database operations (if API server is used)
const { data } = await apiClient.get('/endpoint')
const { data } = await apiClient.post('/endpoint', payload)
```

### Error Handling

Always handle errors from Supabase/API calls:

```jsx
const { data, error } = await db.select('table')

if (error) {
  console.error('Database error:', error)
  // Show user-friendly error message
  return
}

// Use data
```

---

## Component Patterns

### Layout Components

Layouts wrap pages and provide consistent structure:

```jsx
// src/layouts/ParentLayout.jsx
import { parent_sidebar } from '../constants/navigation'
import AppLayout from './AppLayout'

function ParentLayout() {
  const routeTitles = {
    '/parent/dashboard': 'Dashboard',
    '/parent/students': 'My Students',
    // ...
  }

  return (
    <AppLayout
      sidebarItems={parent_sidebar}
      routeTitles={routeTitles}
      defaultTitle="Parent Dashboard"
    />
  )
}
```

### Page Components

Pages are route components that render inside layouts:

```jsx
// src/pages/parent/Dashboard.jsx
import { useUser } from '../../contexts/UserContext'
import { useSupabase } from '../../hooks/useSupabase'

function ParentDashboard() {
  const { user, role } = useUser()
  const { db, loading } = useSupabase()

  // Page content
  return (
    <div>
      <h1>Dashboard</h1>
      {/* Content */}
    </div>
  )
}

export default ParentDashboard
```

### Reusable Components

Components in `src/components/` are reusable across pages:

```jsx
// Example: Sidebar component
import { Link, useLocation } from 'react-router-dom'

function Sidebar({ items }) {
  const location = useLocation()
  
  return (
    <nav>
      {Object.entries(items).map(([key, item]) => (
        <Link
          key={key}
          to={item.to}
          className={location.pathname === item.to ? 'active' : ''}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  )
}
```

---

## Layout System

### AppLayout

The base layout (`AppLayout.jsx`) provides:
- Sidebar navigation
- Header with title and notifications
- Content area with `<Outlet />` for nested routes

### Role-Specific Layouts

Each role has its own layout wrapper:
- `AdminLayout.jsx` → Uses `admin_sidebar`
- `TutorLayout.jsx` → Uses `tutor_sidebar`
- `ParentLayout.jsx` → Uses `parent_sidebar`
- `StudentLayout.jsx` → Uses `student_sidebar`
- `PublicLayout.jsx` → Public pages (landing, login, etc.)

### Layout Props

`AppLayout` accepts:
- `sidebarItems`: Navigation items from `constants/navigation.js`
- `routeTitles`: Object mapping paths to page titles
- `defaultTitle`: Default title if route not found
- `issueCounts`: Notification counts (optional)
- `bgColor`: Background color class (optional)
- `maxWidth`: Max width constraint (optional)

---

## Common Development Tasks

### Adding a New Page

1. **Create page component**:
```jsx
// src/pages/parent/NewPage.jsx
function NewPage() {
  return <div>New Page Content</div>
}
export default NewPage
```

2. **Add route** in `src/routes/config.jsx`:
```jsx
parent: {
  newPage: {
    path: '/parent/new-page',
    component: lazy(() => import('../pages/parent/NewPage.jsx')),
    layout: lazy(() => import('../layouts/ParentLayout.jsx')),
    middleware: createRoleChain(['parent']),
    meta: { title: 'New Page', requiresAuth: true }
  }
}
```

3. **Add navigation** in `src/constants/navigation.js`:
```jsx
export const parent_sidebar = {
  // ... existing
  'New Page': {
    to: '/parent/new-page',
    label: 'New Page'
  }
}
```

4. **Add route title** in layout:
```jsx
// src/layouts/ParentLayout.jsx
const routeTitles = {
  '/parent/new-page': 'New Page',
  // ... existing
}
```

### Fetching Data from Supabase

```jsx
import { useSupabase } from '../hooks/useSupabase'
import { useState, useEffect } from 'react'

function MyComponent() {
  const { db, loading, error } = useSupabase()
  const [data, setData] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const { data, error } = await db.select('table_name', {
        filter: { status: 'active' },
        orderBy: { column: 'created_at', ascending: false }
      })
      
      if (error) {
        console.error('Error:', error)
        return
      }
      
      setData(data || [])
    }
    
    fetchData()
  }, [])

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>

  return (
    <div>
      {data.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  )
}
```

### Creating a Form with Validation

```jsx
import { useState } from 'react'
import { useSupabase } from '../hooks/useSupabase'

function MyForm() {
  const { db } = useSupabase()
  const [formData, setFormData] = useState({ name: '', email: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const validate = () => {
    const newErrors = {}
    if (!formData.name) newErrors.name = 'Name is required'
    if (!formData.email) newErrors.email = 'Email is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmitting(true)
    const { data, error } = await db.insert('table_name', formData)
    setSubmitting(false)

    if (error) {
      setErrors({ submit: error.message })
      return
    }

    // Success - reset form or redirect
    setFormData({ name: '', email: '' })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        className={errors.name ? 'border-red-500' : ''}
      />
      {errors.name && <span className="text-red-500">{errors.name}</span>}
      
      <button type="submit" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  )
}
```

### Adding a Modal/Dialog

```jsx
import { useState } from 'react'

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Modal Title</h2>
            <p>Modal content</p>
            <button
              onClick={() => setIsOpen(false)}
              className="mt-4 px-4 py-2 bg-gray-200 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
```

---

## Testing & Quality

### Running Tests

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

### Linting

```bash
npm run lint         # Run ESLint
```

### Code Quality Guidelines

1. **Always handle loading and error states**
2. **Use TypeScript-style JSDoc comments for complex functions**
3. **Keep components focused and single-purpose**
4. **Extract reusable logic into custom hooks**
5. **Use meaningful variable and function names**
6. **Handle edge cases (empty data, null values, etc.)**

---

## Deployment

### Environment Variables

Required environment variables (`.env.local`):
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_PROD_SUPABASE_URL=your_prod_supabase_url
VITE_PROD_SUPABASE_ANON_KEY=your_prod_supabase_anon_key
VITE_APP_URL=http://localhost:5173
```

### Build Commands

```bash
npm run build        # Build for production
npm run preview      # Preview production build
```

### Vercel Deployment

1. Connect GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

---

## Common Gotchas

### 1. Route Not Rendering

**Problem**: Route doesn't appear or shows 404

**Solutions**:
- Check route is defined in `src/routes/config.jsx`
- Verify route path matches exactly (including leading `/`)
- Ensure layout is properly imported
- Check middleware allows current user role
- Verify component file exists and exports default

### 2. Authentication Issues

**Problem**: User can't log in or gets logged out

**Solutions**:
- Check `AuthContext` is wrapping the app in `main.jsx`
- Verify Supabase credentials in `.env.local`
- Check if user account is approved (pending users can't log in)
- Check browser console for API errors
- Verify API server is running (if using custom API)

### 3. Data Not Loading

**Problem**: Supabase queries return empty or error

**Solutions**:
- Check RLS (Row Level Security) policies in Supabase
- Verify table name is correct (case-sensitive)
- Check filter conditions match database schema
- Ensure user has proper permissions
- Check network tab for actual API responses

### 4. Layout Not Showing

**Problem**: Page renders but layout (sidebar/header) missing

**Solutions**:
- Verify route has `layout` property in config
- Check layout component exists and exports default
- Ensure `AppLayout` uses `<Outlet />` for nested routes
- Verify route is nested correctly in Router

### 5. Role Switching Not Working

**Problem**: Can't switch roles in development

**Solutions**:
- Check `isDevops` is true (requires `devops` role or localhost)
- Verify `RoleSwitcher` component is rendered in Router
- Check localStorage for role override
- Ensure `changeRole` function is called correctly

### 6. Styling Issues

**Problem**: Tailwind classes not applying

**Solutions**:
- Check Tailwind config includes correct content paths
- Verify class names are correct (no typos)
- Check if classes are being overridden by other styles
- Ensure Tailwind is properly imported in `index.css`
- Try rebuilding (`npm run build`)

### 7. Navigation Not Updating

**Problem**: Sidebar doesn't highlight current route

**Solutions**:
- Check `useLocation` hook is used in Sidebar
- Verify route paths match exactly (including trailing slashes)
- Ensure navigation items in `constants/navigation.js` match route paths

---

## Quick Reference

### Key Files
- **Router**: `src/routes/Router.jsx`
- **Route Config**: `src/routes/config.jsx`
- **Auth**: `src/contexts/AuthContext.jsx`
- **User**: `src/contexts/UserContext.jsx`
- **Supabase Hook**: `src/hooks/useSupabase.js`
- **Navigation**: `src/constants/navigation.js`
- **Base Layout**: `src/layouts/AppLayout.jsx`

### Common Imports

```jsx
// Contexts
import { useAuth } from '../contexts/AuthContext'
import { useUser } from '../contexts/UserContext'

// Hooks
import { useSupabase } from '../hooks/useSupabase'
import { useLocation, useNavigate } from 'react-router-dom'

// Components
import Sidebar from '../components/Sidebar'
import { Header } from '../components/Header'
```

### Common Patterns

```jsx
// Loading state
if (loading) return <div>Loading...</div>

// Error state
if (error) return <div>Error: {error.message}</div>

// Empty state
if (!data || data.length === 0) return <div>No data</div>

// Protected route check
const { user, role } = useUser()
if (!user || role !== 'admin') {
  return <Navigate to="/permission-denied" />
}
```

---

## Additional Resources

- **README.md**: General project overview and setup
- **TODO.md**: Development priorities and roadmap
- **STRIPE_SETUP.md**: Payment integration guide
- **src/docs/ROUTE_OPTIMIZATION.md**: Route optimization notes

---

**Last Updated**: 2025-01-XX
**Maintained By**: Development Team

