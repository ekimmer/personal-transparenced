import { useNavigate, useLocation } from 'react-router-dom';
import { useRoutePreloader } from '../utils/routePreloader';
import { useState, useCallback } from 'react';

export const useNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { preloadRoute, preloadOnHover } = useRoutePreloader();
  const [isNavigating, setIsNavigating] = useState(false);

  // Enhanced navigate function with preloading
  const navigateWithPreload = useCallback(async (to, options = {}) => {
    try {
      setIsNavigating(true);
      
      // Preload the route before navigating
      const routePath = typeof to === 'string' ? to : to.pathname;
      
      // Try to preload the route if it's not already loaded
      if (!routePreloader.isRoutePreloaded(routePath)) {
        // This would need to be implemented based on your route structure
        // For now, we'll just navigate normally
        console.log(`Preloading route: ${routePath}`);
      }
      
      // Small delay to ensure smooth transition
      await new Promise(resolve => setTimeout(resolve, 50));
      
      navigate(to, options);
    } catch (error) {
      console.error('Navigation error:', error);
      // Fallback to normal navigation
      navigate(to, options);
    } finally {
      setIsNavigating(false);
    }
  }, [navigate]);

  // Create hover handlers for preloading
  const createHoverHandlers = useCallback((routePath, importFn, delay = 200) => {
    return preloadOnHover(routePath, importFn, delay);
  }, [preloadOnHover]);

  // Check if a route is preloaded
  const isRoutePreloaded = useCallback((routePath) => {
    return routePreloader.isRoutePreloaded(routePath);
  }, []);

  // Get current route info
  const currentRoute = {
    pathname: location.pathname,
    search: location.search,
    hash: location.hash,
    state: location.state
  };

  return {
    navigate: navigateWithPreload,
    navigateImmediate: navigate, // For cases where you don't want preloading
    createHoverHandlers,
    isRoutePreloaded,
    isNavigating,
    currentRoute,
    location
  };
};

// Hook for creating navigation links with preloading
export const useNavigationLink = (to, importFn) => {
  const { createHoverHandlers, isRoutePreloaded } = useNavigation();
  
  const hoverHandlers = createHoverHandlers(to, importFn);
  const isPreloaded = isRoutePreloaded(to);
  
  return {
    ...hoverHandlers,
    isPreloaded,
    className: isPreloaded ? 'route-preloaded' : 'route-not-preloaded'
  };
};
