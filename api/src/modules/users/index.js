/**
 * Users Module
 * 
 * Provides user management functionality including:
 * - User profile CRUD operations
 * - Email verification flows
 * - Email change flows
 * - User model with authentication fields
 * 
 * @module modules/users
 * 
 * @example
 * import { users } from 'modular-express-api';
 * 
 * // Create and mount routes
 * const userRouter = users.createRoutes({ UserModel: users.UserModel });
 * app.use('/api', userRouter);
 */

import { createUserRoutes } from './routes.js';
import { default as UserModel } from './models/User.js';
import { createProfileController } from './controllers/profileController.js';
import { createEmailController } from './controllers/emailController.js';

/**
 * Create user routes with dependencies
 * 
 * @param {Object} deps - Dependencies
 * @param {Object} deps.UserModel - Mongoose User model (optional, uses built-in if not provided)
 * @returns {Router} Express router
 */
export function createRoutes(deps = {}) {
  return createUserRoutes({
    UserModel: deps.UserModel || UserModel,
  });
}

// Export everything for flexibility
export {
  // Route creation
  createUserRoutes,
  
  // Models
  UserModel,
  
  // Controllers (for custom route composition)
  createProfileController,
  createEmailController,
};

// Default export for convenient importing
export default {
  createRoutes,
  createUserRoutes,
  UserModel,
  createProfileController,
  createEmailController,
};

