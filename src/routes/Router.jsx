import React, { Suspense, useMemo } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useUser } from '../contexts/UserContext.jsx';
import { ROUTE_CONFIG, getRouteByPath, isRouteAccessible } from './config.jsx';
import { RouteGuard } from './middleware.jsx';
import RoleSwitcher from '../components/RoleSwitcher.jsx';
import PageNotFound from '../pages/templates/PageNotFound.jsx';

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center h-screen">
    <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-700"></div>
  </div>
);

// Route wrapper with Suspense (deprecated - using inline Suspense instead)

// Layout wrapper component (deprecated - using nested routes instead)

// Error boundary component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Route Error:', error, errorInfo);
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
      );
    }

    return this.props.children;
  }
}

// Inner router component that can use useLocation
const InnerRouter = () => {
  const { role: userRole, isDevops, loading, user } = useUser();
  const location = useLocation();

  if (loading) {
    return <LoadingSpinner />;
  }

  // Build ALL routes upfront - middleware will handle access control
  // This fixes refresh issues where routes don't exist until role loads
  const routes = useMemo(() => {
    const routeElements = [];

    // Always include public routes
    Object.values(ROUTE_CONFIG.public).forEach(route => {
      // Create the component element with proper wrapping
      const componentElement = (
        <ErrorBoundary>
          <RouteGuard 
            middleware={route.middleware}
            user={user}
            userRole={userRole}
            location={location}
            requiresAuth={route.meta?.requiresAuth}
          >
            <Suspense fallback={<div>Loading component...</div>}>
              <route.component />
            </Suspense>
          </RouteGuard>
        </ErrorBoundary>
      );

      // If route has a layout, create a nested route structure
      if (route.layout) {
        routeElements.push(
          <Route
            key={route.path}
            path={route.path}
            element={
              <ErrorBoundary>
                <Suspense fallback={<div>Loading layout...</div>}>
                  <route.layout />
                </Suspense>
              </ErrorBoundary>
            }
          >
            <Route
              index
              element={componentElement}
            />
          </Route>
        );
      } else {
        routeElements.push(
          <Route
            key={route.path}
            path={route.path}
            element={componentElement}
          />
        );
      }
    });

    // Build ALL role-specific routes (not just current role)
    // Middleware will handle access control - this fixes refresh issues
    const allRoles = ['admin', 'parent', 'tutor', 'student'];
    allRoles.forEach(role => {
      const roleRoutes = ROUTE_CONFIG[role];
      if (roleRoutes) {
        Object.values(roleRoutes).forEach(route => {
          const componentElement = (
            <ErrorBoundary>
              <RouteGuard 
                middleware={route.middleware}
                user={user}
                userRole={userRole}
                location={location}
                requiresAuth={route.meta?.requiresAuth}
              >
                <Suspense fallback={<div>Loading component...</div>}>
                  <route.component />
                </Suspense>
              </RouteGuard>
            </ErrorBoundary>
          );

          // If route has a layout, create a nested route structure
          if (route.layout) {
            routeElements.push(
              <Route
                key={route.path}
                path={route.path}
                element={
                  <ErrorBoundary>
                    <Suspense fallback={<div>Loading layout...</div>}>
                      <route.layout />
                    </Suspense>
                  </ErrorBoundary>
                }
              >
                <Route
                  index
                  element={componentElement}
                />
              </Route>
            );
          } else {
            routeElements.push(
              <Route
                key={route.path}
                path={route.path}
                element={componentElement}
              />
            );
          }
        });
      }
    });

    // Add catch-all route only for truly invalid routes
    // This should only match routes that don't match any of the specific routes above
    routeElements.push(
      <Route
        key="catch-all"
        path="*"
        element={<PageNotFound userRole={userRole} />}
      />
    );
    return routeElements;
  }, [user, userRole, location]); // All dependencies used in useMemo

  return (
    <>
      <Routes>
        {routes}
      </Routes>
      {/* {isDevops && <RoleSwitcher />} */}
      <RoleSwitcher />
    </>
  );
};

// Main router component that provides the BrowserRouter context
const AppRouter = () => {
  return (
    <BrowserRouter>
      <InnerRouter />
    </BrowserRouter>
  );
};

// Hook for programmatic navigation with role-based routing
export const useRoleNavigation = () => {
  const { role: userRole } = useUser();
  
  const navigateToRoleRoute = (routeName, options = {}) => {
    const roleRoutes = ROUTE_CONFIG[userRole];
    if (roleRoutes && roleRoutes[routeName]) {
      const route = roleRoutes[routeName];
      if (isRouteAccessible(route.path, userRole, options.permissions)) {
        return route.path;
      }
    }
    return null;
  };

  const getRoleRoutes = () => {
    return ROUTE_CONFIG[userRole] || {};
  };

  const isRouteAvailable = (routeName) => {
    const roleRoutes = ROUTE_CONFIG[userRole];
    return roleRoutes && roleRoutes[routeName];
  };

  return {
    navigateToRoleRoute,
    getRoleRoutes,
    isRouteAvailable,
    userRole
  };
};

// Hook for route metadata
export const useRouteMetadata = () => {
  const location = useLocation();
  
  const getCurrentRoute = () => {
    return getRouteByPath(location.pathname);
  };

  const getRouteTitle = () => {
    const route = getCurrentRoute();
    return route?.meta?.title || 'TransparencEd';
  };

  const getRouteDescription = () => {
    const route = getCurrentRoute();
    return route?.meta?.description || '';
  };

  return {
    getCurrentRoute,
    getRouteTitle,
    getRouteDescription,
    currentPath: location.pathname
  };
};

export default AppRouter; 