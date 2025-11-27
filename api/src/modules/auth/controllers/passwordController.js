import config from '../../../shared/config/index.js';
import {
  generateAccessToken,
  generateRefreshToken,
  generatePurposeToken,
  verifyToken,
  setAuthCookies,
} from '../services/tokenService.js';
import { getEmailProvider } from '../../../shared/services/email/index.js';

/**
 * Utility function to format cooldown time
 */
const formatTime = (time) => {
  const totalSeconds = Math.floor(time / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;
};

/**
 * Password Controller Factory
 *
 * Creates password reset controller with injected dependencies
 *
 * @param {Object} deps - Dependencies
 * @param {Object} deps.UserModel - Mongoose User model
 * @returns {Object} Controller methods
 */
export function createPasswordController({ UserModel }) {
  const emailProvider = getEmailProvider();
  const cooldown = config.user.emailCooldown || 180000; // 3 minutes default

  /**
   * Request password reset email
   */
  async function requestPasswordReset(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      const user = await UserModel.findOne({ email });
      if (!user) {
        return res.status(405).json({ error: 'User does not exist' });
      }

      if (user.googleId) {
        return res.status(406).json({ error: 'Please sign in with Google' });
      }

      // Check cooldown
      const now = new Date();
      if ((user.lastResetPasswordEmailSentAt && now - user.lastResetPasswordEmailSentAt < cooldown)
        || (!user.isEmailVerified && user.lastVerificationEmailSentAt && now - user.lastVerificationEmailSentAt < cooldown)
      ) {
        let timeLeftMs;
        if ((user.lastVerificationEmailSentAt && now - user.lastVerificationEmailSentAt < cooldown)) {
          timeLeftMs = cooldown - (now - user.lastVerificationEmailSentAt);
        } else {
          timeLeftMs = cooldown - (now - user.lastResetPasswordEmailSentAt);
        }

        const formattedTime = formatTime(timeLeftMs);
        return res.status(429).json({
          error: `Please wait ${formattedTime} before requesting another email`,
        });
      }

      const resetToken = generatePurposeToken(user, 'passwordReset', { rememberMe: true });
      const resetLink = encodeURI(`${config.app.clientUrl}/auth?action=reset&token=${resetToken}&email=${user.email}`);

      try {
        await emailProvider.sendPasswordReset({
          to: user.email,
          userName: user.firstName,
          resetLink,
        });
      } catch (e) {
        console.warn('SendGrid password reset email failed:', e?.message || e);
      }

      user.lastResetPasswordEmailSentAt = now;
      await user.save();

      return res.status(200).json({
        message: `Password reset sent successfully to ${user.email}`,
      });
    } catch (error) {
      console.error('Error in requestPasswordReset:', error.message);
      return res.status(500).json({ error: error.message });
    }
  }

  /**
   * Reset password with token
   */
  async function resetPassword(req, res) {
    try {
      if (!req.headers.authorization) {
        return res.status(401).json({ error: 'Authorization header is required' });
      }

      const token = req.headers.authorization.split(' ')[1];
      let decoded;

      try {
        decoded = verifyToken(token);
      } catch (error) {
        return res.status(400).json({ error: 'Invalid or expired token' });
      }

      if (!decoded || !decoded.purpose || !decoded.sub || !decoded.email) {
        return res.status(400).json({ error: 'Invalid or expired token' });
      }

      if (decoded.purpose !== 'passwordReset') {
        return res.status(400).json({ error: 'Invalid token purpose. Expected: password reset' });
      }

      if (req.body.email !== decoded.email) {
        return res.status(400).json({ error: 'Requested email does not match target email' });
      }

      const user = await UserModel.findById(decoded.sub);

      // Disallow for Google accounts
      if (user && user.googleId) {
        return res.status(406).json({ error: 'Please sign in with Google' });
      }

      if (user.passwordChangedAt && decoded.iat * 1000 < user.passwordChangedAt.getTime()) {
        return res.status(401).json({ error: 'Password already updated' });
      }

      if (!req.body.password) {
        return res.status(401).json({ error: 'Password can\'t be empty' });
      }

      user.password = req.body.password;
      user.passwordChangedAt = new Date();
      user.isEmailVerified = true;
      user.isNewAccount = false;

      if (user.passwordlessSignIn) {
        user.passwordlessSignIn = false;
      }

      user.subscription.status = 'active';
      user.emailVerifiedAt = new Date();
      await user.save();

      const authToken = generateAccessToken(user, true);
      const refreshToken = generateRefreshToken(user, true);

      user.refreshToken = refreshToken;
      await user.save();

      setAuthCookies(res, authToken, refreshToken, true);

      return res.status(200).json({ message: 'Password has been reset' });
    } catch (error) {
      console.error('Error in resetPassword:', error.message);
      return res.status(500).json({ error: error.message });
    }
  }

  return {
    requestPasswordReset,
    resetPassword,
  };
}

export default createPasswordController;
