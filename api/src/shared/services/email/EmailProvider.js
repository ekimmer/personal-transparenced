/**
 * Abstract Email Provider Interface
 * 
 * All email providers must implement this interface.
 * This allows for easy swapping of email services (SendGrid, Mailgun, SES, etc.)
 * 
 * @abstract
 */
export class EmailProvider {
  /**
   * Initialize the email provider
   * @param {Object} config - Provider-specific configuration
   */
  constructor(config = {}) {
    if (new.target === EmailProvider) {
      throw new Error('EmailProvider is abstract and cannot be instantiated directly');
    }
    this.config = config;
  }

  /**
   * Send an email
   * 
   * @abstract
   * @param {Object} options - Email options
   * @param {string} options.to - Recipient email address
   * @param {string} options.from - Sender email address
   * @param {string} options.subject - Email subject
   * @param {string} options.text - Plain text content
   * @param {string} options.html - HTML content
   * @param {Object} options.replyTo - Reply-to address
   * @returns {Promise<Object>} Send result
   */
  async send(options) {
    throw new Error('send() must be implemented by subclass');
  }

  /**
   * Send an email using a template
   * 
   * @abstract
   * @param {Object} options - Template email options
   * @param {string} options.to - Recipient email address
   * @param {string} options.from - Sender email address
   * @param {string} options.templateId - Template identifier
   * @param {Object} options.templateData - Dynamic template data
   * @param {Object} options.replyTo - Reply-to address
   * @returns {Promise<Object>} Send result
   */
  async sendTemplate(options) {
    throw new Error('sendTemplate() must be implemented by subclass');
  }

  /**
   * Validate email address format
   * 
   * @param {string} email - Email to validate
   * @returns {boolean} Whether email is valid
   */
  validateEmail(email) {
    const emailRegex = /^((?!.*\.\.)[A-Za-z0-9!#$%&'*+-/=?^_`{|}~]+(\.[A-Za-z0-9!#$%&'*+-/=?^_`{|}~]+)*|"([^"]*)")@[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?(\.[A-Za-z0-9]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;
    return emailRegex.test(email);
  }
}

export default EmailProvider;

