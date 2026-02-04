import {
  getOrCreateCustomer,
  createPaymentIntent,
  calculateStripeFee,
} from '../services/stripeService.js';
import { PackageModel, TransactionModel } from '../models/index.js';
import { UserModel } from '../../users/models/index.js';

/**
 * Package Controller
 * 
 * Handles package purchases (5-pack, 10-pack, etc.)
 * 
 * @param {Object} deps - Dependencies
 * @returns {Object} Controller functions
 */
export function createPackageController({ PackageModel, TransactionModel, UserModel }) {
  /**
   * Get available packages
   * GET /payments/packages
   */
  async function getPackages(req, res) {
    try {
      const packages = await PackageModel.find({ isActive: true })
        .sort({ displayOrder: 1, numberOfSessions: 1 });

      res.json({ packages });
    } catch (error) {
      console.error('Error fetching packages:', error);
      res.status(500).json({ 
        error: 'Failed to fetch packages',
        message: error.message 
      });
    }
  }

  /**
   * Purchase package
   * POST /payments/packages/purchase
   */
  async function purchasePackage(req, res) {
    try {
      const { packageId } = req.body;
      const userId = req.user._id;

      // Get package
      const packageDoc = await PackageModel.findById(packageId);
      if (!packageDoc || !packageDoc.isActive) {
        return res.status(404).json({ error: 'Package not found or inactive' });
      }

      // Calculate price (use virtual if available, otherwise use price field)
      const price = packageDoc.calculatedPrice || packageDoc.price;

      // Get or create Stripe customer
      const customer = await getOrCreateCustomer(req.user, req.user.email);
      
      if (!req.user.stripeCustomerId) {
        await UserModel.findByIdAndUpdate(userId, {
          stripeCustomerId: customer.id,
        });
      }

      // Calculate total with fees (fee passed to customer)
      const stripeFee = calculateStripeFee(price);
      const totalAmount = price + stripeFee;

      // Create payment intent
      const paymentIntent = await createPaymentIntent({
        amount: totalAmount,
        customerId: customer.id,
        description: `Package purchase: ${packageDoc.name} (${packageDoc.numberOfSessions} sessions)`,
        metadata: {
          packageId: packageId.toString(),
          userId: userId.toString(),
          numberOfSessions: packageDoc.numberOfSessions.toString(),
        },
      });

      // Create transaction record
      const transaction = await TransactionModel.create({
        stripePaymentIntentId: paymentIntent.id,
        transactionType: 'package_purchase',
        payerId: userId,
        packageId,
        amount: totalAmount,
        stripeFee,
        amountAfterFees: price,
        creditsAdded: packageDoc.numberOfSessions,
        description: `Package: ${packageDoc.name}`,
        status: 'pending',
      });

      res.json({
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id,
        transactionId: transaction._id,
        package: packageDoc,
        amount: totalAmount,
        creditsAdded: packageDoc.numberOfSessions,
      });
    } catch (error) {
      console.error('Error purchasing package:', error);
      res.status(500).json({ 
        error: 'Failed to purchase package',
        message: error.message 
      });
    }
  }

  /**
   * Create package (admin only)
   * POST /payments/packages
   */
  async function createPackage(req, res) {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Only admins can create packages' });
      }

      const packageData = req.body;
      const packageDoc = await PackageModel.create(packageData);

      res.status(201).json({ package: packageDoc });
    } catch (error) {
      console.error('Error creating package:', error);
      res.status(500).json({ 
        error: 'Failed to create package',
        message: error.message 
      });
    }
  }

  /**
   * Update package (admin only)
   * PUT /payments/packages/:id
   */
  async function updatePackage(req, res) {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Only admins can update packages' });
      }

      const { id } = req.params;
      const packageDoc = await PackageModel.findByIdAndUpdate(
        id,
        req.body,
        { new: true, runValidators: true }
      );

      if (!packageDoc) {
        return res.status(404).json({ error: 'Package not found' });
      }

      res.json({ package: packageDoc });
    } catch (error) {
      console.error('Error updating package:', error);
      res.status(500).json({ 
        error: 'Failed to update package',
        message: error.message 
      });
    }
  }

  return {
    getPackages,
    purchasePackage,
    createPackage,
    updatePackage,
  };
}



