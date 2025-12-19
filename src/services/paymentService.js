/**
 * Payment Service
 * 
 * Handles all payment-related API calls and Stripe integration
 */

import apiClient from './apiClient.js';
import { loadStripe } from '@stripe/stripe-js';

// Initialize Stripe (publishable key will be fetched from backend)
let stripePromise = null;

/**
 * Get Stripe instance
 */
async function getStripe() {
  if (!stripePromise) {
    // Fetch publishable key from backend
    const { data, error } = await apiClient.request('/api/payments/config', {
      method: 'GET',
    });

    if (error || !data?.publishableKey) {
      throw new Error('Failed to get Stripe publishable key');
    }

    stripePromise = loadStripe(data.publishableKey);
  }
  return stripePromise;
}

/**
 * Create payment intent for parent to admin payment
 * @param {Object} params
 * @param {number} params.amount - Amount in cents
 * @param {string} params.recipientId - Admin user ID
 * @param {string} params.description - Payment description
 * @param {string} params.sessionId - Session ID (optional)
 * @returns {Promise<Object>} Payment intent data
 */
export async function createPaymentIntent({ amount, recipientId, description, sessionId }) {
  const { data, error } = await apiClient.request('/api/payments/create-intent', {
    method: 'POST',
    body: JSON.stringify({
      amount,
      recipientId,
      description,
      sessionId,
    }),
  });

  if (error) {
    throw new Error(error.message || 'Failed to create payment intent');
  }

  return data;
}

/**
 * Confirm payment
 * @param {string} paymentIntentId - Stripe payment intent ID
 * @returns {Promise<Object>} Payment confirmation data
 */
export async function confirmPayment(paymentIntentId) {
  const { data, error } = await apiClient.request('/api/payments/confirm', {
    method: 'POST',
    body: JSON.stringify({ paymentIntentId }),
  });

  if (error) {
    throw new Error(error.message || 'Failed to confirm payment');
  }

  return data;
}

/**
 * Process payment with Stripe Elements
 * @param {Object} params
 * @param {string} params.clientSecret - Payment intent client secret
 * @param {Object} params.elements - Stripe Elements instance
 * @param {Object} params.paymentMethod - Payment method data
 * @returns {Promise<Object>} Payment result
 */
export async function processPayment({ clientSecret, elements, paymentMethod }) {
  const stripe = await getStripe();

  if (!stripe) {
    throw new Error('Stripe failed to initialize');
  }

  // Confirm payment with Stripe
  const { error, paymentIntent } = await stripe.confirmPayment({
    elements,
    clientSecret,
    confirmParams: {
      payment_method: paymentMethod,
      return_url: `${window.location.origin}/payment-success`,
    },
    redirect: 'if_required',
  });

  if (error) {
    throw new Error(error.message || 'Payment failed');
  }

  // Confirm payment on backend
  if (paymentIntent.status === 'succeeded') {
    await confirmPayment(paymentIntent.id);
  }

  return { paymentIntent, error: null };
}

/**
 * Get user transactions
 * @param {Object} params
 * @param {string} params.type - Transaction type filter
 * @param {number} params.limit - Number of transactions
 * @param {number} params.offset - Offset for pagination
 * @returns {Promise<Object>} Transactions data
 */
export async function getTransactions({ type, limit = 50, offset = 0 } = {}) {
  const queryParams = new URLSearchParams();
  if (type) queryParams.append('type', type);
  if (limit) queryParams.append('limit', limit);
  if (offset) queryParams.append('offset', offset);

  const { data, error } = await apiClient.request(
    `/api/payments/transactions?${queryParams}`,
    {
      method: 'GET',
    }
  );

  if (error) {
    throw new Error(error.message || 'Failed to fetch transactions');
  }

  return data;
}

/**
 * Get single transaction
 * @param {string} transactionId - Transaction ID
 * @returns {Promise<Object>} Transaction data
 */
export async function getTransaction(transactionId) {
  const { data, error } = await apiClient.request(
    `/api/payments/transactions/${transactionId}`,
    {
      method: 'GET',
    }
  );

  if (error) {
    throw new Error(error.message || 'Failed to fetch transaction');
  }

  return data;
}

/**
 * Create split payment
 * @param {Object} params
 * @param {string} params.transactionId - Transaction ID
 * @param {number} params.tutorAmount - Amount to tutor in cents
 * @param {number} params.adminAmount - Amount to admin in cents
 * @param {string} params.tutorId - Tutor user ID
 * @returns {Promise<Object>} Split payment data
 */
export async function createSplitPayment({ transactionId, tutorAmount, adminAmount, tutorId }) {
  const { data, error } = await apiClient.request('/api/payments/split', {
    method: 'POST',
    body: JSON.stringify({
      transactionId,
      tutorAmount,
      adminAmount,
      tutorId,
    }),
  });

  if (error) {
    throw new Error(error.message || 'Failed to create split payment');
  }

  return data;
}

/**
 * Create payroll payment (admin to tutor)
 * @param {Object} params
 * @param {string} params.tutorId - Tutor user ID
 * @param {number} params.amount - Amount in cents
 * @param {string} params.description - Payment description
 * @param {string} params.sessionId - Session ID (optional)
 * @returns {Promise<Object>} Payroll payment data
 */
export async function createPayrollPayment({ tutorId, amount, description, sessionId }) {
  const { data, error } = await apiClient.request('/api/payments/payroll', {
    method: 'POST',
    body: JSON.stringify({
      tutorId,
      amount,
      description,
      sessionId,
    }),
  });

  if (error) {
    throw new Error(error.message || 'Failed to create payroll payment');
  }

  return data;
}

/**
 * Get payroll history
 * @param {Object} params
 * @param {string} params.tutorId - Tutor ID filter (optional)
 * @param {number} params.limit - Number of records
 * @param {number} params.offset - Offset for pagination
 * @returns {Promise<Object>} Payroll history data
 */
export async function getPayrollHistory({ tutorId, limit = 50, offset = 0 } = {}) {
  const queryParams = new URLSearchParams();
  if (tutorId) queryParams.append('tutorId', tutorId);
  if (limit) queryParams.append('limit', limit);
  if (offset) queryParams.append('offset', offset);

  const { data, error } = await apiClient.request(
    `/api/payments/payroll?${queryParams}`,
    {
      method: 'GET',
    }
  );

  if (error) {
    throw new Error(error.message || 'Failed to fetch payroll history');
  }

  return data;
}

/**
 * Get available packages
 * @returns {Promise<Object>} Packages data
 */
export async function getPackages() {
  const { data, error } = await apiClient.request('/api/payments/packages', {
    method: 'GET',
  });

  if (error) {
    throw new Error(error.message || 'Failed to fetch packages');
  }

  return data;
}

/**
 * Purchase package
 * @param {string} packageId - Package ID
 * @returns {Promise<Object>} Purchase data
 */
export async function purchasePackage(packageId) {
  const { data, error } = await apiClient.request('/api/payments/packages/purchase', {
    method: 'POST',
    body: JSON.stringify({ packageId }),
  });

  if (error) {
    throw new Error(error.message || 'Failed to purchase package');
  }

  return data;
}

/**
 * Create refund
 * @param {Object} params
 * @param {string} params.transactionId - Transaction ID
 * @param {number} params.amount - Refund amount in cents (optional, full refund if not provided)
 * @param {string} params.reason - Refund reason
 * @returns {Promise<Object>} Refund data
 */
export async function createRefund({ transactionId, amount, reason }) {
  const { data, error } = await apiClient.request('/api/payments/refund', {
    method: 'POST',
    body: JSON.stringify({
      transactionId,
      amount,
      reason,
    }),
  });

  if (error) {
    throw new Error(error.message || 'Failed to create refund');
  }

  return data;
}

/**
 * Get refunds for a transaction
 * @param {string} transactionId - Transaction ID
 * @returns {Promise<Object>} Refunds data
 */
export async function getRefunds(transactionId) {
  const { data, error } = await apiClient.request(
    `/api/payments/transactions/${transactionId}/refunds`,
    {
      method: 'GET',
    }
  );

  if (error) {
    throw new Error(error.message || 'Failed to fetch refunds');
  }

  return data;
}

export default {
  getStripe,
  createPaymentIntent,
  confirmPayment,
  processPayment,
  getTransactions,
  getTransaction,
  createSplitPayment,
  createPayrollPayment,
  getPayrollHistory,
  getPackages,
  purchasePackage,
  createRefund,
  getRefunds,
};

