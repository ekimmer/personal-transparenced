import { Router } from 'express';
import { createProfileController } from './controllers/profileController.js';
import { createEmailController } from './controllers/emailController.js';
import { requireAuth } from '../auth/strategies/index.js';

/**
 * Create Users Routes
 * 
 * @param {Object} deps - Dependencies
 * @param {Object} deps.UserModel - Mongoose User model
 * @returns {Router} Express router with user routes
 * 
 * @example
 * import { createUserRoutes } from './modules/users';
 * import UserModel from './modules/users/models/User';
 * 
 * const userRouter = createUserRoutes({ UserModel });
 * app.use('/api', userRouter);
 */
export function createUserRoutes({ UserModel }) {
  const router = Router();

  // Create controllers with dependencies
  const profileController = createProfileController({ UserModel });
  const emailController = createEmailController({ UserModel });

  // ==================
  // Profile Routes
  // ==================
  
  /**
   * GET /user
   * Fetch current user profile
   * Requires authentication
   */
  router.route('/user')
    .get(requireAuth, async (req, res) => {
      await profileController.fetchUserProfile(req, res);
    })
    /**
     * PUT /user
     * Update current user profile
     * Requires authentication
     * Body: { firstName, lastName, role, country, timeZone, bio, username, company, profilePicture }
     */
    .put(requireAuth, async (req, res) => {
      await profileController.updateUserProfile(req, res);
    });

  // ==================
  // Email Verification Routes
  // ==================
  
  /**
   * POST /requestVerifyEmail
   * Request email verification email
   * Body: { email }
   */
  router.route('/requestVerifyEmail')
    .post(async (req, res) => {
      await emailController.requestVerifyEmail(req, res);
    });

  /**
   * POST /verifyEmail
   * Verify email with token
   * Headers: Authorization: Bearer <token>
   */
  router.route('/verifyEmail')
    .post(async (req, res) => {
      await emailController.verifyEmail(req, res);
    });

  // ==================
  // Email Change Routes
  // ==================
  
  /**
   * POST /requestEmailChange
   * Request email change
   * Body: { email, newEmail }
   */
  router.route('/requestEmailChange')
    .post(async (req, res) => {
      await emailController.requestEmailChange(req, res);
    });

  /**
   * POST /confirmEmailChange
   * Confirm email change with token
   * Headers: Authorization: Bearer <token>
   */
  router.route('/confirmEmailChange')
    .post(async (req, res) => {
      await emailController.confirmEmailChange(req, res);
    });

  return router;
}

export default createUserRoutes;

