import { Router } from 'express';
import passport from 'passport';
import { authRateLimiter } from '../../infrastructure/middleware/rateLimiter.js';
import { createSigninController } from './controllers/signinController.js';
import { createSignupController } from './controllers/signupController.js';
import { createSSOController } from './controllers/ssoController.js';
import { createPasswordController } from './controllers/passwordController.js';
import { requireAuth } from './strategies/index.js';

/**
 * Create Auth Routes
 * 
 * @param {Object} deps - Dependencies
 * @param {Object} deps.UserModel - Mongoose User model
 * @returns {Router} Express router with auth routes
 * 
 * @example
 * import { createAuthRoutes } from './modules/auth';
 * import UserModel from './modules/users/models/User';
 * 
 * const authRouter = createAuthRoutes({ UserModel });
 * app.use('/api', authRouter);
 */
export function createAuthRoutes({ UserModel }) {
  const router = Router();

  // Create controllers with dependencies
  const signinController = createSigninController({ UserModel });
  const signupController = createSignupController({ UserModel });
  const ssoController = createSSOController({ UserModel });
  const passwordController = createPasswordController({ UserModel });

  // Rate limiter for auth endpoints
  const rateLimiter = authRateLimiter();

  // ==================
  // Sign In / Out Routes
  // ==================
  
  /**
   * POST /signin
   * Sign in with email/password or Google OAuth
   * Body: { email, password, rememberMe } or { auth_code, rememberMe }
   */
  router.route('/signin')
    .post(rateLimiter, async (req, res, next) => {
      // If Google authorization code provided, bypass local auth
      if (req.body.auth_code) {
        return await signinController.signin(req, res);
      }
      
      // Use local authentication
      passport.authenticate('local', { session: false }, (err, user, info) => {
        if (err) {
          return next(err);
        }
        if (!user) {
          return res.status(401).json({ error: info?.message || 'Authentication failed' });
        }
        req.user = user;
        next();
      })(req, res, next);
    }, async (req, res) => {
      await signinController.signin(req, res);
    });

  /**
   * POST /signout
   * Clear authentication cookies
   */
  router.route('/signout')
    .post(async (req, res) => {
      await signinController.signout(req, res);
    });

  // ==================
  // Sign Up Routes
  // ==================
  
  /**
   * POST /signup
   * Create new account with email/password or Google OAuth
   * Body: { email, password, rememberMe } or { auth_code, rememberMe }
   */
  router.route('/signup')
    .post(rateLimiter, async (req, res) => {
      await signupController.signup(req, res);
    });

  /**
   * POST /joinWaitlist
   * Join waitlist with email (passwordless)
   * Body: { email }
   */
  router.route('/joinWaitlist')
    .post(async (req, res) => {
      await signupController.joinWaitlist(req, res);
    });

  // ==================
  // SSO Routes
  // ==================
  
  /**
   * POST /sso/request
   * Request SSO code via email
   * Body: { email }
   */
  router.route('/sso/request')
    .post(rateLimiter, async (req, res) => {
      await ssoController.requestSSOCode(req, res);
    });

  /**
   * POST /sso/verify
   * Verify SSO code and sign in
   * Body: { email, code, rememberMe }
   */
  router.route('/sso/verify')
    .post(rateLimiter, async (req, res) => {
      await ssoController.verifySSOCode(req, res);
    });

  // ==================
  // Password Routes
  // ==================
  
  /**
   * POST /requestPasswordReset
   * Request password reset email
   * Body: { email }
   */
  router.route('/requestPasswordReset')
    .post(async (req, res) => {
      await passwordController.requestPasswordReset(req, res);
    });

  /**
   * POST /resetPassword
   * Reset password with token
   * Headers: Authorization: Bearer <token>
   * Body: { email, password }
   */
  router.route('/resetPassword')
    .post(async (req, res) => {
      await passwordController.resetPassword(req, res);
    });

  // ==================
  // Token Routes
  // ==================
  
  /**
   * POST /token/refresh
   * Refresh JWT using refresh token from cookie
   */
  router.route('/token/refresh')
    .post(async (req, res) => {
      await signinController.refreshAuthToken(req, res);
    });

  /**
   * POST /google/refresh
   * Refresh Google OAuth token
   * Requires authentication
   */
  router.route('/google/refresh')
    .post(requireAuth, async (req, res) => {
      await signinController.refreshGoogleToken(req, res);
    });

  return router;
}

export default createAuthRoutes;

