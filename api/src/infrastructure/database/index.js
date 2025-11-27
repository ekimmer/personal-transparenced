/**
 * Database Infrastructure Module
 * 
 * Provides MongoDB/Mongoose connection utilities
 * 
 * @module infrastructure/database
 */

export {
  connectDatabase,
  disconnectDatabase,
  getConnectionStatus,
  getConnection,
  getMongoose,
} from './connect.js';

