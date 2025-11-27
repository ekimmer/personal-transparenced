import mongoose from 'mongoose';
import config from '../../shared/config/index';

/**
 * Database connection state
 */
let isConnected = false;

/**
 * Connect to MongoDB database
 *
 * @param {string} uri - MongoDB connection URI (defaults to config.database.uri)
 * @param {Object} options - Mongoose connection options
 * @returns {Promise<mongoose.Connection>} Mongoose connection
 * @throws {Error} If connection fails
 *
 * @example
 * // Using default config
 * await connectDatabase();
 *
 * @example
 * // With custom URI
 * await connectDatabase('mongodb://localhost/mydb');
 *
 * @example
 * // With options
 * await connectDatabase(null, { maxPoolSize: 10 });
 */
export async function connectDatabase(uri = null, options = {}) {
  const connectionUri = uri || config.database.uri;

  if (!connectionUri) {
    throw new Error('Database URI is required. Set MONGODB_URI environment variable.');
  }

  // If already connected, return existing connection
  if (isConnected && mongoose.connection.readyState === 1) {
    console.log('📦 Using existing database connection');
    return mongoose.connection;
  }

  const defaultOptions = {
    ...config.database.options,
    ...options,
  };

  try {
    console.log('Connecting to database...');

    await mongoose.connect(connectionUri, defaultOptions);

    isConnected = true;
    console.log('Database connected successfully');

    // Set up connection event handlers
    setupConnectionHandlers();

    return mongoose.connection;
  } catch (error) {
    isConnected = false;
    console.error('Database connection failed:', error.message);
    throw error;
  }
}

/**
 * Disconnect from MongoDB database
 *
 * @returns {Promise<void>}
 *
 * @example
 * await disconnectDatabase();
 */
export async function disconnectDatabase() {
  if (!isConnected) {
    console.log('📦 No database connection to close');
    return;
  }

  try {
    await mongoose.disconnect();
    isConnected = false;
    console.log('📦 Database disconnected');
  } catch (error) {
    console.error('Error disconnecting from database:', error.message);
    throw error;
  }
}

/**
 * Get the current database connection status
 *
 * @returns {Object} Connection status
 * @returns {boolean} status.isConnected - Whether connected to database
 * @returns {number} status.readyState - Mongoose ready state (0: disconnected, 1: connected, 2: connecting, 3: disconnecting)
 *
 * @example
 * const { isConnected, readyState } = getConnectionStatus();
 */
export function getConnectionStatus() {
  return {
    isConnected,
    readyState: mongoose.connection.readyState,
    readyStateLabel: ['disconnected', 'connected', 'connecting', 'disconnecting'][mongoose.connection.readyState] || 'unknown',
  };
}

/**
 * Get the mongoose connection instance
 *
 * @returns {mongoose.Connection} Mongoose connection
 */
export function getConnection() {
  return mongoose.connection;
}

/**
 * Get the mongoose instance
 *
 * @returns {mongoose} Mongoose instance
 */
export function getMongoose() {
  return mongoose;
}

/**
 * Set up connection event handlers for logging and state management
 */
function setupConnectionHandlers() {
  const { connection } = mongoose;

  connection.on('error', (error) => {
    console.error('Database error:', error.message);
    isConnected = false;
  });

  connection.on('disconnected', () => {
    console.log('📦 Database disconnected');
    isConnected = false;
  });

  connection.on('reconnected', () => {
    console.log('✅ Database reconnected');
    isConnected = true;
  });

  // Handle process termination
  process.on('SIGINT', async () => {
    try {
      await mongoose.connection.close();
      console.log('📦 Database connection closed through app termination');
      process.exit(0);
    } catch (error) {
      console.error('Error closing database connection:', error);
      process.exit(1);
    }
  });
}

export default connectDatabase;
