import express from 'express';
import cors from 'cors';
import path from 'path';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import passport from 'passport';
import config from '../../shared/config/index.js';

/**
 * Default options for creating an Express app
 */
const defaultOptions = {
  cors: {
    origins: config.cors.origins,
    credentials: config.cors.credentials,
  },
  logging: 'dev',
  trustProxy: 1,
  bodyParser: {
    json: true,
    urlencoded: { extended: true },
  },
  cookies: true,
  passport: true,
  static: null, // Path to static files or false to disable
  viewEngine: null, // 'ejs' or null to disable
  viewsPath: null, // Path to views directory
};

/**
 * Creates a configured Express application with common middleware
 * 
 * @param {Object} options - Configuration options
 * @param {Object} options.cors - CORS configuration
 * @param {string[]} options.cors.origins - Allowed origins
 * @param {boolean} options.cors.credentials - Allow credentials
 * @param {string|boolean} options.logging - Morgan logging format ('dev', 'combined', etc.) or false to disable
 * @param {number|boolean} options.trustProxy - Trust proxy setting for Express
 * @param {Object|boolean} options.bodyParser - Body parser configuration or false to disable
 * @param {boolean} options.cookies - Enable cookie parser
 * @param {boolean} options.passport - Initialize passport
 * @param {string|boolean} options.static - Path to static files or false to disable
 * @param {string|null} options.viewEngine - View engine ('ejs', 'pug', etc.) or null to disable
 * @param {string|null} options.viewsPath - Path to views directory
 * @returns {express.Application} Configured Express app
 * 
 * @example
 * const app = createApp({
 *   cors: { origins: ['http://localhost:3000'] },
 *   logging: 'dev',
 *   static: 'public'
 * });
 */
export function createApp(options = {}) {
  const opts = { ...defaultOptions, ...options };
  
  // Merge nested objects properly
  if (options.cors) {
    opts.cors = { ...defaultOptions.cors, ...options.cors };
  }
  if (options.bodyParser && typeof options.bodyParser === 'object') {
    opts.bodyParser = { ...defaultOptions.bodyParser, ...options.bodyParser };
  }

  const app = express();

  // Trust proxy for secure cookies behind load balancers/proxies
  if (opts.trustProxy !== false) {
    app.set('trust proxy', opts.trustProxy);
  }

  // CORS configuration
  if (opts.cors !== false) {
    app.use(cors({
      origin: opts.cors.origins,
      credentials: opts.cors.credentials,
    }));
  }

  // HTTP request logging
  if (opts.logging) {
    app.use(morgan(opts.logging));
  }

  // Cookie parser
  if (opts.cookies) {
    app.use(cookieParser());
  }

  // Passport initialization
  if (opts.passport) {
    app.use(passport.initialize());
  }

  // View engine setup
  if (opts.viewEngine) {
    app.set('view engine', opts.viewEngine);
    if (opts.viewsPath) {
      app.set('views', opts.viewsPath);
    }
  }

  // Static file serving
  if (opts.static) {
    app.use(express.static(opts.static));
  }

  // Body parsing
  if (opts.bodyParser !== false) {
    if (opts.bodyParser.urlencoded) {
      app.use(express.urlencoded(
        typeof opts.bodyParser.urlencoded === 'object' 
          ? opts.bodyParser.urlencoded 
          : { extended: true }
      ));
    }
    if (opts.bodyParser.json !== false) {
      app.use(express.json(
        typeof opts.bodyParser.json === 'object'
          ? opts.bodyParser.json
          : undefined
      ));
    }
  }

  return app;
}

/**
 * Starts the Express server on the configured port
 * 
 * @param {express.Application} app - Express app to start
 * @param {number} port - Port number (defaults to config.app.port)
 * @returns {Promise<http.Server>} HTTP server instance
 * 
 * @example
 * const server = await startServer(app);
 * console.log(`Server running on port ${server.address().port}`);
 */
export function startServer(app, port = config.app.port) {
  return new Promise((resolve, reject) => {
    const server = app.listen(port, () => {
      console.log(`🚀 Server listening on port ${port}`);
      resolve(server);
    });
    
    server.on('error', (error) => {
      console.error('Failed to start server:', error.message);
      reject(error);
    });
  });
}

export default createApp;

