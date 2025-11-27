import { OAuth2Client } from 'google-auth-library';
import axios from 'axios';
import config from '../../../shared/config/index.js';
import {
  generateAccessToken,
  generateRefreshToken,
  setAuthCookies,
} from '../services/tokenService.js';
import { getEmailProvider } from '../../../shared/services/email/index.js';

/**
 * Signin Controller Factory
 *
 * Creates signin controller with injected dependencies
 *
 * @param {Object} deps - Dependencies
 * @param {Object} deps.UserModel - Mongoose User model
 * @returns {Object} Controller methods
 */
export function createSigninController({ UserModel }) {
  const emailProvider = getEmailProvider();

  /**
   * Handle user signin (local or Google OAuth)
   */
  async function signin(req, res) {
    try {
      const { authCode, rememberMe = false } = req.body;

      // Google Sign In flow
      if (authCode) {
        return await handleGoogleSignin(req, res, authCode, rememberMe, UserModel, emailProvider);
      }

      // Traditional sign in flow (assumes passport middleware sets req.user)
      const { user } = req;
      if (!user) {
        throw new Error('User object is required to generate a token');
      }

      const accessToken = generateAccessToken(user, rememberMe);
      const refreshToken = generateRefreshToken(user, rememberMe);

      // Persist refresh token
      user.refreshToken = refreshToken;
      await user.save();

      // Set tokens as HttpOnly cookies
      setAuthCookies(res, accessToken, refreshToken, rememberMe);

      return res.status(201).json({
        email: user.email,
        isEmailVerified: user.isEmailVerified,
      });
    } catch (error) {
      console.error('Error signing in:', error.message);
      return res.status(500).json({ error: error.message });
    }
  }

  /**
   * Handle signout - clear auth cookies
   */
  async function signout(req, res) {
    const cookieOptions = {
      httpOnly: config.auth.cookie.httpOnly,
      secure: config.auth.cookie.secure,
      sameSite: config.auth.cookie.sameSite,
    };

    res.clearCookie('jwt', cookieOptions);
    res.clearCookie('refreshToken', cookieOptions);

    return res.status(200).json({ message: 'Signed out successfully' });
  }

  /**
   * Refresh JWT using refresh token
   */
  async function refreshAuthToken(req, res) {
    try {
      const { refreshToken: refreshTokenCookie } = req.cookies;

      if (!refreshTokenCookie) {
        return res.status(401).json({ error: 'Refresh token missing' });
      }

      const { verifyToken } = await import('../services/tokenService.js');

      let decoded;
      try {
        decoded = verifyToken(refreshTokenCookie);
      } catch (err) {
        console.error('Invalid refresh token', err);
        return res.status(401).json({ error: 'Invalid refresh token' });
      }

      const user = await UserModel.findById(decoded.sub);
      if (!user || user.refreshToken !== refreshTokenCookie) {
        return res.status(401).json({ error: 'Refresh token not recognized' });
      }

      const rememberMe = decoded.rememberMe || false;
      const newAccessToken = generateAccessToken(user, rememberMe);
      const newRefreshToken = generateRefreshToken(user, rememberMe);

      user.refreshToken = newRefreshToken;
      await user.save();

      setAuthCookies(res, newAccessToken, newRefreshToken, rememberMe);

      return res.status(200).json({ message: 'Token refreshed' });
    } catch (error) {
      console.error('Error refreshing auth token', error);
      return res.status(500).json({ error: 'Failed to refresh token' });
    }
  }

  /**
   * Refresh Google OAuth token
   */
  async function refreshGoogleToken(req, res) {
    try {
      const { user } = req;
      if (!user || !user.googleRefreshToken) {
        return res.status(400).json({ error: 'No Google refresh token available' });
      }

      const oauth2Client = new OAuth2Client(
        config.google.clientId,
        config.google.clientSecret,
        config.google.redirectUri,
      );

      oauth2Client.setCredentials({ refresh_token: user.googleRefreshToken });

      const { credentials } = await oauth2Client.refreshAccessToken();

      // Update user with new tokens
      const userDoc = await UserModel.findById(user._id);
      userDoc.googleAccessToken = credentials.access_token;
      userDoc.googleAccessTokenExpiry = credentials.expiry_date ? new Date(credentials.expiry_date) : null;

      if (credentials.refresh_token) {
        userDoc.googleRefreshToken = credentials.refresh_token;
      }

      await userDoc.save();

      return res.status(200).json({
        access_token: userDoc.googleAccessToken,
        expires_in: credentials.expiry_date,
      });
    } catch (error) {
      console.error('Error refreshing Google token:', error);
      return res.status(500).json({ error: 'Failed to refresh Google access token' });
    }
  }

  return {
    signin,
    signout,
    refreshAuthToken,
    refreshGoogleToken,
  };
}

/**
 * Handle Google OAuth signin
 */
async function handleGoogleSignin(req, res, authCode, rememberMe, UserModel, emailProvider) {
  let payload;
  let tokens;

  try {
    const oauth2Client = new OAuth2Client(
      config.google.clientId,
      config.google.clientSecret,
      config.google.redirectUri,
    );

    const tokenRes = await oauth2Client.getToken(authCode);
    tokens = tokenRes.tokens;

    const ticket = await oauth2Client.verifyIdToken({
      idToken: tokens.id_token,
      audience: config.google.clientId,
    });

    payload = ticket.getPayload();
  } catch (err) {
    console.error('Google token verification failed:', err);
    return res.status(400).json({ error: 'Invalid Google authorization code.' });
  }

  if (!payload.email) {
    return res.status(400).json({ error: 'Google token missing email.' });
  }

  if (!payload.email_verified) {
    return res.status(400).json({ error: 'Google email not verified.' });
  }

  let user = await UserModel.findOne({ email: payload.email });

  if (!user) {
    // Create new user from Google profile
    user = new UserModel({
      email: payload.email,
      googleId: payload.sub,
      firstName: payload.given_name,
      lastName: payload.family_name,
      isEmailVerified: true,
      emailVerifiedAt: new Date(),
      isNewAccount: false,
      lastVerificationEmailSentAt: new Date(),
      subscription: { plan: config.user.defaultPlan, status: 'active' },
      passwordlessSignIn: true,
      password: Math.random().toString(36).slice(-8),
    });

    // Save profile picture if available
    try {
      if (payload.picture) {
        const response = await axios.get(payload.picture, { responseType: 'arraybuffer' });
        const imageBuffer = Buffer.from(response.data, 'binary');
        user.profilePicture = `data:${response.headers['content-type']};base64,${imageBuffer.toString('base64')}`;
      }
    } catch (e) {
      console.warn('Failed to capture Google profile picture:', e?.message || e);
    }

    await user.save();

    // Send welcome email
    try {
      await emailProvider.sendWelcome({
        to: user.email,
        userName: user.firstName,
      });
    } catch (e) {
      console.error('Failed to send welcome email:', e?.message || e);
    }
  }

  // Update verification status if needed
  if (user.isEmailVerified !== true) {
    user.isEmailVerified = true;
    user.emailVerifiedAt = new Date();
  }
  if (user.isNewAccount) {
    user.isNewAccount = false;
  }

  // Persist Google tokens
  if (tokens?.refresh_token) {
    user.googleRefreshToken = tokens.refresh_token;
  }
  if (tokens?.access_token) {
    user.googleAccessToken = tokens.access_token;
    user.googleAccessTokenExpiry = tokens.expiry_date ? new Date(tokens.expiry_date) : null;
  }
  await user.save();

  const token = generateAccessToken(user, rememberMe);

  setAuthCookies(res, token, null, rememberMe);

  return res.status(200).json({
    message: 'Google sign in successful.',
    email: user.email,
    isEmailVerified: user.isEmailVerified,
  });
}

export default createSigninController;
