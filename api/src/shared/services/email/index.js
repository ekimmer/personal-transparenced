/**
 * Email Service Module
 * 
 * Provides email functionality with pluggable providers
 * 
 * @module shared/services/email
 */

import { EmailProvider } from './EmailProvider.js';
import { SendGridProvider } from './SendGridProvider.js';
import config from '../../config/index.js';

// Singleton instance
let emailProviderInstance = null;

/**
 * Get the configured email provider instance
 * Creates a singleton instance based on EMAIL_PROVIDER config
 * 
 * @returns {EmailProvider} Email provider instance
 * 
 * @example
 * const email = getEmailProvider();
 * await email.sendPasswordReset({
 *   to: 'user@example.com',
 *   userName: 'John',
 *   resetLink: 'https://...'
 * });
 */
export function getEmailProvider() {
  if (emailProviderInstance) {
    return emailProviderInstance;
  }

  const provider = config.email.provider || 'sendgrid';

  switch (provider.toLowerCase()) {
    case 'sendgrid':
      emailProviderInstance = new SendGridProvider();
      break;
    // Add more providers here as needed
    // case 'mailgun':
    //   emailProviderInstance = new MailgunProvider();
    //   break;
    // case 'ses':
    //   emailProviderInstance = new SESProvider();
    //   break;
    default:
      console.warn(`Unknown email provider: ${provider}, falling back to SendGrid`);
      emailProviderInstance = new SendGridProvider();
  }

  return emailProviderInstance;
}

/**
 * Set a custom email provider instance
 * Useful for testing or using custom providers
 * 
 * @param {EmailProvider} provider - Email provider instance
 * 
 * @example
 * setEmailProvider(new CustomEmailProvider());
 */
export function setEmailProvider(provider) {
  if (!(provider instanceof EmailProvider)) {
    throw new Error('Provider must be an instance of EmailProvider');
  }
  emailProviderInstance = provider;
}

/**
 * Clear the email provider instance
 * Useful for testing
 */
export function clearEmailProvider() {
  emailProviderInstance = null;
}

export { EmailProvider } from './EmailProvider.js';
export { SendGridProvider } from './SendGridProvider.js';

