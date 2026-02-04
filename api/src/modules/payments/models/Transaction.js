import mongoose, { Schema } from 'mongoose';

/**
 * Transaction Schema
 * 
 * Tracks all payment transactions including:
 * - Parent to Admin payments (Section B)
 * - Admin to Tutor payroll (Section A)
 * - Package purchases
 * - Refunds
 */
const TransactionSchema = new Schema(
  {
    // Transaction identification
    stripePaymentIntentId: { type: String, unique: true, sparse: true },
    stripeChargeId: { type: String },
    transactionType: {
      type: String,
      enum: ['parent_to_admin', 'admin_to_tutor', 'package_purchase', 'refund', 'subscription'],
      required: true,
    },
    
    // Parties involved
    payerId: { 
      type: Schema.Types.ObjectId, 
      ref: 'User', 
      required: true 
    },
    recipientId: { 
      type: Schema.Types.ObjectId, 
      ref: 'User',
      required: function() {
        return this.transactionType === 'admin_to_tutor' || this.transactionType === 'parent_to_admin';
      }
    },
    
    // Amounts
    amount: { 
      type: Number, 
      required: true 
    }, // Amount in cents
    amountAfterFees: { 
      type: Number 
    }, // Amount after Stripe fees
    stripeFee: { 
      type: Number 
    }, // Stripe fee in cents (2.9% + $0.30)
    
    // Split payment details (for parent_to_admin transactions)
    splitPayment: {
      tutorAmount: { type: Number }, // Amount to tutor in cents
      adminAmount: { type: Number }, // Amount to admin in cents
      tutorStripeAccountId: { type: String }, // Stripe Connect account ID for tutor
      adminStripeAccountId: { type: String }, // Stripe Connect account ID for admin
    },
    
    // Package purchase details
    packageId: { 
      type: Schema.Types.ObjectId, 
      ref: 'Package' 
    },
    creditsAdded: { 
      type: Number 
    }, // Number of session credits added
    
    // Session details (if applicable)
    sessionId: { 
      type: String 
    }, // Reference to session being paid for
    
    // Status
    status: {
      type: String,
      enum: ['pending', 'processing', 'succeeded', 'failed', 'refunded', 'partially_refunded'],
      default: 'pending',
    },
    
    // Metadata
    description: { type: String },
    metadata: { type: Schema.Types.Mixed },
    
    // Refund information
    refunds: [{
      refundId: { type: String }, // Stripe refund ID
      amount: { type: Number }, // Refund amount in cents
      reason: { type: String },
      createdAt: { type: Date, default: Date.now },
    }],
    
    // Timestamps
    paidAt: { type: Date },
    failedAt: { type: Date },
  },
  {
    timestamps: true,
  }
);

// Indexes for efficient queries
TransactionSchema.index({ payerId: 1, createdAt: -1 });
TransactionSchema.index({ recipientId: 1, createdAt: -1 });
TransactionSchema.index({ stripePaymentIntentId: 1 });
TransactionSchema.index({ status: 1 });

const TransactionModel = mongoose.model('Transaction', TransactionSchema);

export default TransactionModel;



