import LocalStrategy from 'passport-local';

/**
 * Create Local Strategy for email/password authentication
 * 
 * @param {Object} options - Strategy options
 * @param {Object} options.UserModel - Mongoose User model
 * @param {Function} options.onUnverifiedUser - Callback when user is unverified
 * @param {Function} options.onNewAccount - Callback for new accounts
 * @returns {LocalStrategy} Passport local strategy
 */
export function createLocalStrategy({ UserModel, onUnverifiedUser, onNewAccount }) {
  const localOptions = { usernameField: 'email' };

  return new LocalStrategy(localOptions, async (email, password, done) => {
    try {
      const user = await UserModel.findOne({ email }).select('+password');
      
      if (!user) {
        return done(null, false, { message: `User not found with email: ${email}` });
      }

      // Check if user has Google account
      if (user.googleId) {
        return done(null, false, { message: 'Please sign in with Google' });
      }

      // Check for passwordless accounts
      if (user.passwordlessSignIn === true && !user.password) {
        const method = user.googleId ? 'Google' : 'SSO';
        return done(null, false, { message: `Please sign in with ${method}` });
      }

      // Validate password
      if (!password) {
        return done(null, false, { message: 'Password is required' });
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return done(null, false, { message: 'Incorrect password' });
      }

      // Handle new accounts that need activation
      if (user?.isNewAccount && user?.isEmailVerified !== true) {
        if (onNewAccount) {
          const result = await onNewAccount(user);
          return done(null, false, { message: result.message });
        }
        return done(null, false, { message: 'Please verify your email to activate your account' });
      }

      // Handle unverified email
      if (user?.isEmailVerified !== true) {
        if (onUnverifiedUser) {
          const result = await onUnverifiedUser(user);
          return done(null, false, { message: result.message });
        }
        return done(null, false, { message: 'Please verify your email' });
      }

      return done(null, user);
    } catch (error) {
      return done(error);
    }
  });
}

export default createLocalStrategy;

