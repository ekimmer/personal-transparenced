import React, { Suspense, useMemo } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useUser } from '../contexts/UserContext.jsx'
import { ROUTE_CONFIG } from './config.jsx'
import { RouteGuard } from './middleware.jsx'
import RoleSwitcher from '../components/RoleSwitcher.jsx'
import PageNotFound from '../pages/templates/PageNotFound.jsx'
import LoadingSpinner from '../components/general/LoadingSpinner.jsx'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Route Error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-red-600 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Reload Page
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

const InnerRouter = () => {
  const { role: userRole, group: userGroup, isDevops, loading, user } = useUser()
  const location = useLocation()

  if (loading) {
    return <LoadingSpinner className="h-screen" size="w-16 h-16" offsetClassName="translate-y-16" />
  }

  const routes = useMemo(() => {
    const routeElements = []

    // Helper to create a route element
    const createRouteElement = (route) => {
      const componentElement = (
        <ErrorBoundary>
          <RouteGuard
            middleware={route.middleware}
            user={user}
            userRole={userRole}
            userGroup={userGroup}
            location={location}
            requiresAuth={route.meta?.requiresAuth}
          >
            <Suspense fallback={<LoadingSpinner />}>
              <route.component />
            </Suspense>
          </RouteGuard>
        </ErrorBoundary>
      )

      if (route.layout) {
        return (
          <Route key={route.path} path={route.path} element={
            <ErrorBoundary>
              <Suspense fallback={<LoadingSpinner />}>
                <route.layout />
              </Suspense>
            </ErrorBoundary>
          }>
            <Route index element={componentElement} />
          </Route>
        )
      }

      return (
        <Route key={route.path} path={route.path} element={componentElement} />
      )
    }

    // Add public routes
    Object.values(ROUTE_CONFIG.public).forEach(route => {
      routeElements.push(createRouteElement(route))
    })

    // Add role-specific routes (middleware handles access control)
    const allRoles = ['admin', 'parent', 'tutor', 'student']
    allRoles.forEach(role => {
      const roleRoutes = ROUTE_CONFIG[role]
      if (roleRoutes) {
        Object.values(roleRoutes).forEach(route => {
          routeElements.push(createRouteElement(route))
        })
      }
    })

    // Add catch-all route
    routeElements.push(
      <Route key="catch-all" path="*" element={<PageNotFound userRole={userRole} />} />
    )

    return routeElements
  }, [user, userRole, userGroup, location])

  return (
    <>
      <Routes>{routes}</Routes>
      {/* {isDevops && <RoleSwitcher />} */}
      <RoleSwitcher />
    </>
  )
}

const AppRouter = () => {
  return (
    <BrowserRouter>
      <InnerRouter />
    </BrowserRouter>
  )
}

export default AppRouter
