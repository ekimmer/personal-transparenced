import rateLimit from 'express-rate-limit';
import config from '../../shared/config/index.js';

/**
 * Create a rate limiter middleware with custom options
 * 
 * @param {Object} options - Rate limiter options
 * @param {number} options.windowMs - Time window in milliseconds (default: 60000)
 * @param {number} options.max - Maximum requests per window (default: 100)
 * @param {string} options.message - Error message when limit exceeded
 * @param {boolean} options.standardHeaders - Include standard rate limit headers (default: true)
 * @param {boolean} options.legacyHeaders - Include legacy X-RateLimit headers (default: false)
 * @param {Function} options.keyGenerator - Custom key generator function
 * @param {Function} options.handler - Custom handler when limit exceeded
 * @returns {Function} Express middleware
 * 
 * @example
 * // Basic usage
 * app.use('/api', createRateLimiter({ max: 100 }));
 * 
 * @example
 * // Strict rate limiting for auth endpoints
 * app.use('/api/auth', createRateLimiter({
 *   windowMs: 60000,
 *   max: 5,
 *   message: 'Too many attempts, please try again later.'
 * }));
 */
export function createRateLimiter(options = {}) {
  const defaultOptions = {
    windowMs: 60000, // 1 minute
    max: 100,
    message: 'Too many requests, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
  };

  return rateLimit({
    ...defaultOptions,
    ...options,
  });
}

/**
 * Pre-configured rate limiter for authentication endpoints
 * Uses configuration from config.rateLimit.auth
 * 
 * @param {Object} overrides - Override default auth rate limit options
 * @returns {Function} Express middleware
 * 
 * @example
 * router.post('/signin', authRateLimiter(), signinController);
 */
export function authRateLimiter(overrides = {}) {
  return createRateLimiter({
    windowMs: config.rateLimit.auth.windowMs,
    max: config.rateLimit.auth.max,
    message: config.rateLimit.auth.message,
    standardHeaders: true,
    legacyHeaders: false,
    ...overrides,
  });
}

/**
 * Pre-configured rate limiter for general API endpoints
 * More lenient than auth rate limiter
 * 
 * @param {Object} overrides - Override default options
 * @returns {Function} Express middleware
 * 
 * @example
 * app.use('/api', apiRateLimiter());
 */
export function apiRateLimiter(overrides = {}) {
  return createRateLimiter({
    windowMs: 60000, // 1 minute
    max: 100, // 100 requests per minute
    message: 'Too many requests, please try again later.',
    ...overrides,
  });
}

/**
 * Pre-configured strict rate limiter for sensitive operations
 * Very limited requests per window
 * 
 * @param {Object} overrides - Override default options
 * @returns {Function} Express middleware
 * 
 * @example
 * router.post('/password-reset', strictRateLimiter(), passwordResetController);
 */
export function strictRateLimiter(overrides = {}) {
  return createRateLimiter({
    windowMs: 3600000, // 1 hour
    max: 3, // Only 3 requests per hour
    message: 'Too many attempts. Please try again in an hour.',
    ...overrides,
  });
}

export default createRateLimiter;

