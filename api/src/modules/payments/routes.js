import { Router } from 'express';
import { requireAuth } from '../auth/strategies/index.js';
import {
  createPaymentController,
  createSplitPaymentController,
  createPayrollController,
  createPackageController,
  createRefundController,
  createWebhookController,
} from './controllers/index.js';
import {
  TransactionModel as DefaultTransactionModel,
  PackageModel as DefaultPackageModel,
  PaymentSplitModel as DefaultPaymentSplitModel,
} from './models/index.js';
import { UserModel as DefaultUserModel } from '../users/models/index.js';

/**
 * Create Payments Routes
 * 
 * @param {Object} deps - Dependencies
 * @param {Object} deps.TransactionModel - Transaction model
 * @param {Object} deps.PackageModel - Package model
 * @param {Object} deps.PaymentSplitModel - Payment split model
 * @param {Object} deps.UserModel - User model
 * @returns {Router} Express router with payment routes
 */
export function createPaymentRoutes(deps = {}) {
  const router = Router();

  // Use provided models or defaults
  const TransactionModel = deps.TransactionModel || DefaultTransactionModel;
  const PackageModel = deps.PackageModel || DefaultPackageModel;
  const PaymentSplitModel = deps.PaymentSplitModel || DefaultPaymentSplitModel;
  const UserModel = deps.UserModel || DefaultUserModel;

  // Create controllers
  const paymentController = createPaymentController({ TransactionModel, UserModel });
  const splitPaymentController = createSplitPaymentController({ 
    TransactionModel, 
    PaymentSplitModel, 
    UserModel 
  });
  const payrollController = createPayrollController({ TransactionModel, UserModel });
  const packageController = createPackageController({ PackageModel, TransactionModel, UserModel });
  const refundController = createRefundController({ TransactionModel });
  const webhookController = createWebhookController({ TransactionModel, UserModel });

  // ==================
  // Payment Routes
  // ==================

  /**
   * GET /payments/config
   * Get Stripe publishable key
   */
  router.get(
    '/config',
    async (req, res) => {
      const { getPublishableKey } = await import('../services/stripeService.js');
      res.json({ publishableKey: getPublishableKey() });
    }
  );

  /**
   * POST /payments/create-intent
   * Create payment intent for parent to admin payment
   * Body: { amount, recipientId, description, sessionId }
   */
  router.post(
    '/create-intent',
    requireAuth,
    async (req, res) => {
      await paymentController.createParentToAdminPayment(req, res);
    }
  );

  /**
   * POST /payments/confirm
   * Confirm payment (verify payment intent status)
   * Body: { paymentIntentId }
   */
  router.post(
    '/confirm',
    requireAuth,
    async (req, res) => {
      await paymentController.confirmPayment(req, res);
    }
  );

  /**
   * GET /payments/transactions
   * Get user's transactions
   * Query: { type, limit, offset }
   */
  router.get(
    '/transactions',
    requireAuth,
    async (req, res) => {
      await paymentController.getTransactions(req, res);
    }
  );

  /**
   * GET /payments/transactions/:id
   * Get single transaction
   */
  router.get(
    '/transactions/:id',
    requireAuth,
    async (req, res) => {
      await paymentController.getTransaction(req, res);
    }
  );

  // ==================
  // Split Payment Routes
  // ==================

  /**
   * POST /payments/split
   * Create split payment after parent payment succeeds
   * Body: { transactionId, tutorAmount, adminAmount, tutorId }
   */
  router.post(
    '/split',
    requireAuth,
    async (req, res) => {
      await splitPaymentController.createSplitPaymentHandler(req, res);
    }
  );

  /**
   * GET /payments/split/:transactionId
   * Get split payment details
   */
  router.get(
    '/split/:transactionId',
    requireAuth,
    async (req, res) => {
      await splitPaymentController.getSplitPayment(req, res);
    }
  );

  // ==================
  // Payroll Routes (Section A)
  // ==================

  /**
   * POST /payments/payroll
   * Create payroll payment (admin pays tutor)
   * Body: { tutorId, amount, description, sessionId }
   */
  router.post(
    '/payroll',
    requireAuth,
    async (req, res) => {
      await payrollController.createPayrollPayment(req, res);
    }
  );

  /**
   * GET /payments/payroll
   * Get payroll history (admin only)
   * Query: { tutorId, limit, offset }
   */
  router.get(
    '/payroll',
    requireAuth,
    async (req, res) => {
      await payrollController.getPayrollHistory(req, res);
    }
  );

  // ==================
  // Package Routes
  // ==================

  /**
   * GET /payments/packages
   * Get available packages
   */
  router.get(
    '/packages',
    async (req, res) => {
      await packageController.getPackages(req, res);
    }
  );

  /**
   * POST /payments/packages/purchase
   * Purchase package
   * Body: { packageId }
   */
  router.post(
    '/packages/purchase',
    requireAuth,
    async (req, res) => {
      await packageController.purchasePackage(req, res);
    }
  );

  /**
   * POST /payments/packages
   * Create package (admin only)
   * Body: { name, description, numberOfSessions, price, discountPercent, regularPricePerSession }
   */
  router.post(
    '/packages',
    requireAuth,
    async (req, res) => {
      await packageController.createPackage(req, res);
    }
  );

  /**
   * PUT /payments/packages/:id
   * Update package (admin only)
   */
  router.put(
    '/packages/:id',
    requireAuth,
    async (req, res) => {
      await packageController.updatePackage(req, res);
    }
  );

  // ==================
  // Refund Routes
  // ==================

  /**
   * POST /payments/refund
   * Create refund
   * Body: { transactionId, amount, reason }
   */
  router.post(
    '/refund',
    requireAuth,
    async (req, res) => {
      await refundController.createRefundHandler(req, res);
    }
  );

  /**
   * GET /payments/transactions/:id/refunds
   * Get refunds for a transaction
   */
  router.get(
    '/transactions/:id/refunds',
    requireAuth,
    async (req, res) => {
      await refundController.getRefunds(req, res);
    }
  );

  // ==================
  // Webhook Routes
  // ==================

  /**
   * POST /payments/webhook
   * Handle Stripe webhook events
   * Note: This endpoint should not use requireAuth as Stripe signs the request
   */
  router.post(
    '/webhook',
    // Raw body is needed for webhook signature verification
    async (req, res) => {
      await webhookController.handleWebhook(req, res);
    }
  );

  return router;
}

