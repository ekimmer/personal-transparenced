import config from '../../../shared/config/index.js';
import {
  generateAccessToken,
  generateRefreshToken,
  generatePurposeToken,
  verifyToken,
  setAuthCookies,
} from '../../auth/services/tokenService.js';
import { getEmailProvider } from '../../../shared/services/email/index.js';

/**
 * Utility function to format cooldown time
 */
const formatTime = (time) => {
  const totalSeconds = Math.floor(time / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
};

/**
 * Email Controller Factory
 * 
 * Creates email verification and change controller
 * 
 * @param {Object} deps - Dependencies
 * @param {Object} deps.UserModel - Mongoose User model
 * @returns {Object} Controller methods
 */
export function createEmailController({ UserModel }) {
  const emailProvider = getEmailProvider();
  const cooldown = config.user.emailCooldown || 180000;

  /**
   * Request email verification
   */
  async function requestVerifyEmail(req, res) {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      const user = await UserModel.findOne({ email });
      if (!user) {
        return res.status(200).json({ 
          message: 'If an account exists, a verification email has been sent.' 
        });
      }

      if (user.isNewAccount) {
        return res.status(403).json({ error: 'Please activate your account first.' });
      }

      const now = new Date();
      if (user.lastVerificationEmailSentAt && now - user.lastVerificationEmailSentAt < cooldown) {
        const timeLeftMs = cooldown - (now - user.lastVerificationEmailSentAt);
        const formattedTime = formatTime(timeLeftMs);
        return res.status(429).json({
          error: `Please wait ${formattedTime} before requesting another email`,
        });
      }

      const resetToken = generatePurposeToken(user, 'emailVerification', { rememberMe: true });
      const verifyLink = encodeURI(`${config.app.clientUrl}/auth?action=verify&token=${resetToken}`);

      try {
        await emailProvider.sendEmailVerification({
          to: user.email,
          userName: user.firstName,
          verifyLink,
        });
      } catch (e) {
        console.warn('SendGrid verification email failed:', e?.message || e);
      }
      
      user.lastVerificationEmailSentAt = now;
      await user.save();

      return res.status(200).json({ 
        message: `Verification email sent successfully to ${user.email}` 
      });
    } catch (error) {
      console.error('Error requesting email verification:', error.message);
      return res.status(500).json({ error: error.message });
    }
  }

  /**
   * Verify email with token
   */
  async function verifyEmail(req, res) {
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

      if (decoded.purpose !== 'emailVerification') {
        return res.status(400).json({ error: 'Invalid token purpose. Expected: email verification' });
      }

      const user = await UserModel.findById(decoded.sub);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (decoded.purpose === 'emailVerification' && user.emailVerifiedAt && decoded.iat * 1000 < user.emailVerifiedAt.getTime()) {
        return res.status(401).json({ error: 'Email already verified' });
      }

      user.emailVerifiedAt = new Date();
      user.isEmailVerified = true;
      user.isNewAccount = false;
      user.subscription.status = 'active';
      await user.save();

      const authToken = generateAccessToken(user, decoded.rememberMe || true);
      const refreshToken = generateRefreshToken(user, decoded.rememberMe || true);

      user.refreshToken = refreshToken;
      await user.save();

      setAuthCookies(res, authToken, refreshToken, decoded.rememberMe || true);

      return res.status(200).json({ message: 'Email has been verified' });
    } catch (error) {
      console.error('Error verifying email:', error.message);
      return res.status(500).json({ error: error.message });
    }
  }

  /**
   * Request email change
   */
  async function requestEmailChange(req, res) {
    try {
      const { email, newEmail } = req.body;
      
      if (!email || !newEmail || email === newEmail) {
        return res.status(400).json({ error: 'New email is required' });
      }

      const emailRegex = /^((?!.*\.\.)[A-Za-z0-9!#$%&'*+-/=?^_`{|}~]+(\.[A-Za-z0-9!#$%&'*+-/=?^_`{|}~]+)*|"([^"]*)")@[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?(\.[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;
      if (!emailRegex.test(newEmail)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }

      const existingUser = await UserModel.findOne({ email: newEmail });
      if (existingUser) {
        return res.status(400).json({ error: 'This email is already in use by another account' });
      }

      const user = await UserModel.findOne({ email: email });

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (user.isEmailVerified === false || user.isNewAccount === true) {
        return res.status(403).json({ error: 'Please verify your current email before changing it' });
      }

      if (user.googleId) {
        return res.status(403).json({ 
          error: 'This account is registered with Google. Please contact support to change your email.' 
        });
      }

      const now = new Date();
      if (user.lastVerificationEmailSentAt && now - user.lastVerificationEmailSentAt < cooldown) {
        const timeLeftMs = cooldown - (now - user.lastVerificationEmailSentAt);
        const formattedTime = formatTime(timeLeftMs);
        return res.status(429).json({
          error: `Please wait ${formattedTime} before requesting another email change`,
        });
      }

      const changeToken = generatePurposeToken(user, 'emailChange', { 
        newEmail, 
        rememberMe: true 
      });
      const confirmLink = encodeURI(`${config.app.clientUrl}/auth?action=emailChange&token=${changeToken}`);

      try {
        await emailProvider.sendEmailVerification({
          to: newEmail,
          userName: user.firstName,
          verifyLink: confirmLink,
        });
      } catch (e) {
        console.warn('SendGrid email change verification failed:', e?.message || e);
      }
      
      user.lastVerificationEmailSentAt = now;
      await user.save();

      return res.status(200).json({ 
        message: `Confirmation email sent to ${newEmail}. Please check your inbox.` 
      });
    } catch (error) {
      console.error('Error requesting email change:', error.message);
      return res.status(500).json({ error: error.message });
    }
  }

  /**
   * Confirm email change with token
   */
  async function confirmEmailChange(req, res) {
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

      const { sub, newEmail, purpose, iat, rememberMe } = decoded;
      
      if (purpose !== 'emailChange') {
        return res.status(401).json({ error: 'Invalid Token' });
      }

      const user = await UserModel.findById(sub);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      if (user.googleId) {
        return res.status(403).json({ 
          error: 'This account is registered with Google. Please contact support to change your email.' 
        });
      }

      if (purpose === 'emailChange' && user.emailVerifiedAt && iat * 1000 < user.emailVerifiedAt.getTime()) {
        return res.status(401).json({ error: 'Email already verified' });
      }

      const existingUser = await UserModel.findOne({ email: newEmail });
      if (existingUser) {
        return res.status(400).json({ error: 'This email is already in use by another account' });
      }

      user.email = newEmail;
      user.isEmailVerified = true;
      user.emailVerifiedAt = new Date();
      await user.save();

      const authToken = generateAccessToken(user, rememberMe);
      
      return res.status(200).json({ 
        message: 'Email has been successfully changed', 
        token: authToken, 
        email: newEmail 
      });
    } catch (error) {
      console.error('Error confirming email change:', error.message);
      return res.status(500).json({ error: error.message });
    }
  }

  return {
    requestVerifyEmail,
    verifyEmail,
    requestEmailChange,
    confirmEmailChange,
  };
}

export default createEmailController;

