import {
  createRefund,
  retrievePaymentIntent,
} from '../services/stripeService.js';
import { TransactionModel } from '../models/index.js';

/**
 * Refund Controller
 * 
 * Handles refunds for transactions
 * 
 * @param {Object} deps - Dependencies
 * @returns {Object} Controller functions
 */
export function createRefundController({ TransactionModel }) {
  /**
   * Create refund
   * POST /payments/refund
   */
  async function createRefundHandler(req, res) {
    try {
      const { transactionId, amount, reason } = req.body;

      // Find transaction
      const transaction = await TransactionModel.findById(transactionId);
      if (!transaction) {
        return res.status(404).json({ error: 'Transaction not found' });
      }

      // Verify user has permission (must be payer or recipient)
      const userId = req.user._id.toString();
      const payerId = transaction.payerId.toString();
      const recipientId = transaction.recipientId?.toString();

      if (userId !== payerId && userId !== recipientId && req.user.role !== 'admin') {
        return res.status(403).json({ 
          error: 'You do not have permission to refund this transaction' 
        });
      }

      // Verify transaction can be refunded
      if (transaction.status !== 'succeeded') {
        return res.status(400).json({ 
          error: 'Only succeeded transactions can be refunded' 
        });
      }

      if (!transaction.stripeChargeId) {
        return res.status(400).json({ 
          error: 'Transaction does not have a charge ID' 
        });
      }

      // Calculate refund amount
      const refundAmount = amount || transaction.amount;
      if (refundAmount > transaction.amount) {
        return res.status(400).json({ 
          error: 'Refund amount cannot exceed transaction amount' 
        });
      }

      // Check existing refunds
      const totalRefunded = transaction.refunds.reduce(
        (sum, refund) => sum + refund.amount, 
        0
      );

      if (totalRefunded + refundAmount > transaction.amount) {
        return res.status(400).json({ 
          error: 'Total refund amount cannot exceed transaction amount' 
        });
      }

      // Create refund in Stripe
      const refund = await createRefund({
        chargeId: transaction.stripeChargeId,
        amount: refundAmount,
        reason: reason || 'requested_by_customer',
      });

      // Update transaction
      transaction.refunds.push({
        refundId: refund.id,
        amount: refundAmount,
        reason: reason || 'requested_by_customer',
        createdAt: new Date(),
      });

      // Update transaction status
      const totalRefunds = totalRefunded + refundAmount;
      if (totalRefunds >= transaction.amount) {
        transaction.status = 'refunded';
      } else {
        transaction.status = 'partially_refunded';
      }

      await transaction.save();

      res.json({
        refund,
        transaction,
      });
    } catch (error) {
      console.error('Error creating refund:', error);
      res.status(500).json({ 
        error: 'Failed to create refund',
        message: error.message 
      });
    }
  }

  /**
   * Get refunds for a transaction
   * GET /payments/transactions/:id/refunds
   */
  async function getRefunds(req, res) {
    try {
      const { id } = req.params;

      const transaction = await TransactionModel.findById(id);
      if (!transaction) {
        return res.status(404).json({ error: 'Transaction not found' });
      }

      // Verify user has permission
      const userId = req.user._id.toString();
      const payerId = transaction.payerId.toString();
      const recipientId = transaction.recipientId?.toString();

      if (userId !== payerId && userId !== recipientId && req.user.role !== 'admin') {
        return res.status(403).json({ 
          error: 'You do not have permission to view this transaction' 
        });
      }

      res.json({
        refunds: transaction.refunds,
        totalRefunded: transaction.refunds.reduce(
          (sum, refund) => sum + refund.amount, 
          0
        ),
      });
    } catch (error) {
      console.error('Error fetching refunds:', error);
      res.status(500).json({ 
        error: 'Failed to fetch refunds',
        message: error.message 
      });
    }
  }

  return {
    createRefundHandler,
    getRefunds,
  };
}



