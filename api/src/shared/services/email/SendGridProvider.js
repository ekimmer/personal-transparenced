import sgMail from '@sendgrid/mail';
import { EmailProvider } from './EmailProvider.js';
import config from '../../config/index.js';

/**
 * SendGrid Email Provider
 * 
 * Implements EmailProvider interface for SendGrid email service
 * 
 * @extends EmailProvider
 * 
 * @example
 * const emailProvider = new SendGridProvider({
 *   apiKey: process.env.SENDGRID_API_KEY,
 *   from: 'noreply@example.com',
 *   replyTo: 'support@example.com'
 * });
 * 
 * await emailProvider.sendTemplate({
 *   to: 'user@example.com',
 *   templateId: 'd-xxxxx',
 *   templateData: { name: 'John' }
 * });
 */
export class SendGridProvider extends EmailProvider {
  /**
   * Create a SendGrid provider instance
   * 
   * @param {Object} providerConfig - SendGrid configuration
   * @param {string} providerConfig.apiKey - SendGrid API key
   * @param {string} providerConfig.from - Default sender email
   * @param {Object} providerConfig.replyTo - Default reply-to
   * @param {Object} providerConfig.templates - Template ID mapping
   */
  constructor(providerConfig = {}) {
    super(providerConfig);
    
    // Merge with global config
    this.apiKey = providerConfig.apiKey || config.email.sendgrid.apiKey;
    this.defaultFrom = providerConfig.from || config.email.from;
    this.defaultReplyTo = providerConfig.replyTo || {
      email: config.email.replyTo,
      name: config.app.name,
    };
    this.templates = providerConfig.templates || config.email.sendgrid.templates;

    if (!this.apiKey) {
      console.warn('⚠️ SendGrid API key not configured. Email sending will fail.');
    } else {
      sgMail.setApiKey(this.apiKey);
    }
  }

  /**
   * Send a plain email
   * 
   * @param {Object} options - Email options
   * @param {string} options.to - Recipient email
   * @param {string} options.from - Sender email (optional, uses default)
   * @param {string} options.subject - Email subject
   * @param {string} options.text - Plain text content
   * @param {string} options.html - HTML content
   * @param {Object} options.replyTo - Reply-to address
   * @returns {Promise<Object>} SendGrid response
   */
  async send(options) {
    const { to, from, subject, text, html, replyTo } = options;

    if (!this.validateEmail(to)) {
      throw new Error(`Invalid recipient email: ${to}`);
    }

    const msg = {
      to,
      from: from || this.defaultFrom,
      subject,
      ...(text && { text }),
      ...(html && { html }),
      reply_to: replyTo || this.defaultReplyTo,
    };

    try {
      const response = await sgMail.send(msg);
      return { success: true, response };
    } catch (error) {
      console.error('SendGrid send error:', error?.message || error);
      return { success: false, error: error?.message || 'Email send failed' };
    }
  }

  /**
   * Send an email using a SendGrid dynamic template
   * 
   * @param {Object} options - Template email options
   * @param {string} options.to - Recipient email
   * @param {string} options.from - Sender email (optional)
   * @param {string} options.templateId - SendGrid template ID
   * @param {string} options.templateName - Template name from config (alternative to templateId)
   * @param {Object} options.templateData - Dynamic template data
   * @param {Object} options.replyTo - Reply-to address
   * @returns {Promise<Object>} SendGrid response
   */
  async sendTemplate(options) {
    const { to, from, templateId, templateName, templateData, replyTo } = options;

    if (!this.validateEmail(to)) {
      throw new Error(`Invalid recipient email: ${to}`);
    }

    // Resolve template ID from name if provided
    const resolvedTemplateId = templateId || (templateName && this.templates[templateName]);
    
    if (!resolvedTemplateId) {
      throw new Error(`Template ID not found for: ${templateName || 'unknown'}`);
    }

    const msg = {
      to,
      from: from || this.defaultFrom,
      reply_to: replyTo || this.defaultReplyTo,
      templateId: resolvedTemplateId,
      dynamic_template_data: templateData || {},
    };

    try {
      const response = await sgMail.send(msg);
      return { success: true, response };
    } catch (error) {
      console.error('SendGrid template send error:', error?.message || error);
      return { success: false, error: error?.message || 'Email send failed' };
    }
  }

  /**
   * Send password reset email
   * 
   * @param {Object} options - Options
   * @param {string} options.to - Recipient email
   * @param {string} options.userName - User's name for personalization
   * @param {string} options.resetLink - Password reset link
   * @returns {Promise<Object>} Send result
   */
  async sendPasswordReset({ to, userName, resetLink }) {
    return this.sendTemplate({
      to,
      templateName: 'passwordReset',
      templateData: {
        twilio_message: userName || 'there',
        twilio_code: resetLink,
      },
    });
  }

  /**
   * Send email verification email
   * 
   * @param {Object} options - Options
   * @param {string} options.to - Recipient email
   * @param {string} options.userName - User's name
   * @param {string} options.verifyLink - Verification link
   * @returns {Promise<Object>} Send result
   */
  async sendEmailVerification({ to, userName, verifyLink }) {
    return this.sendTemplate({
      to,
      templateName: 'emailVerification',
      templateData: {
        twilio_message: userName || 'there',
        twilio_code: verifyLink,
      },
    });
  }

  /**
   * Send SSO code email
   * 
   * @param {Object} options - Options
   * @param {string} options.to - Recipient email
   * @param {string} options.userName - User's name
   * @param {string} options.code - SSO code
   * @returns {Promise<Object>} Send result
   */
  async sendSSOCode({ to, userName, code }) {
    return this.sendTemplate({
      to,
      templateName: 'ssoCode',
      templateData: {
        twilio_message: userName || 'there',
        twilio_code: code,
      },
    });
  }

  /**
   * Send welcome email
   * 
   * @param {Object} options - Options
   * @param {string} options.to - Recipient email
   * @param {string} options.userName - User's name
   * @returns {Promise<Object>} Send result
   */
  async sendWelcome({ to, userName }) {
    return this.sendTemplate({
      to,
      templateName: 'welcome',
      templateData: {
        twilio_message: userName || 'there',
      },
    });
  }
}

export default SendGridProvider;

