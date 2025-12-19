import {
  verifyWebhookSignature,
} from '../services/stripeService.js';
import { TransactionModel } from '../models/index.js';
import { UserModel } from '../../users/models/index.js';

/**
 * Webhook Controller
 * 
 * Handles Stripe webhook events
 * 
 * @param {Object} deps - Dependencies
 * @returns {Object} Controller functions
 */
export function createWebhookController({ TransactionModel, UserModel }) {
  /**
   * Handle Stripe webhook
   * POST /payments/webhook
   */
  async function handleWebhook(req, res) {
    const sig = req.headers['stripe-signature'];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!webhookSecret) {
      console.error('Stripe webhook secret not configured');
      return res.status(500).json({ error: 'Webhook secret not configured' });
    }

    let event;

    try {
      // Use rawBody if available (from middleware), otherwise use body
      const payload = req.rawBody || req.body;
      event = verifyWebhookSignature(payload, sig, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the event
    try {
      switch (event.type) {
        case 'payment_intent.succeeded':
          await handlePaymentIntentSucceeded(event.data.object);
          break;

        case 'payment_intent.payment_failed':
          await handlePaymentIntentFailed(event.data.object);
          break;

        case 'charge.refunded':
          await handleChargeRefunded(event.data.object);
          break;

        case 'transfer.created':
        case 'transfer.paid':
        case 'transfer.failed':
          await handleTransfer(event.data.object);
          break;

        default:
          console.log(`Unhandled event type: ${event.type}`);
      }

      res.json({ received: true });
    } catch (error) {
      console.error('Error handling webhook:', error);
      res.status(500).json({ error: 'Webhook handler failed' });
    }
  }

  /**
   * Handle successful payment intent
   */
  async function handlePaymentIntentSucceeded(paymentIntent) {
    const transaction = await TransactionModel.findOne({
      stripePaymentIntentId: paymentIntent.id,
    });

    if (transaction) {
      transaction.status = 'succeeded';
      transaction.paidAt = new Date();
      transaction.stripeChargeId = paymentIntent.latest_charge;
      await transaction.save();

      // If this is a package purchase, add credits to user
      if (transaction.transactionType === 'package_purchase' && transaction.creditsAdded) {
        const user = await UserModel.findById(transaction.payerId);
        if (user) {
          // Add credits to user (you'll need to add a credits field to User model)
          user.sessionCredits = (user.sessionCredits || 0) + transaction.creditsAdded;
          await user.save();
        }
      }
    }
  }

  /**
   * Handle failed payment intent
   */
  async function handlePaymentIntentFailed(paymentIntent) {
    const transaction = await TransactionModel.findOne({
      stripePaymentIntentId: paymentIntent.id,
    });

    if (transaction) {
      transaction.status = 'failed';
      transaction.failedAt = new Date();
      await transaction.save();
    }
  }

  /**
   * Handle charge refunded
   */
  async function handleChargeRefunded(charge) {
    // This is handled in the refund controller, but we can update here too
    console.log('Charge refunded:', charge.id);
  }

  /**
   * Handle transfer events
   */
  async function handleTransfer(transfer) {
    // Update payment split records if needed
    console.log('Transfer event:', transfer.id, transfer.status);
  }

  return {
    handleWebhook,
  };
}

