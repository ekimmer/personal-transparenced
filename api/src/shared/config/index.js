import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ silent: true });

/**
 * Centralized configuration for the modular API
 * All configuration values are sourced from environment variables
 */
const config = {
  // Application settings
  app: {
    name: process.env.APP_NAME || 'Modular API',
    domain: process.env.APP_DOMAIN || 'localhost',
    clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT, 10) || 9090,
  },

  // Authentication settings
  auth: {
    secret: process.env.AUTH_SECRET,
    tokenExpiry: {
      access: parseInt(process.env.ACCESS_TOKEN_EXPIRY, 10) || 86400, // 1 day in seconds
      accessRememberMe: parseInt(process.env.ACCESS_TOKEN_EXPIRY_REMEMBER, 10) || 604800, // 7 days
      refresh: parseInt(process.env.REFRESH_TOKEN_EXPIRY, 10) || 2592000, // 30 days
      refreshRememberMe: parseInt(process.env.REFRESH_TOKEN_EXPIRY_REMEMBER, 10) || 5184000, // 60 days
    },
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      domain: process.env.COOKIE_DOMAIN || undefined,
    },
  },

  // Google OAuth settings
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID || process.env.WEB_GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || process.env.WEB_GOOGLE_CLIENT_SECRET,
    redirectUri: process.env.GOOGLE_REDIRECT_URI || 'postmessage',
  },

  // Database settings
  database: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost/modular_api_db',
    options: {
      // Mongoose connection options
    },
  },

  // Email settings
  email: {
    provider: process.env.EMAIL_PROVIDER || 'sendgrid',
    from: process.env.EMAIL_FROM || process.env.SENDGRID_FROM || 'noreply@example.com',
    replyTo: process.env.EMAIL_REPLY_TO || 'support@example.com',
    // SendGrid specific
    sendgrid: {
      apiKey: process.env.SENDGRID_API_KEY,
      templates: {
        welcome: process.env.SENDGRID_WELCOME_TEMPLATE_ID || process.env.SENDGRID_THANK_YOU_ID,
        passwordReset: process.env.SENDGRID_PASSWORD_RESET_TEMPLATE_ID || process.env.SENDGRID_RESET_TEMPLATE_ID,
        emailVerification: process.env.SENDGRID_EMAIL_VERIFICATION_TEMPLATE_ID || process.env.SENDGRID_VERIFY_EMAIL_ID,
        ssoCode: process.env.SENDGRID_SSO_TEMPLATE_ID || process.env.SENDGRID_SSO_ID,
        waitlistJoin: process.env.SENDGRID_WAITLIST_TEMPLATE_ID || process.env.SENDGRID_JOIN_WAITLIST_TEMPLATE_ID,
      },
    },
  },

  // CORS settings
  cors: {
    origins: process.env.CORS_ORIGINS 
      ? process.env.CORS_ORIGINS.split(',').map(o => o.trim())
      : [process.env.CLIENT_URL || 'http://localhost:5173'],
    credentials: true,
  },

  // Rate limiting settings
  rateLimit: {
    auth: {
      windowMs: parseInt(process.env.AUTH_RATE_LIMIT_WINDOW, 10) || 60000, // 1 minute
      max: parseInt(process.env.AUTH_RATE_LIMIT_MAX, 10) || 5,
      message: 'Too many authentication attempts, please try again later.',
    },
  },

  // User settings
  user: {
    subscriptionPlans: (process.env.SUBSCRIPTION_PLANS || 'free,pro,enterprise').split(',').map(p => p.trim()),
    defaultPlan: process.env.DEFAULT_SUBSCRIPTION_PLAN || 'free',
    emailCooldown: parseInt(process.env.EMAIL_COOLDOWN_MS, 10) || 180000, // 3 minutes
  },

  // Stripe settings
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY,
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
  },
};

/**
 * Validate required configuration
 * @throws {Error} If required config is missing
 */
export function validateConfig() {
  const required = [
    { key: 'auth.secret', value: config.auth.secret, env: 'AUTH_SECRET' },
  ];

  const missing = required.filter(r => !r.value);
  
  if (missing.length > 0) {
    const missingEnvs = missing.map(m => m.env).join(', ');
    throw new Error(`Missing required environment variables: ${missingEnvs}`);
  }

  return true;
}

/**
 * Get configuration value by path
 * @param {string} path - Dot-notation path (e.g., 'auth.secret')
 * @param {*} defaultValue - Default value if not found
 * @returns {*} Configuration value
 */
export function get(path, defaultValue = undefined) {
  return path.split('.').reduce((obj, key) => obj?.[key], config) ?? defaultValue;
}

export default config;

