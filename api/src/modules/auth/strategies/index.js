import passport from 'passport';
import { createLocalStrategy } from './local.js';
import { createJwtStrategy } from './jwt.js';

/**
 * Auth Strategies Module
 * 
 * Configures and exports passport authentication strategies
 * 
 * @module modules/auth/strategies
 */

/**
 * Configure passport with authentication strategies
 * 
 * @param {Object} options - Configuration options
 * @param {Object} options.UserModel - Mongoose User model
 * @param {Function} options.onUnverifiedUser - Callback for unverified users
 * @param {Function} options.onNewAccount - Callback for new accounts
 * @returns {Object} Configured passport instance
 * 
 * @example
 * import { configurePassport } from './strategies';
 * import UserModel from '../users/models/User';
 * 
 * configurePassport({
 *   UserModel,
 *   onUnverifiedUser: async (user) => {
 *     await sendVerificationEmail(user);
 *     return { message: 'Verification email sent' };
 *   }
 * });
 */
export function configurePassport(options) {
  const { UserModel, onUnverifiedUser, onNewAccount } = options;

  if (!UserModel) {
    throw new Error('UserModel is required for passport configuration');
  }

  // Configure local strategy
  const localStrategy = createLocalStrategy({
    UserModel,
    onUnverifiedUser,
    onNewAccount,
  });
  passport.use(localStrategy);

  // Configure JWT strategy
  const jwtStrategy = createJwtStrategy({ UserModel });
  passport.use(jwtStrategy);

  return passport;
}

/**
 * Middleware to require authentication via JWT
 * 
 * @example
 * router.get('/protected', requireAuth, (req, res) => {
 *   res.json({ user: req.user });
 * });
 */
export const requireAuth = passport.authenticate('jwt', { session: false });

/**
 * Middleware to require sign-in via local strategy
 * 
 * @example
 * router.post('/signin', requireSignin, signinController);
 */
export const requireSignin = passport.authenticate('local', { session: false });

export { createLocalStrategy } from './local.js';
export { createJwtStrategy } from './jwt.js';

