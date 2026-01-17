import {
  createSplitPayment,
  retrievePaymentIntent,
} from '../services/stripeService.js';
import { TransactionModel, PaymentSplitModel } from '../models/index.js';
import { UserModel } from '../../users/models/index.js';

/**
 * Split Payment Controller
 * 
 * Handles automatic split payments where parent payment is split between tutor and admin
 * 
 * @param {Object} deps - Dependencies
 * @returns {Object} Controller functions
 */
export function createSplitPaymentController({ TransactionModel, PaymentSplitModel, UserModel }) {
  /**
   * Create split payment after parent payment succeeds
   * POST /payments/split
   */
  async function createSplitPaymentHandler(req, res) {
    try {
      const { transactionId, tutorAmount, adminAmount } = req.body;

      // Find transaction
      const transaction = await TransactionModel.findById(transactionId);
      if (!transaction) {
        return res.status(404).json({ error: 'Transaction not found' });
      }

      // Verify transaction is parent_to_admin and succeeded
      if (transaction.transactionType !== 'parent_to_admin') {
        return res.status(400).json({ 
          error: 'Split payment only available for parent_to_admin transactions' 
        });
      }

      if (transaction.status !== 'succeeded') {
        return res.status(400).json({ 
          error: 'Transaction must be succeeded before creating split payment' 
        });
      }

      // Check if split already exists
      const existingSplit = await PaymentSplitModel.findOne({ transactionId });
      if (existingSplit) {
        return res.status(400).json({ 
          error: 'Split payment already exists for this transaction' 
        });
      }

      // Get recipient (admin) and find tutor
      const admin = await UserModel.findById(transaction.recipientId);
      if (!admin || admin.role !== 'admin') {
        return res.status(400).json({ error: 'Invalid admin recipient' });
      }

      // For now, we'll need tutor info from the session or request
      // In a real implementation, you'd get this from the session data
      // For now, we'll require tutorId in the request
      const { tutorId } = req.body;
      if (!tutorId) {
        return res.status(400).json({ error: 'Tutor ID is required' });
      }

      const tutor = await UserModel.findById(tutorId);
      if (!tutor || tutor.role !== 'tutor') {
        return res.status(400).json({ error: 'Invalid tutor' });
      }

      // Get Stripe Connect account IDs (these would be set up during onboarding)
      const tutorStripeAccountId = tutor.stripeConnectAccountId;
      const adminStripeAccountId = admin.stripeConnectAccountId;

      if (!tutorStripeAccountId || !adminStripeAccountId) {
        return res.status(400).json({ 
          error: 'Stripe Connect accounts not set up for tutor or admin' 
        });
      }

      // Calculate amounts (in cents)
      const totalAmount = transaction.amountAfterFees; // Amount after Stripe fees
      const calculatedTutorAmount = tutorAmount || Math.round(totalAmount * 0.5); // Default 50/50 split
      const calculatedAdminAmount = adminAmount || (totalAmount - calculatedTutorAmount);

      // Verify amounts match
      if (calculatedTutorAmount + calculatedAdminAmount !== totalAmount) {
        return res.status(400).json({ 
          error: 'Split amounts must equal total amount after fees' 
        });
      }

      // Create split payment in Stripe
      const splitResult = await createSplitPayment({
        totalAmount,
        tutorAmount: calculatedTutorAmount,
        adminAmount: calculatedAdminAmount,
        paymentIntentId: transaction.stripePaymentIntentId,
        tutorStripeAccountId,
        adminStripeAccountId,
      });

      // Create payment split record
      const paymentSplit = await PaymentSplitModel.create({
        transactionId,
        originalAmount: transaction.amount,
        stripeFee: transaction.stripeFee,
        tutorAmount: calculatedTutorAmount,
        adminAmount: calculatedAdminAmount,
        tutorTransferId: splitResult.tutorTransfer?.id,
        adminTransferId: splitResult.adminTransfer?.id,
        tutorStripeAccountId,
        adminStripeAccountId,
        status: splitResult.errors.length === 0 ? 'completed' : 
               (splitResult.errors.length === 2 ? 'failed' : 'partially_failed'),
        errors: splitResult.errors,
        completedAt: splitResult.errors.length === 0 ? new Date() : null,
      });

      // Update transaction with split payment info
      transaction.splitPayment = {
        tutorAmount: calculatedTutorAmount,
        adminAmount: calculatedAdminAmount,
        tutorStripeAccountId,
        adminStripeAccountId,
      };
      await transaction.save();

      res.json({
        paymentSplit,
        transfers: {
          tutor: splitResult.tutorTransfer,
          admin: splitResult.adminTransfer,
        },
        errors: splitResult.errors,
      });
    } catch (error) {
      console.error('Error creating split payment:', error);
      res.status(500).json({ 
        error: 'Failed to create split payment',
        message: error.message 
      });
    }
  }

  /**
   * Get split payment details
   * GET /payments/split/:transactionId
   */
  async function getSplitPayment(req, res) {
    try {
      const { transactionId } = req.params;

      const paymentSplit = await PaymentSplitModel.findOne({ transactionId })
        .populate('transactionId');

      if (!paymentSplit) {
        return res.status(404).json({ error: 'Split payment not found' });
      }

      res.json({ paymentSplit });
    } catch (error) {
      console.error('Error fetching split payment:', error);
      res.status(500).json({ 
        error: 'Failed to fetch split payment',
        message: error.message 
      });
    }
  }

  return {
    createSplitPaymentHandler,
    getSplitPayment,
  };
}



