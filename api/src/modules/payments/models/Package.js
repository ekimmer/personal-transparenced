import mongoose, { Schema } from 'mongoose';

/**
 * Package Schema
 * 
 * Defines session packages that parents can purchase
 * (e.g., 5-pack, 10-pack with discounts)
 */
const PackageSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: { type: String },
    
    // Package details
    numberOfSessions: {
      type: Number,
      required: true,
      min: 1,
    },
    
    // Pricing
    price: {
      type: Number,
      required: true,
      min: 0,
    }, // Price in cents
    
    // Discount (percentage off regular price)
    discountPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    
    // Regular price per session (for discount calculation)
    regularPricePerSession: {
      type: Number,
      required: true,
    }, // In cents
    
    // Status
    isActive: {
      type: Boolean,
      default: true,
    },
    
    // Display order
    displayOrder: {
      type: Number,
      default: 0,
    },
    
    // Metadata
    metadata: { type: Schema.Types.Mixed },
  },
  {
    timestamps: true,
  }
);

// Virtual for calculated price
PackageSchema.virtual('calculatedPrice').get(function() {
  const regularTotal = this.regularPricePerSession * this.numberOfSessions;
  const discount = (regularTotal * this.discountPercent) / 100;
  return Math.round(regularTotal - discount);
});

// Ensure virtuals are included in JSON
PackageSchema.set('toJSON', { virtuals: true });

const PackageModel = mongoose.model('Package', PackageSchema);

export default PackageModel;



