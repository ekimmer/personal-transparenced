import jwt from 'jwt-simple';
import config from '../../../shared/config/index.js';

/**
 * Token Service
 * 
 * Handles JWT token generation, validation, and refresh
 * 
 * @module modules/auth/services/tokenService
 */

/**
 * Generate an access token for a user
 * 
 * @param {Object} user - User object with id
 * @param {boolean} rememberMe - Extend token expiry
 * @returns {string} JWT access token
 * 
 * @example
 * const token = generateAccessToken(user, true);
 */
export function generateAccessToken(user, rememberMe = false) {
  const timestamp = Math.floor(Date.now() / 1000);
  const expiry = rememberMe 
    ? config.auth.tokenExpiry.accessRememberMe 
    : config.auth.tokenExpiry.access;
  
  const payload = {
    sub: user.id || user._id,
    iat: timestamp,
    exp: timestamp + expiry,
  };
  
  return jwt.encode(payload, config.auth.secret);
}

/**
 * Generate a refresh token for a user
 * 
 * @param {Object} user - User object with id
 * @param {boolean} rememberMe - Extend token expiry
 * @returns {string} JWT refresh token
 * 
 * @example
 * const refreshToken = generateRefreshToken(user, true);
 */
export function generateRefreshToken(user, rememberMe = false) {
  const timestamp = Math.floor(Date.now() / 1000);
  const expiry = rememberMe 
    ? config.auth.tokenExpiry.refreshRememberMe 
    : config.auth.tokenExpiry.refresh;
  
  const payload = {
    sub: user.id || user._id,
    iat: timestamp,
    exp: timestamp + expiry,
    rememberMe,
  };
  
  return jwt.encode(payload, config.auth.secret);
}

/**
 * Generate a short-term token for specific purposes
 * 
 * @param {Object} user - User object
 * @param {string} purpose - Token purpose ('passwordReset', 'emailVerification', 'emailChange')
 * @param {Object} options - Additional options
 * @param {string} options.newEmail - New email for email change tokens
 * @param {boolean} options.rememberMe - Remember me flag
 * @returns {string} JWT token
 * 
 * @example
 * const resetToken = generatePurposeToken(user, 'passwordReset');
 */
export function generatePurposeToken(user, purpose, options = {}) {
  const timestamp = Math.floor(Date.now() / 1000);
  
  const expirationTimes = {
    passwordReset: 15 * 60,        // 15 minutes
    emailVerification: 24 * 60 * 60, // 24 hours
    emailChange: 24 * 60 * 60,     // 24 hours
  };
  
  const exp = timestamp + (expirationTimes[purpose] || 15 * 60);

  const payload = {
    sub: user.id || user._id,
    purpose,
    iat: timestamp,
    exp,
    email: user.email,
    ...(options.rememberMe && { rememberMe: options.rememberMe }),
    ...(options.newEmail && { newEmail: options.newEmail }),
  };
  
  return jwt.encode(payload, config.auth.secret);
}

/**
 * Verify and decode a token
 * 
 * @param {string} token - JWT token to verify
 * @returns {Object} Decoded token payload
 * @throws {Error} If token is invalid or expired
 * 
 * @example
 * try {
 *   const decoded = verifyToken(token);
 *   console.log(decoded.sub); // User ID
 * } catch (error) {
 *   console.log('Invalid token');
 * }
 */
export function verifyToken(token) {
  try {
    const decoded = jwt.decode(token, config.auth.secret);
    
    if (decoded.exp && decoded.exp < Math.floor(Date.now() / 1000)) {
      throw new Error('Token has expired');
    }
    
    return decoded;
  } catch (error) {
    throw new Error('Invalid token');
  }
}

/**
 * Extract token from request
 * Checks cookies first, then Authorization header
 * 
 * @param {Object} req - Express request object
 * @returns {string|null} Token or null if not found
 * 
 * @example
 * const token = extractToken(req);
 */
export function extractToken(req) {
  // Check cookies first
  if (req?.cookies?.jwt) {
    return req.cookies.jwt;
  }
  
  // Check Authorization header
  const authHeader = req?.headers?.authorization || req?.headers?.Authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7);
  }
  
  return null;
}

/**
 * Set authentication cookies on response
 * 
 * @param {Object} res - Express response object
 * @param {string} accessToken - JWT access token
 * @param {string} refreshToken - JWT refresh token
 * @param {boolean} rememberMe - Extend cookie expiry
 * 
 * @example
 * setAuthCookies(res, accessToken, refreshToken, true);
 */
export function setAuthCookies(res, accessToken, refreshToken, rememberMe = false) {
  const cookieOptions = {
    httpOnly: config.auth.cookie.httpOnly,
    secure: config.auth.cookie.secure,
    sameSite: config.auth.cookie.sameSite,
    ...(config.auth.cookie.domain && { domain: config.auth.cookie.domain }),
  };

  // Access token cookie
  res.cookie('jwt', accessToken, {
    ...cookieOptions,
    maxAge: rememberMe 
      ? config.auth.tokenExpiry.accessRememberMe * 1000 
      : config.auth.tokenExpiry.access * 1000,
  });

  // Refresh token cookie
  res.cookie('refreshToken', refreshToken, {
    ...cookieOptions,
    maxAge: rememberMe 
      ? config.auth.tokenExpiry.refreshRememberMe * 1000 
      : config.auth.tokenExpiry.refresh * 1000,
  });
}

/**
 * Clear authentication cookies
 * 
 * @param {Object} res - Express response object
 * 
 * @example
 * clearAuthCookies(res);
 */
export function clearAuthCookies(res) {
  const cookieOptions = {
    httpOnly: config.auth.cookie.httpOnly,
    secure: config.auth.cookie.secure,
    sameSite: config.auth.cookie.sameSite,
    ...(config.auth.cookie.domain && { domain: config.auth.cookie.domain }),
  };

  res.clearCookie('jwt', cookieOptions);
  res.clearCookie('refreshToken', cookieOptions);
}

export default {
  generateAccessToken,
  generateRefreshToken,
  generatePurposeToken,
  verifyToken,
  extractToken,
  setAuthCookies,
  clearAuthCookies,
};

