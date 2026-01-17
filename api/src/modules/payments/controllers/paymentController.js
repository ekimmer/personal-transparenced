import {
  getOrCreateCustomer,
  createPaymentIntent,
  calculateStripeFee,
  calculateAmountAfterFees,
  retrievePaymentIntent,
} from '../services/stripeService.js';
import { TransactionModel } from '../models/index.js';
import { UserModel } from '../../users/models/index.js';

/**
 * Create Payment Controller
 * 
 * @param {Object} deps - Dependencies
 * @param {Object} deps.TransactionModel - Transaction model
 * @param {Object} deps.UserModel - User model
 * @returns {Object} Controller functions
 */
export function createPaymentController({ TransactionModel, UserModel }) {
  /**
   * Create payment intent for parent to admin payment
   * POST /payments/create-intent
   */
  async function createParentToAdminPayment(req, res) {
    try {
      const { amount, recipientId, description, sessionId } = req.body;
      const payerId = req.user._id;

      // Validate amount
      if (!amount || amount < 100) { // Minimum $1.00
        return res.status(400).json({ 
          error: 'Amount must be at least $1.00' 
        });
      }

      // Validate recipient
      const recipient = await UserModel.findById(recipientId);
      if (!recipient || recipient.role !== 'admin') {
        return res.status(400).json({ 
          error: 'Invalid recipient. Must be an admin.' 
        });
      }

      // Get or create Stripe customer
      const customer = await getOrCreateCustomer(req.user, req.user.email);
      
      // Update user with Stripe customer ID if not set
      if (!req.user.stripeCustomerId) {
        await UserModel.findByIdAndUpdate(payerId, {
          stripeCustomerId: customer.id,
        });
      }

      // Calculate fees (fee is passed to parent)
      const stripeFee = calculateStripeFee(amount);
      const totalAmount = amount + stripeFee; // Parent pays amount + fee

      // Create payment intent
      const paymentIntent = await createPaymentIntent({
        amount: totalAmount,
        customerId: customer.id,
        description: description || `Payment to ${recipient.firstName} ${recipient.lastName}`,
        metadata: {
          payerId: payerId.toString(),
          recipientId: recipientId.toString(),
          sessionId: sessionId || '',
          originalAmount: amount.toString(),
          stripeFee: stripeFee.toString(),
        },
      });

      // Create transaction record
      const transaction = await TransactionModel.create({
        stripePaymentIntentId: paymentIntent.id,
        transactionType: 'parent_to_admin',
        payerId,
        recipientId,
        amount: totalAmount, // Total amount parent pays
        stripeFee,
        amountAfterFees: amount, // Amount admin receives after fees
        sessionId,
        description,
        status: 'pending',
      });

      res.json({
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
        transactionId: transaction._id,
        amount: totalAmount,
        stripeFee,
        amountAfterFees: amount,
      });
    } catch (error) {
      console.error('Error creating payment intent:', error);
      res.status(500).json({ 
        error: 'Failed to create payment intent',
        message: error.message 
      });
    }
  }

  /**
   * Confirm payment (verify payment intent status)
   * POST /payments/confirm
   */
  async function confirmPayment(req, res) {
    try {
      const { paymentIntentId } = req.body;

      if (!paymentIntentId) {
        return res.status(400).json({ error: 'Payment intent ID is required' });
      }

      // Retrieve payment intent from Stripe
      const paymentIntent = await retrievePaymentIntent(paymentIntentId);

      // Find transaction
      const transaction = await TransactionModel.findOne({
        stripePaymentIntentId: paymentIntentId,
      });

      if (!transaction) {
        return res.status(404).json({ error: 'Transaction not found' });
      }

      // Update transaction status
      const statusMap = {
        succeeded: 'succeeded',
        processing: 'processing',
        requires_payment_method: 'failed',
        requires_confirmation: 'pending',
        requires_action: 'pending',
        canceled: 'failed',
      };

      transaction.status = statusMap[paymentIntent.status] || 'pending';
      
      if (paymentIntent.status === 'succeeded') {
        transaction.paidAt = new Date();
        transaction.stripeChargeId = paymentIntent.latest_charge;
      }

      await transaction.save();

      res.json({
        status: transaction.status,
        transaction: transaction,
        paymentIntent: {
          status: paymentIntent.status,
          amount: paymentIntent.amount,
        },
      });
    } catch (error) {
      console.error('Error confirming payment:', error);
      res.status(500).json({ 
        error: 'Failed to confirm payment',
        message: error.message 
      });
    }
  }

  /**
   * Get user's transactions
   * GET /payments/transactions
   */
  async function getTransactions(req, res) {
    try {
      const userId = req.user._id;
      const { type, limit = 50, offset = 0 } = req.query;

      const query = {
        $or: [
          { payerId: userId },
          { recipientId: userId },
        ],
      };

      if (type) {
        query.transactionType = type;
      }

      const transactions = await TransactionModel.find(query)
        .populate('payerId', 'firstName lastName email')
        .populate('recipientId', 'firstName lastName email')
        .populate('packageId')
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
      console.error('Error fetching transactions:', error);
      res.status(500).json({ 
        error: 'Failed to fetch transactions',
        message: error.message 
      });
    }
  }

  /**
   * Get single transaction
   * GET /payments/transactions/:id
   */
  async function getTransaction(req, res) {
    try {
      const { id } = req.params;
      const userId = req.user._id;

      const transaction = await TransactionModel.findOne({
        _id: id,
        $or: [
          { payerId: userId },
          { recipientId: userId },
        ],
      })
        .populate('payerId', 'firstName lastName email')
        .populate('recipientId', 'firstName lastName email')
        .populate('packageId');

      if (!transaction) {
        return res.status(404).json({ error: 'Transaction not found' });
      }

      res.json({ transaction });
    } catch (error) {
      console.error('Error fetching transaction:', error);
      res.status(500).json({ 
        error: 'Failed to fetch transaction',
        message: error.message 
      });
    }
  }

  return {
    createParentToAdminPayment,
    confirmPayment,
    getTransactions,
    getTransaction,
  };
}



