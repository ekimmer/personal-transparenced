/**
 * Example Server
 * 
 * Demonstrates how to use the modular API components
 */

import {
  createApp,
  startServer,
  connectDatabase,
  config,
  validateConfig,
  auth,
  users,
} from './index.js';

/**
 * Main server initialization
 */
async function main() {
  try {
    // Validate required configuration
    validateConfig();

    // Create Express app with configured middleware
    const app = createApp({
      cors: {
        origins: config.cors.origins,
        credentials: config.cors.credentials,
      },
      logging: 'dev',
      trustProxy: 1,
      static: 'static',
    });

    // Connect to database
    await connectDatabase(config.database.uri);

    // Configure authentication strategies
    auth.configurePassport({
      UserModel: users.UserModel,
      onUnverifiedUser: async (user) => {
        // Custom handler for unverified users during login
        return { message: 'Please verify your email' };
      },
      onNewAccount: async (user) => {
        // Custom handler for new accounts
        return { message: 'Please check your email to activate your account' };
      },
    });

    // Create and mount auth routes
    const authRouter = auth.createRoutes({ UserModel: users.UserModel });
    app.use('/api', authRouter);

    // Create and mount user routes
    const userRouter = users.createRoutes({ UserModel: users.UserModel });
    app.use('/api', userRouter);

    // Root route
    app.get('/api', (req, res) => {
      res.json({ 
        message: 'Welcome to Modular Express API',
        version: '1.0.0',
      });
    });

    // Start server
    await startServer(app, config.app.port);

  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

// Run the server
main();
