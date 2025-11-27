import { OAuth2Client } from 'google-auth-library';
import axios from 'axios';
import config from '../../../shared/config/index.js';
import {
  generateAccessToken,
  generateRefreshToken,
  generatePurposeToken,
  setAuthCookies,
} from '../services/tokenService.js';
import { getEmailProvider } from '../../../shared/services/email/index.js';

/**
 * Signup Controller Factory
 * 
 * Creates signup controller with injected dependencies
 * 
 * @param {Object} deps - Dependencies
 * @param {Object} deps.UserModel - Mongoose User model
 * @returns {Object} Controller methods
 */
export function createSignupController({ UserModel }) {
  const emailProvider = getEmailProvider();

  /**
   * Handle user signup (email/password or Google OAuth)
   */
  async function signup(req, res) {
    try {
      const { auth_code, email, password, rememberMe = false } = req.body;

      // Google Sign Up flow
      if (auth_code) {
        return await handleGoogleSignup(req, res, auth_code, rememberMe, UserModel, emailProvider);
      }

      // Email and password signup flow
      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required.' });
      }
      
      if (password.length < 6) {
        return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
      }
      
      const existingUser = await UserModel.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ error: 'A user with this email already exists.' });
      }
      
      const user = new UserModel({ 
        email, 
        password, 
        lastVerificationEmailSentAt: new Date(),
        subscription: { plan: config.user.defaultPlan, status: 'inactive' },
      });
      await user.save();

      // Generate verification token and link
      const token = generatePurposeToken(user, 'emailVerification', { rememberMe });
      const verifyLink = encodeURI(`${config.app.clientUrl}/auth?action=verify&token=${token}&email=${user.email}`);

      // Send verification email
      try {
        await emailProvider.sendTemplate({
          to: user.email,
          templateName: 'waitlistJoin',
          templateData: {
            twilio_message: user.firstName || 'there',
            twilio_code: verifyLink,
          },
        });
        return res.status(200).json({ 
          message: `Sign-up link sent successfully to ${user.email}. Check your email.` 
        });
      } catch (e) {
        console.warn('SendGrid verification email failed during signup:', e?.message || e);
        return res.status(503).json({ error: 'Email service unavailable. Please sign up with Google.' });
      }
    } catch (error) {
      console.error('Error creating user:', error.message);
      
      const statusCode =
        (error?.code === 11000 || (error?.name === 'MongoServerError' && error?.code === 11000))
          ? 409
          : (error?.name === 'ValidationError')
            ? 400
            : 500;
      return res.status(statusCode).json({ error: error.message });
    }
  }

  /**
   * Join waitlist - passwordless signup
   */
  async function joinWaitlist(req, res) {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      let user = await UserModel.findOne({ email });
      if (user) {
        return res.status(400).json({ error: 'User already exists' });
      }

      const password = Math.random().toString(36).slice(-8);
      user = new UserModel({ 
        email, 
        password, 
        isWaitlistUser: true,
        subscription: { plan: config.user.defaultPlan, status: 'inactive' },
      });
      await user.save();

      const signInToken = generatePurposeToken(user, 'passwordReset', { rememberMe: true });
      const signInLink = encodeURI(`${config.app.clientUrl}/auth?action=reset&token=${signInToken}&email=${user.email}`);

      try {
        await emailProvider.sendTemplate({
          to: user.email,
          templateName: 'waitlistJoin',
          templateData: {
            twilio_message: user.firstName || 'there',
            twilio_code: signInLink,
          },
        });
      } catch (e) {
        console.warn('SendGrid sign-in link failed during waitlist join:', e?.message || e);
        return res.status(503).json({ error: 'Email service unavailable. Please sign in with Google.' });
      }
      
      user.lastResetPasswordEmailSentAt = new Date();
      user.lastVerificationEmailSentAt = new Date();
      await user.save();

      return res.status(200).json({ 
        message: `Sign-in link sent successfully to ${user.email}. Check your email.` 
      });
    } catch (error) {
      console.error('Error joining waitlist:', error.message);
      return res.status(500).json({ error: error.message });
    }
  }

  return {
    signup,
    joinWaitlist,
  };
}

/**
 * Handle Google OAuth signup
 */
async function handleGoogleSignup(req, res, auth_code, rememberMe, UserModel, emailProvider) {
  let payload;
  let tokens;

  try {
    const oauth2Client = new OAuth2Client(
      config.google.clientId,
      config.google.clientSecret,
      config.google.redirectUri
    );
    
    const tokenRes = await oauth2Client.getToken(auth_code);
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
  if (user) {
    return res.status(400).json({ error: 'A user with this email already exists.' });
  }

  // Create a new user with Google details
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
    console.warn('SendGrid thank-you email failed during signup:', e?.message || e);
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
    message: 'Google sign up successful.',
    email: user.email,
    isEmailVerified: user.isEmailVerified,
  });
}

export default createSignupController;

