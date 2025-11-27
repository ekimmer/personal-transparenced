/**
 * Modular Express API
 * 
 * A generic, modular Express API with authentication, user management,
 * and infrastructure utilities.
 * 
 * @module modular-express-api
 * 
 * @example
 * import {
 *   createApp,
 *   connectDatabase,
 *   auth,
 *   users,
 *   rateLimiter,
 * } from 'modular-express-api';
 * 
 * // Create Express app with middleware
 * const app = createApp({
 *   cors: { origins: ['http://localhost:3000'] },
 *   logging: 'dev'
 * });
 * 
 * // Connect to database
 * await connectDatabase(process.env.MONGODB_URI);
 * 
 * // Configure auth module
 * auth.configurePassport({ UserModel: users.UserModel });
 * 
 * // Mount routes
 * app.use('/api', auth.createRoutes({ UserModel: users.UserModel }));
 * app.use('/api', users.createRoutes());
 * 
 * app.listen(3000);
 */

// Infrastructure exports
export {
  createApp,
  startServer,
} from './infrastructure/server/index.js';

export {
  connectDatabase,
  disconnectDatabase,
  getConnectionStatus,
  getConnection,
  getMongoose,
} from './infrastructure/database/index.js';

export {
  createRateLimiter,
  authRateLimiter,
  apiRateLimiter,
  strictRateLimiter,
} from './infrastructure/middleware/index.js';

// Shared services
export {
  getEmailProvider,
  setEmailProvider,
  EmailProvider,
  SendGridProvider,
} from './shared/services/email/index.js';

// Configuration
export { default as config, validateConfig, get as getConfig } from './shared/config/index.js';

// Modules
export * as auth from './modules/auth/index.js';
export * as users from './modules/users/index.js';

// Re-export commonly used items at top level for convenience
export { UserModel } from './modules/users/models/index.js';
export { requireAuth, requireSignin } from './modules/auth/strategies/index.js';

