/**
 * Authentication Module
 * 
 * Provides comprehensive authentication functionality including:
 * - Email/password authentication
 * - Google OAuth integration
 * - SSO (passwordless) authentication
 * - JWT token management
 * - Password reset flows
 * 
 * @module modules/auth
 * 
 * @example
 * import { auth } from 'modular-express-api';
 * import UserModel from './models/User';
 * 
 * // Configure passport strategies
 * auth.configurePassport({ UserModel });
 * 
 * // Create and mount routes
 * const authRouter = auth.createRoutes({ UserModel });
 * app.use('/api', authRouter);
 * 
 * // Use middleware on protected routes
 * app.get('/api/protected', auth.requireAuth, (req, res) => {
 *   res.json({ user: req.user });
 * });
 */

import { createAuthRoutes } from './routes.js';
import { 
  configurePassport, 
  requireAuth, 
  requireSignin,
  createLocalStrategy,
  createJwtStrategy,
} from './strategies/index.js';
import {
  generateAccessToken,
  generateRefreshToken,
  generatePurposeToken,
  verifyToken,
  extractToken,
  setAuthCookies,
  clearAuthCookies,
} from './services/tokenService.js';
import { createSigninController } from './controllers/signinController.js';
import { createSignupController } from './controllers/signupController.js';
import { createSSOController } from './controllers/ssoController.js';
import { createPasswordController } from './controllers/passwordController.js';

/**
 * Auth module configuration state
 */
let isConfigured = false;

/**
 * Configure the auth module
 * 
 * @param {Object} options - Configuration options
 * @param {Object} options.UserModel - Mongoose User model
 * @param {Function} options.onUnverifiedUser - Callback for unverified users
 * @param {Function} options.onNewAccount - Callback for new accounts
 * 
 * @example
 * auth.configure({
 *   UserModel,
 *   onUnverifiedUser: async (user) => {
 *     await sendVerificationEmail(user);
 *     return { message: 'Check your email' };
 *   }
 * });
 */
export function configure(options) {
  configurePassport(options);
  isConfigured = true;
}

/**
 * Create auth routes with dependencies
 * 
 * @param {Object} deps - Dependencies
 * @param {Object} deps.UserModel - Mongoose User model
 * @returns {Router} Express router
 */
export function createRoutes(deps) {
  return createAuthRoutes(deps);
}

// Export everything for flexibility
export {
  // Route creation
  createAuthRoutes,
  
  // Strategies
  configurePassport,
  createLocalStrategy,
  createJwtStrategy,
  
  // Middleware
  requireAuth,
  requireSignin,
  
  // Token services
  generateAccessToken,
  generateRefreshToken,
  generatePurposeToken,
  verifyToken,
  extractToken,
  setAuthCookies,
  clearAuthCookies,
  
  // Controllers (for custom route composition)
  createSigninController,
  createSignupController,
  createSSOController,
  createPasswordController,
};

// Default export for convenient importing
export default {
  configure,
  createRoutes,
  createAuthRoutes,
  configurePassport,
  requireAuth,
  requireSignin,
  generateAccessToken,
  generateRefreshToken,
  generatePurposeToken,
  verifyToken,
  extractToken,
  setAuthCookies,
  clearAuthCookies,
};

