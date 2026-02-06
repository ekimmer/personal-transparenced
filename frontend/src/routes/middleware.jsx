import React from 'react';
import { Navigate } from 'react-router-dom';

// Middleware types
export const MIDDLEWARE_TYPES = {
  AUTH: 'auth',
  ROLE: 'role',
  PERMISSION: 'permission',
  FEATURE_FLAG: 'feature_flag',
  RATE_LIMIT: 'rate_limit',
  LOGGING: 'logging'
};

// Base middleware class
class BaseMiddleware {
  constructor(type, options = {}) {
    this.type = type;
    this.options = options;
  }

  async execute(context) {
    throw new Error('execute method must be implemented');
  }
}

// Authentication middleware
export class AuthMiddleware extends BaseMiddleware {
  constructor(options = {}) {
    super(MIDDLEWARE_TYPES.AUTH, options);
  }

  async execute({ user, location }) {
    if (!user || user.role === 'unsigned') {
      return {
        redirect: '/login',
        reason: 'Authentication required'
      };
    }
    return { success: true };
  }
}

// Group-based authorization middleware
// Groups: devops | admin | user | suspended (from Cognito)
export class RoleMiddleware extends BaseMiddleware {
  constructor(allowedGroups, options = {}) {
    super(MIDDLEWARE_TYPES.ROLE, { allowedGroups: allowedGroups || [], ...options });
  }

  async execute({ user, userGroup, userRole, location }) {
    if (!user) {
      return { redirect: '/login', reason: 'Authentication required' };
    }
    if (userGroup === 'suspended') {
      return { redirect: '/permission-denied', reason: 'Account suspended' };
    }
    const allowed = this.options.allowedGroups || []
    if (allowed.length === 0) return { success: true }
    const group = userGroup || userRole
    if (!allowed.includes(group) && !allowed.includes(userRole)) {
      return { redirect: '/permission-denied', reason: `Access denied for ${group}` };
    }
    return { success: true };
  }
}

// Permission-based middleware
export class PermissionMiddleware extends BaseMiddleware {
  constructor(requiredPermissions, options = {}) {
    super(MIDDLEWARE_TYPES.PERMISSION, { requiredPermissions, ...options });
  }

  async execute({ user, userRole, location }) {

    if (!user) {
      return {
        redirect: '/login',
        reason: 'Authentication required'
      };
    }

    // Check if user has required permissions
    const hasPermission = this.options.requiredPermissions.every(permission =>
      user.permissions?.includes(permission)
    );

    if (!hasPermission) {
      return {
        redirect: '/permission-denied',
        reason: 'Insufficient permissions'
      };
    }

    return { success: true };
  }
}

// Feature flag middleware
export class FeatureFlagMiddleware extends BaseMiddleware {
  constructor(featureFlag, options = {}) {
    super(MIDDLEWARE_TYPES.FEATURE_FLAG, { featureFlag, ...options });
  }

  async execute({ user, location, featureFlags }) {
    const isEnabled = featureFlags?.[this.options.featureFlag];

    if (!isEnabled) {
      return {
        redirect: '/feature-disabled',
        reason: `Feature ${this.options.featureFlag} is not enabled`
      };
    }

    return { success: true };
  }
}

// Logging middleware
export class LoggingMiddleware extends BaseMiddleware {
  constructor(options = {}) {
    super(MIDDLEWARE_TYPES.LOGGING, options);
  }

  async execute({ user, location, action }) {

    return { success: true };
  }
}

// Rate limiting middleware (basic implementation)
export class RateLimitMiddleware extends BaseMiddleware {
  constructor(limit = 100, windowMs = 15 * 60 * 1000, options = {}) {
    super(MIDDLEWARE_TYPES.RATE_LIMIT, { limit, windowMs, ...options });
    this.requests = new Map();
  }

  async execute({ user, location }) {
    const key = user?.id || location.pathname;
    const now = Date.now();
    const windowStart = now - this.options.windowMs;

    // Clean old requests
    if (this.requests.has(key)) {
      this.requests.set(key,
        this.requests.get(key).filter(timestamp => timestamp > windowStart)
      );
    } else {
      this.requests.set(key, []);
    }

    const userRequests = this.requests.get(key);

    if (userRequests.length >= this.options.limit) {
      return {
        redirect: '/rate-limit-exceeded',
        reason: 'Rate limit exceeded'
      };
    }

    userRequests.push(now);
    return { success: true };
  }
}

// Middleware chain executor
export class MiddlewareChain {
  constructor(middlewares = []) {
    this.middlewares = middlewares;
  }

  add(middleware) {
    this.middlewares.push(middleware);
    return this;
  }

  async execute(context) {
    for (const middleware of this.middlewares) {
      const result = await middleware.execute(context);

      if (!result.success) {
        return result;
      }
    }

    return { success: true };
  }
}

// Predefined middleware chains
// allowedGroups: ['devops', 'admin'] | ['devops', 'user'] etc.
export const createAuthChain = () => {
  return new MiddlewareChain([new AuthMiddleware(), new LoggingMiddleware()]);
};

export const createRoleChain = (allowedGroups) => {
  return new MiddlewareChain([
    new AuthMiddleware(),
    new RoleMiddleware(allowedGroups),
    new LoggingMiddleware()
  ]);
};

export const createPermissionChain = (requiredPermissions) => {
  return new MiddlewareChain([
    new AuthMiddleware(),
    new PermissionMiddleware(requiredPermissions),
    new LoggingMiddleware()
  ]);
};

// Route guard component using middleware
export const RouteGuard = ({ children, middleware, user, userRole, userGroup, location, featureFlags, requiresAuth }) => {
  const [isAuthorized, setIsAuthorized] = React.useState(null);
  const [redirect, setRedirect] = React.useState(null);
  const [redirectState, setRedirectState] = React.useState(null);

  React.useEffect(() => {
    const checkAuthorization = async () => {
      if (!middleware) { setIsAuthorized(true); return; }
      if (requiresAuth === false) { setIsAuthorized(true); return; }
      const context = { user, userRole, userGroup: userGroup || userRole, location, featureFlags };

      try {
        const result = await middleware.execute(context);

        // Check if middleware returned a redirect (not authorized)
        if (result.redirect) {
          setIsAuthorized(false);
          setRedirect(result.redirect);
          setRedirectState({
            from: { pathname: location.pathname },
            reason: result.reason || 'Access denied'
          });
        } else {
          // Authorized
          setIsAuthorized(true);
          setRedirect(null);
          setRedirectState(null);
        }
      } catch (error) {
        console.error('Authorization check failed:', error);
        // On error, allow access to prevent infinite redirects
        setIsAuthorized(true);
      }
    };

    checkAuthorization();
  }, [middleware, user, userRole, userGroup, location, featureFlags, requiresAuth]);

  // Show loading only if we haven't determined authorization yet
  if (isAuthorized === null) {
    return <div>Loading authorization...</div>;
  }

  // Redirect if middleware determined we should
  if (redirect) {
    return <Navigate to={redirect} state={redirectState} replace />;
  }

  return children;
}; 