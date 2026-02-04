/**
 * Payments Module
 * 
 * Provides payment functionality including:
 * - Parent to Admin payments (Section B)
 * - Admin to Tutor payroll (Section A)
 * - Split payments
 * - Package purchases
 * - Refunds
 * 
 * @module modules/payments
 */

import { createPaymentRoutes } from './routes.js';
import {
  TransactionModel,
  PackageModel,
  PaymentSplitModel,
} from './models/index.js';

/**
 * Create payment routes with dependencies
 * 
 * @param {Object} deps - Dependencies
 * @param {Object} deps.TransactionModel - Transaction model (optional)
 * @param {Object} deps.PackageModel - Package model (optional)
 * @param {Object} deps.PaymentSplitModel - Payment split model (optional)
 * @param {Object} deps.UserModel - User model (optional)
 * @returns {Router} Express router
 */
export function createRoutes(deps = {}) {
  return createPaymentRoutes({
    TransactionModel: deps.TransactionModel || TransactionModel,
    PackageModel: deps.PackageModel || PackageModel,
    PaymentSplitModel: deps.PaymentSplitModel || PaymentSplitModel,
    UserModel: deps.UserModel || deps.UserModel,
  });
}

// Export models
export {
  TransactionModel,
  PackageModel,
  PaymentSplitModel,
};

// Export route creation
export { createPaymentRoutes };

// Default export
export default {
  createRoutes,
  TransactionModel,
  PackageModel,
  PaymentSplitModel,
};



