import {
  createPayrollTransfer,
  getOrCreateCustomer,
} from '../services/stripeService.js';
import { TransactionModel } from '../models/index.js';
import { UserModel } from '../../users/models/index.js';

/**
 * Payroll Controller
 * 
 * Handles admin to tutor payroll payments (Section A)
 * 
 * @param {Object} deps - Dependencies
 * @returns {Object} Controller functions
 */
export function createPayrollController({ TransactionModel, UserModel }) {
  /**
   * Create payroll payment (admin pays tutor)
   * POST /payments/payroll
   */
  async function createPayrollPayment(req, res) {
    try {
      const { tutorId, amount, description, sessionId } = req.body;
      const adminId = req.user._id;

      // Verify user is admin
      if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Only admins can create payroll payments' });
      }

      // Validate amount
      if (!amount || amount < 100) { // Minimum $1.00
        return res.status(400).json({ error: 'Amount must be at least $1.00' });
      }

      // Get tutor
      const tutor = await UserModel.findById(tutorId);
      if (!tutor || tutor.role !== 'tutor') {
        return res.status(400).json({ error: 'Invalid tutor' });
      }

      // Check if tutor has Stripe Connect account
      const tutorStripeAccountId = tutor.stripeConnectAccountId;
      if (!tutorStripeAccountId) {
        return res.status(400).json({ 
          error: 'Tutor does not have Stripe Connect account set up' 
        });
      }

      // Get admin's Stripe account ID
      const adminStripeAccountId = req.user.stripeConnectAccountId;
      if (!adminStripeAccountId) {
        return res.status(400).json({ 
          error: 'Admin does not have Stripe Connect account set up' 
        });
      }

      // Create transfer in Stripe
      const transfer = await createPayrollTransfer({
        amount,
        tutorStripeAccountId,
        description: description || `Payroll payment to ${tutor.firstName} ${tutor.lastName}`,
        sourceAccountId: adminStripeAccountId,
      });

      // Create transaction record
      const transaction = await TransactionModel.create({
        stripeChargeId: transfer.id,
        transactionType: 'admin_to_tutor',
        payerId: adminId,
        recipientId: tutorId,
        amount,
        amountAfterFees: amount, // No fees for transfers
        sessionId,
        description,
        status: transfer.status === 'paid' ? 'succeeded' : 'processing',
        paidAt: transfer.status === 'paid' ? new Date() : null,
      });

      res.json({
        transaction,
        transfer,
      });
    } catch (error) {
      console.error('Error creating payroll payment:', error);
      res.status(500).json({ 
        error: 'Failed to create payroll payment',
        message: error.message 
      });
    }
  }

  /**
   * Get payroll history (for admin)
   * GET /payments/payroll
   */
  async function getPayrollHistory(req, res) {
    try {
      // Verify user is admin
      if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Only admins can view payroll history' });
      }

      const { tutorId, limit = 50, offset = 0 } = req.query;

      const query = {
        transactionType: 'admin_to_tutor',
        payerId: req.user._id,
      };

      if (tutorId) {
        query.recipientId = tutorId;
      }

      const transactions = await TransactionModel.find(query)
        .populate('recipientId', 'firstName lastName email')
        .sort({ createdAt: -1 })
        .limit(parseInt(limit))
        .skip(parseInt(offset));

      const total = await TransactionModel.countDocuments(query);

      res.json({
        transactions,
        total,
        limit: parseInt(limit),
        offset: parseInt(offset),
      });
    } catch (error) {
      console.error('Error fetching payroll history:', error);
      res.status(500).json({ 
        error: 'Failed to fetch payroll history',
        message: error.message 
      });
    }
  }

  return {
    createPayrollPayment,
    getPayrollHistory,
  };
}



