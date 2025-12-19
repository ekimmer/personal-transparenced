import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import config from '../../../shared/config/index.js';

/**
 * User Schema
 * 
 * Defines the user model with authentication and profile fields
 */
const UserSchema = new Schema(
  {
    // Authentication fields
    email: {
      type: String,
      unique: true,
      lowercase: true,
      required: [true, 'Email is required'],
      validate: {
        validator: function (v) {
          return /^((?!.*\.\.)[A-Za-z0-9!#$%&'*+-/=?^_`{|}~]+(\.[A-Za-z0-9!#$%&'*+-/=?^_`{|}~]+)*|"([^"]*)")@[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?(\.[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/.test(v);
        },
        message: (props) => `${props.value} is not a valid email address`,
      },
    },
    password: {
      type: String,
      required: function () {
        return !this.googleId && this.subscription?.plan !== 'waitlist';
      },
      select: false,
    },
    username: {
      type: String,
      unique: true,
      sparse: true,
    },

    // Account security and management
    isEmailVerified: { type: Boolean, default: false },
    twoFactorEnabled: { type: Boolean, default: false },

    // Profile information
    firstName: { type: String },
    lastName: { type: String },
    role: {
      type: String,
      enum: ['user', 'investor', 'student', 'admin', 'other'],
      default: 'user',
    },
    company: { type: String, default: '' },
    country: {
      type: Object,
      default: {
        code: 'US',
        label: 'United States',
        phone: '1',
      },
    },
    timeZone: { type: String, default: '-4' },
    bio: { type: String },
    profilePicture: { type: String, default: '' },

    // Google OAuth fields
    googleId: { type: String, unique: true, sparse: true },
    googleRefreshToken: { type: String, select: false },
    googleAccessToken: { type: String, select: false },
    googleAccessTokenExpiry: { type: Date, select: false },

    // Refresh token for email/password auth
    refreshToken: { type: String, select: false },

    // Subscription/Plan information
    subscription: {
      plan: {
        type: String,
        default: function() {
          return config.user?.defaultPlan || 'free';
        },
      },
      status: {
        type: String,
        enum: ['active', 'inactive', 'cancelled', 'past_due'],
        default: 'inactive',
      },
    },

    // External service references
    stripeCustomerId: { type: String, select: false, unique: true, sparse: true },
    stripeConnectAccountId: { type: String, select: false }, // For Stripe Connect (tutors/admins)
    sessionCredits: { type: Number, default: 0 }, // Session credits from package purchases
    referredBy: { type: String, select: false },

    // Password and email tracking
    passwordChangedAt: { type: Date },
    emailVerifiedAt: { type: Date, default: null },
    lastVerificationEmailSentAt: { type: Date, default: null },
    lastResetPasswordEmailSentAt: { type: Date, default: null },

    // SSO authentication fields
    ssoCode: { type: String, select: false },
    ssoCodeExpiry: { type: Date, select: false },
    ssoCodeRequestedAt: { type: Date, select: false },

    // Account state flags
    passwordlessSignIn: { type: Boolean, default: false },
    isNewAccount: { type: Boolean, default: true },
    isWaitlistUser: { type: Boolean, default: false },
  },
  {
    toObject: { virtuals: true },
    toJSON: { virtuals: true },
    timestamps: true,
  }
);

// Hash password before saving
UserSchema.pre('save', async function (next) {
  const user = this;
  if (!user.isModified('password') || !user.password) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(user.password, salt);
    next();
  } catch (err) {
    next(new Error(`Error hashing password: ${err.message}`));
  }
});

// Generate unique username if not provided
UserSchema.pre('save', async function (next) {
  if (this.username) return next();

  const baseUsernameRaw = this.email.split('@')[0];
  const baseUsername = baseUsernameRaw.replace(/[^a-zA-Z0-9_-]/g, '');

  let generatedUsername = baseUsername;
  let counter = 0;
  let usernameExists = true;

  while (usernameExists) {
    const existingUser = await this.constructor.findOne({ username: generatedUsername });
    if (!existingUser) {
      usernameExists = false;
    } else {
      counter++;
      generatedUsername = `${baseUsername}${counter}`;
    }
  }

  this.username = generatedUsername;
  next();
});

// Compare password method
UserSchema.methods.comparePassword = async function (candidatePassword) {
  try {
    if (!this.password) {
      throw new Error('Password field is not set. Include password in query.');
    }
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (err) {
    throw new Error(`Error comparing passwords: ${err.message}`);
  }
};

// Create model
const UserModel = mongoose.model('User', UserSchema);

export default UserModel;

