import config from '../../../shared/config/index.js';
import {
  generateAccessToken,
  generateRefreshToken,
  setAuthCookies,
} from '../services/tokenService.js';
import { getEmailProvider } from '../../../shared/services/email/index.js';

/**
 * SSO Controller Factory
 * 
 * Creates SSO (Single Sign-On) controller with injected dependencies
 * Handles passwordless authentication via email codes
 * 
 * @param {Object} deps - Dependencies
 * @param {Object} deps.UserModel - Mongoose User model
 * @returns {Object} Controller methods
 */
export function createSSOController({ UserModel }) {
  const emailProvider = getEmailProvider();

  /**
   * Request SSO code via email
   */
  async function requestSSOCode(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ error: 'Email is required.' });
      }

      // Check if user exists
      let user = await UserModel.findOne({ email: email.toLowerCase() })
        .select('+ssoCode +ssoCodeExpiry +ssoCodeRequestedAt');
      
      if (!user) {
        // Create a lightweight account for new SSO users
        user = new UserModel({
          email: email.toLowerCase(),
          isNewAccount: true,
          isEmailVerified: false,
          subscription: { plan: config.user.defaultPlan, status: 'active' },
          passwordlessSignIn: true,
        });
        await user.save();
      }

      // Check cooldown (3 minutes)
      if (user.ssoCodeRequestedAt) {
        const cooldownEnd = new Date(user.ssoCodeRequestedAt.getTime() + 3 * 60 * 1000);
        if (cooldownEnd > new Date()) {
          const remainingTime = Math.ceil((cooldownEnd.getTime() - Date.now()) / 1000);
          const minutes = Math.floor(remainingTime / 60);
          const seconds = remainingTime % 60;
          return res.status(429).json({ 
            error: `Please wait ${minutes}:${seconds.toString().padStart(2, '0')} before requesting a new code.`,
            remainingTime: remainingTime
          });
        }
      }

      // Generate 6-digit code
      const ssoCode = Math.floor(100000 + Math.random() * 900000).toString();
      
      // Store code with expiration
      user.ssoCode = ssoCode;
      user.ssoCodeExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
      user.ssoCodeRequestedAt = new Date();
      await user.save();

      // Send email with SSO code
      try {
        await emailProvider.sendSSOCode({
          to: user.email,
          userName: user.firstName,
          code: ssoCode,
        });
      } catch (e) {
        console.warn('SendGrid SSO code email failed:', e?.message || e);
        return res.status(503).json({ error: 'Email service unavailable. Please sign in with Google.' });
      }

      return res.status(200).json({
        message: 'SSO code sent to your email.',
        email: user.email,
      });

    } catch (error) {
      console.error('Error sending SSO code:', error.message);
      return res.status(500).json({ error: 'Failed to send SSO code. Please try again.' });
    }
  }

  /**
   * Verify SSO code and sign in user
   */
  async function verifySSOCode(req, res) {
    try {
      const { email, code, rememberMe = false } = req.body;

      if (!email || !code) {
        return res.status(400).json({ error: 'Email and code are required.' });
      }

      const user = await UserModel.findOne({ email: email.toLowerCase() })
        .select('+ssoCode +ssoCodeExpiry');
      
      if (!user) {
        return res.status(404).json({ error: 'User not found.' });
      }

      // Check if SSO code exists and is not expired
      if (!user.ssoCode || !user.ssoCodeExpiry) {
        return res.status(400).json({ error: 'No SSO code found. Please request a new one.' });
      }

      if (user.ssoCodeExpiry < new Date()) {
        return res.status(400).json({ error: 'SSO code has expired. Please request a new one.' });
      }

      // Verify the code
      if (user.ssoCode !== code.toString()) {
        return res.status(400).json({ error: 'Invalid SSO code.' });
      }

      // Clear SSO code
      user.ssoCode = undefined;
      user.ssoCodeExpiry = undefined;

      // Activate and verify account
      const wasNewAccount = user.isNewAccount === true || !user.emailVerifiedAt;
      user.isEmailVerified = true;
      user.emailVerifiedAt = new Date();
      user.isNewAccount = false;
      if (user.passwordlessSignIn !== true) {
        user.passwordlessSignIn = true;
      }

      await user.save();

      // Send welcome email for new accounts
      if (wasNewAccount) {
        try {
          await emailProvider.sendWelcome({
            to: user.email,
            userName: user.firstName,
          });
        } catch (e) {
          console.error('Failed to send welcome email after SSO verify:', e.message);
        }
      }

      // Generate tokens
      const accessToken = generateAccessToken(user, rememberMe);
      const refreshToken = generateRefreshToken(user, rememberMe);

      // Store refresh token
      user.refreshToken = refreshToken;
      await user.save();

      // Set auth cookies
      setAuthCookies(res, accessToken, refreshToken, rememberMe);

      return res.status(200).json({
        message: 'SSO sign-in successful.',
        email: user.email,
        isEmailVerified: user.isEmailVerified,
      });

    } catch (error) {
      console.error('Error verifying SSO code:', error.message);
      return res.status(500).json({ error: 'Failed to verify SSO code. Please try again.' });
    }
  }

  return {
    requestSSOCode,
    verifySSOCode,
  };
}

export default createSSOController;

