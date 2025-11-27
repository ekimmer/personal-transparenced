/**
 * Middleware Infrastructure Module
 * 
 * Provides reusable Express middleware
 * 
 * @module infrastructure/middleware
 */

export {
  createRateLimiter,
  authRateLimiter,
  apiRateLimiter,
  strictRateLimiter,
} from './rateLimiter.js';

