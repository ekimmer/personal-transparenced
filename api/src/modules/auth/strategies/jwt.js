import { Strategy as JwtStrategy } from 'passport-jwt';
import config from '../../../shared/config/index.js';

/**
 * Custom JWT extractor function
 * Extracts JWT from cookies or Authorization header
 * 
 * @param {Object} req - Express request
 * @returns {string|null} Token or null
 */
function jwtExtractor(req) {
  // Prefer cookie
  if (req?.cookies?.jwt) {
    return req.cookies.jwt;
  }
  
  // Fallback to Authorization: Bearer <token>
  const authHeader = req?.headers?.authorization || req?.headers?.Authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }
  
  return null;
}

/**
 * Create JWT Strategy for token-based authentication
 * 
 * @param {Object} options - Strategy options
 * @param {Object} options.UserModel - Mongoose User model
 * @param {string} options.secretOrKey - JWT secret (defaults to config)
 * @returns {JwtStrategy} Passport JWT strategy
 */
export function createJwtStrategy({ UserModel, secretOrKey }) {
  const jwtOptions = {
    jwtFromRequest: jwtExtractor,
    secretOrKey: secretOrKey || config.auth.secret,
  };

  return new JwtStrategy(jwtOptions, async (payload, done) => {
    try {
      const user = await UserModel.findById(payload.sub).lean();
      
      if (!user) {
        return done(null, false, { message: 'User not found' });
      }

      if (user?.isEmailVerified !== true) {
        return done(null, false, { message: 'Email not verified' });
      }

      if (user?.isNewAccount) {
        return done(null, false, { message: 'Account not activated' });
      }

      return done(null, user);
    } catch (error) {
      return done(error, false);
    }
  });
}

export default createJwtStrategy;

