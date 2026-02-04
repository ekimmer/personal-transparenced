import Stripe from 'stripe';
import config from '../../../shared/config/index.js';

/**
 * Stripe Service
 * 
 * Handles all Stripe API interactions including:
 * - Creating payment intents
 * - Processing payments
 * - Handling split payments
 * - Managing refunds
 * - Webhook processing
 */

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-12-18.acacia',
});

/**
 * Calculate Stripe fee
 * @param {number} amount - Amount in cents
 * @returns {number} Fee in cents
 */
export function calculateStripeFee(amount) {
  // Stripe fee: 2.9% + $0.30
  const percentageFee = Math.round(amount * 0.029);
  const fixedFee = 30; // $0.30 in cents
  return percentageFee + fixedFee;
}

/**
 * Calculate amount after Stripe fees
 * @param {number} amount - Amount in cents
 * @returns {number} Amount after fees in cents
 */
export function calculateAmountAfterFees(amount) {
  return amount - calculateStripeFee(amount);
}

/**
 * Create or retrieve Stripe customer
 * @param {Object} user - User object
 * @param {string} email - User email
 * @returns {Promise<Object>} Stripe customer object
 */
export async function getOrCreateCustomer(user, email) {
  if (user.stripeCustomerId) {
    try {
      return await stripe.customers.retrieve(user.stripeCustomerId);
    } catch (error) {
      // Customer doesn't exist, create new one
      console.warn(`Stripe customer ${user.stripeCustomerId} not found, creating new customer`);
    }
  }

  const customer = await stripe.customers.create({
    email,
    metadata: {
      userId: user._id.toString(),
    },
  });

  return customer;
}

/**
 * Create payment intent for parent to admin payment
 * @param {Object} params
 * @param {number} params.amount - Amount in cents
 * @param {string} params.customerId - Stripe customer ID
 * @param {string} params.description - Payment description
 * @param {Object} params.metadata - Additional metadata
 * @returns {Promise<Object>} Payment intent
 */
export async function createPaymentIntent({ amount, customerId, description, metadata = {} }) {
  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency: 'usd',
    customer: customerId,
    description,
    metadata,
    automatic_payment_methods: {
      enabled: true,
    },
  });

  return paymentIntent;
}

/**
 * Create split payment (parent pays, funds split between tutor and admin)
 * @param {Object} params
 * @param {number} params.totalAmount - Total amount in cents
 * @param {number} params.tutorAmount - Amount to tutor in cents
 * @param {number} params.adminAmount - Amount to admin in cents
 * @param {string} params.paymentIntentId - Stripe payment intent ID
 * @param {string} params.tutorStripeAccountId - Tutor's Stripe Connect account ID
 * @param {string} params.adminStripeAccountId - Admin's Stripe Connect account ID
 * @returns {Promise<Object>} Transfer results
 */
export async function createSplitPayment({
  totalAmount,
  tutorAmount,
  adminAmount,
  paymentIntentId,
  tutorStripeAccountId,
  adminStripeAccountId,
}) {
  // First, retrieve the payment intent to get the charge
  const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
  
  if (paymentIntent.status !== 'succeeded') {
    throw new Error('Payment intent must be succeeded before creating split payment');
  }

  const chargeId = paymentIntent.latest_charge;
  if (!chargeId) {
    throw new Error('No charge found for payment intent');
  }

  const results = {
    tutorTransfer: null,
    adminTransfer: null,
    errors: [],
  };

  // Transfer to tutor (if amount > 0)
  if (tutorAmount > 0 && tutorStripeAccountId) {
    try {
      results.tutorTransfer = await stripe.transfers.create({
        amount: tutorAmount,
        currency: 'usd',
        destination: tutorStripeAccountId,
        source_transaction: chargeId,
      });
    } catch (error) {
      results.errors.push({
        recipient: 'tutor',
        error: error.message,
      });
    }
  }

  // Transfer to admin (if amount > 0)
  if (adminAmount > 0 && adminStripeAccountId) {
    try {
      results.adminTransfer = await stripe.transfers.create({
        amount: adminAmount,
        currency: 'usd',
        destination: adminStripeAccountId,
        source_transaction: chargeId,
      });
    } catch (error) {
      results.errors.push({
        recipient: 'admin',
        error: error.message,
      });
    }
  }

  return results;
}

/**
 * Create transfer for admin to tutor payroll
 * @param {Object} params
 * @param {number} params.amount - Amount in cents
 * @param {string} params.tutorStripeAccountId - Tutor's Stripe Connect account ID
 * @param {string} params.description - Transfer description
 * @param {string} params.sourceAccountId - Admin's Stripe account ID (for Connect)
 * @returns {Promise<Object>} Transfer object
 */
export async function createPayrollTransfer({
  amount,
  tutorStripeAccountId,
  description,
  sourceAccountId,
}) {
  const transfer = await stripe.transfers.create({
    amount,
    currency: 'usd',
    destination: tutorStripeAccountId,
    description,
    ...(sourceAccountId && { source_transaction: sourceAccountId }),
  });

  return transfer;
}

/**
 * Create refund
 * @param {Object} params
 * @param {string} params.chargeId - Stripe charge ID
 * @param {number} params.amount - Refund amount in cents (optional, full refund if not provided)
 * @param {string} params.reason - Refund reason
 * @returns {Promise<Object>} Refund object
 */
export async function createRefund({ chargeId, amount, reason = 'requested_by_customer' }) {
  const refundParams = {
    charge: chargeId,
    reason,
  };

  if (amount) {
    refundParams.amount = amount;
  }

  const refund = await stripe.refunds.create(refundParams);
  return refund;
}

/**
 * Retrieve payment intent
 * @param {string} paymentIntentId - Payment intent ID
 * @returns {Promise<Object>} Payment intent
 */
export async function retrievePaymentIntent(paymentIntentId) {
  return await stripe.paymentIntents.retrieve(paymentIntentId);
}

/**
 * Verify webhook signature
 * @param {string} payload - Raw request body
 * @param {string} signature - Stripe signature header
 * @param {string} webhookSecret - Webhook secret
 * @returns {Object} Event object
 */
export function verifyWebhookSignature(payload, signature, webhookSecret) {
  return stripe.webhooks.constructEvent(payload, signature, webhookSecret);
}

/**
 * Get Stripe client for frontend
 * @returns {string} Stripe publishable key
 */
export function getPublishableKey() {
  return process.env.STRIPE_PUBLISHABLE_KEY || '';
}

export default {
  stripe,
  calculateStripeFee,
  calculateAmountAfterFees,
  getOrCreateCustomer,
  createPaymentIntent,
  createSplitPayment,
  createPayrollTransfer,
  createRefund,
  retrievePaymentIntent,
  verifyWebhookSignature,
  getPublishableKey,
};



