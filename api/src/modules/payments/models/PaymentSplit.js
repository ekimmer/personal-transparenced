import mongoose, { Schema } from 'mongoose';

/**
 * PaymentSplit Schema
 * 
 * Tracks split payments for parent_to_admin transactions
 * where funds are automatically split between tutor and admin
 */
const PaymentSplitSchema = new Schema(
  {
    transactionId: {
      type: Schema.Types.ObjectId,
      ref: 'Transaction',
      required: true,
    },
    
    // Original payment details
    originalAmount: {
      type: Number,
      required: true,
    }, // Total amount in cents
    
    stripeFee: {
      type: Number,
      required: true,
    }, // Stripe fee in cents
    
    // Split amounts
    tutorAmount: {
      type: Number,
      required: true,
    }, // Amount to tutor in cents
    
    adminAmount: {
      type: Number,
      required: true,
    }, // Amount to admin in cents
    
    // Stripe transfer IDs
    tutorTransferId: { type: String }, // Stripe transfer ID to tutor
    adminTransferId: { type: String }, // Stripe transfer ID to admin
    
    // Stripe Connect account IDs
    tutorStripeAccountId: { type: String },
    adminStripeAccountId: { type: String },
    
    // Status
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed', 'partially_failed'],
      default: 'pending',
    },
    
    // Error tracking
    errors: [{
      recipient: { type: String }, // 'tutor' or 'admin'
      error: { type: String },
      timestamp: { type: Date, default: Date.now },
    }],
    
    // Timestamps
    completedAt: { type: Date },
  },
  {
    timestamps: true,
  }
);

// Indexes
PaymentSplitSchema.index({ transactionId: 1 });
PaymentSplitSchema.index({ status: 1 });

const PaymentSplitModel = mongoose.model('PaymentSplit', PaymentSplitSchema);

export default PaymentSplitModel;



