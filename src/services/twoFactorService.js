/**
 * Two-Factor Authentication Service
 * Handles TOTP generation, verification, backup codes, and encryption
 */

import * as OTPAuth from 'otpauth'
import QRCode from 'qrcode'
import CryptoJS from 'crypto-js'
import { supabase } from '../supabase/client'

// Use environment variable for encryption key in production
const ENCRYPTION_KEY = import.meta.env.VITE_2FA_ENCRYPTION_KEY || 'default-dev-key-change-in-production'
const APP_NAME = 'TutorInsightEngine'
const ISSUER = 'TransparencED'

/**
 * Encrypt sensitive data before storing in database
 */
function encrypt(text) {
  return CryptoJS.AES.encrypt(text, ENCRYPTION_KEY).toString()
}

/**
 * Decrypt sensitive data from database
 */
function decrypt(ciphertext) {
  const bytes = CryptoJS.AES.decrypt(ciphertext, ENCRYPTION_KEY)
  return bytes.toString(CryptoJS.enc.Utf8)
}

/**
 * Hash data (one-way, for backup codes)
 */
function hash(text) {
  return CryptoJS.SHA256(text).toString()
}

/**
 * Generate a random base32 secret for TOTP
 */
export function generateTOTPSecret() {
  const secret = new OTPAuth.Secret({ size: 20 })
  return secret.base32
}

/**
 * Generate backup recovery codes
 * @param {number} count - Number of codes to generate
 * @returns {string[]} Array of backup codes
 */
export function generateBackupCodes(count = 8) {
  const codes = []
  for (let i = 0; i < count; i++) {
    // Generate 8-character alphanumeric codes
    const code = Math.random().toString(36).substring(2, 10).toUpperCase()
    codes.push(code)
  }
  return codes
}

/**
 * Create a TOTP instance from a secret
 */
export function createTOTP(secret, userEmail) {
  return new OTPAuth.TOTP({
    issuer: ISSUER,
    label: userEmail,
    algorithm: 'SHA1',
    digits: 6,
    period: 30,
    secret: OTPAuth.Secret.fromBase32(secret)
  })
}

/**
 * Generate QR code data URL for TOTP setup
 * @param {string} secret - Base32 encoded secret
 * @param {string} userEmail - User's email address
 * @returns {Promise<string>} QR code data URL
 */
export async function generateQRCode(secret, userEmail) {
  const totp = createTOTP(secret, userEmail)
  const otpauthUrl = totp.toString()
  
  try {
    const qrCodeDataUrl = await QRCode.toDataURL(otpauthUrl, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      width: 300,
      margin: 1
    })
    return qrCodeDataUrl
  } catch (error) {
    console.error('Error generating QR code:', error)
    throw new Error('Failed to generate QR code')
  }
}

/**
 * Verify a TOTP token
 * @param {string} token - 6-digit code from authenticator app
 * @param {string} secret - Base32 encoded secret
 * @param {string} userEmail - User's email address
 * @returns {boolean} True if token is valid
 */
export function verifyTOTPToken(token, secret, userEmail) {
  try {
    const totp = createTOTP(secret, userEmail)
    
    // Validate with window of ±1 period (90 seconds total) to account for clock drift
    const delta = totp.validate({
      token,
      window: 1
    })
    
    return delta !== null
  } catch (error) {
    console.error('Error verifying TOTP token:', error)
    return false
  }
}

/**
 * Enroll user in 2FA
 * @param {string} userId - User ID
 * @param {string} userEmail - User email
 * @returns {Promise<{secret: string, qrCode: string, backupCodes: string[]}>}
 */
export async function enroll2FA(userId, userEmail) {
  try {
    // Generate secret and backup codes
    const secret = generateTOTPSecret()
    const backupCodes = generateBackupCodes(8)
    
    // Generate QR code
    const qrCode = await generateQRCode(secret, userEmail)
    
    // Encrypt secret before storing
    const encryptedSecret = encrypt(secret)
    
    // Hash backup codes before storing
    const hashedBackupCodes = backupCodes.map(code => hash(code))
    
    // Store in database
    const { error: insertError } = await supabase
      .from('two_factor_auth')
      .upsert({
        user_id: userId,
        totp_secret: encryptedSecret,
        backup_codes: hashedBackupCodes,
        updated_at: new Date().toISOString()
      })
    
    if (insertError) {
      throw insertError
    }
    
    // Log the enrollment
    await log2FAAction(userId, 'enrollment_started', true)
    
    // Return plain secret and codes to show user (only time they'll see them)
    return {
      secret,
      qrCode,
      backupCodes
    }
  } catch (error) {
    console.error('Error enrolling in 2FA:', error)
    throw new Error('Failed to enroll in 2FA')
  }
}

/**
 * Verify 2FA setup by checking a token
 * @param {string} userId - User ID
 * @param {string} userEmail - User email
 * @param {string} token - 6-digit TOTP code
 * @returns {Promise<boolean>}
 */
export async function verify2FASetup(userId, userEmail, token) {
  try {
    // Get encrypted secret from database
    const { data, error } = await supabase
      .from('two_factor_auth')
      .select('totp_secret')
      .eq('user_id', userId)
      .single()
    
    if (error || !data) {
      throw new Error('2FA not enrolled')
    }
    
    // Decrypt secret
    const secret = decrypt(data.totp_secret)
    
    // Verify token
    const isValid = verifyTOTPToken(token, secret, userEmail)
    
    if (isValid) {
      // Mark 2FA as verified in user_preferences table
      const { error: updateError } = await supabase
        .from('user_preferences')
        .update({
          two_factor_enabled: true,
          two_factor_verified: true,
          require_2fa_setup: false,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', userId)
      
      if (updateError) {
        throw updateError
      }
      
      // Update two_factor_auth table
      await supabase
        .from('two_factor_auth')
        .update({
          last_used_at: new Date().toISOString()
        })
        .eq('user_id', userId)
      
      // Log successful verification
      await log2FAAction(userId, 'enabled', true)
    } else {
      // Log failed verification
      await log2FAAction(userId, 'verification_failed', false)
    }
    
    return isValid
  } catch (error) {
    console.error('Error verifying 2FA setup:', error)
    return false
  }
}

/**
 * Verify 2FA token during login
 * @param {string} userId - User ID
 * @param {string} userEmail - User email
 * @param {string} token - 6-digit TOTP code or backup code
 * @returns {Promise<{success: boolean, isBackupCode: boolean}>}
 */
export async function verify2FALogin(userId, userEmail, token) {
  try {
    // Get 2FA data from database
    const { data, error } = await supabase
      .from('two_factor_auth')
      .select('totp_secret, backup_codes, failed_attempts, locked_until')
      .eq('user_id', userId)
      .single()
    
    if (error || !data) {
      throw new Error('2FA not enrolled')
    }
    
    // Check if account is locked
    if (data.locked_until && new Date(data.locked_until) > new Date()) {
      await log2FAAction(userId, 'login_blocked_locked', false)
      throw new Error('Account temporarily locked due to too many failed attempts. Please try again later.')
    }
    
    // Decrypt secret
    const secret = decrypt(data.totp_secret)
    
    // First try TOTP verification
    const isTOTPValid = verifyTOTPToken(token, secret, userEmail)
    
    if (isTOTPValid) {
      // Reset failed attempts
      await supabase
        .from('two_factor_auth')
        .update({
          failed_attempts: 0,
          locked_until: null,
          last_used_at: new Date().toISOString()
        })
        .eq('user_id', userId)
      
      await log2FAAction(userId, 'login_verified', true)
      
      return { success: true, isBackupCode: false }
    }
    
    // If TOTP fails, try backup codes
    const hashedToken = hash(token)
    const backupCodes = data.backup_codes || []
    const isBackupCodeValid = backupCodes.includes(hashedToken)
    
    if (isBackupCodeValid) {
      // Remove used backup code
      const updatedCodes = backupCodes.filter(code => code !== hashedToken)
      
      await supabase
        .from('two_factor_auth')
        .update({
          backup_codes: updatedCodes,
          failed_attempts: 0,
          locked_until: null,
          last_used_at: new Date().toISOString()
        })
        .eq('user_id', userId)
      
      await log2FAAction(userId, 'backup_code_used', true)
      
      return { success: true, isBackupCode: true }
    }
    
    // Both failed - increment failed attempts
    const failedAttempts = (data.failed_attempts || 0) + 1
    const lockDuration = failedAttempts >= 5 ? 15 * 60 * 1000 : null // Lock for 15 minutes after 5 failed attempts
    
    await supabase
      .from('two_factor_auth')
      .update({
        failed_attempts: failedAttempts,
        locked_until: lockDuration ? new Date(Date.now() + lockDuration).toISOString() : null
      })
      .eq('user_id', userId)
    
    await log2FAAction(userId, 'login_failed', false)
    
    return { success: false, isBackupCode: false }
  } catch (error) {
    console.error('Error verifying 2FA login:', error)
    throw error
  }
}

/**
 * Disable 2FA for a user
 * @param {string} userId - User ID
 * @param {string} userEmail - User email
 * @param {string} token - 6-digit TOTP code to confirm
 * @returns {Promise<boolean>}
 */
export async function disable2FA(userId, userEmail, token) {
  try {
    // Verify current token before disabling
    const { success } = await verify2FALogin(userId, userEmail, token)
    
    if (!success) {
      return false
    }
    
    // Delete 2FA data
    const { error: deleteError } = await supabase
      .from('two_factor_auth')
      .delete()
      .eq('user_id', userId)
    
    if (deleteError) {
      throw deleteError
    }
    
    // Update user_preferences
    const { error: updateError } = await supabase
      .from('user_preferences')
      .update({
        two_factor_enabled: false,
        two_factor_verified: false,
        updated_at: new Date().toISOString()
      })
      .eq('user_id', userId)
    
    if (updateError) {
      throw updateError
    }
    
    await log2FAAction(userId, 'disabled', true)
    
    return true
  } catch (error) {
    console.error('Error disabling 2FA:', error)
    throw error
  }
}

/**
 * Generate new backup codes (invalidates old ones)
 * @param {string} userId - User ID
 * @param {string} userEmail - User email
 * @param {string} token - 6-digit TOTP code to confirm
 * @returns {Promise<string[]>} New backup codes
 */
export async function regenerateBackupCodes(userId, userEmail, token) {
  try {
    // Verify current token before regenerating
    const { success } = await verify2FALogin(userId, userEmail, token)
    
    if (!success) {
      throw new Error('Invalid verification code')
    }
    
    // Generate new backup codes
    const newBackupCodes = generateBackupCodes(8)
    const hashedBackupCodes = newBackupCodes.map(code => hash(code))
    
    // Update database
    const { error } = await supabase
      .from('two_factor_auth')
      .update({
        backup_codes: hashedBackupCodes,
        updated_at: new Date().toISOString()
      })
      .eq('user_id', userId)
    
    if (error) {
      throw error
    }
    
    await log2FAAction(userId, 'backup_codes_regenerated', true)
    
    return newBackupCodes
  } catch (error) {
    console.error('Error regenerating backup codes:', error)
    throw error
  }
}

/**
 * Check if user has 2FA enabled
 * @param {string} userId - User ID
 * @returns {Promise<{enabled: boolean, verified: boolean, requireSetup: boolean}>}
 */
export async function check2FAStatus(userId) {
  try {
    const { data, error } = await supabase
      .from('user_preferences')
      .select('two_factor_enabled, two_factor_verified, require_2fa_setup')
      .eq('user_id', userId)
      .single()
    
    if (error || !data) {
      return { enabled: false, verified: false, requireSetup: true }
    }
    
    return {
      enabled: data.two_factor_enabled || false,
      verified: data.two_factor_verified || false,
      requireSetup: data.require_2fa_setup !== false // Default to true if null
    }
  } catch (error) {
    console.error('Error checking 2FA status:', error)
    return { enabled: false, verified: false, requireSetup: true }
  }
}

/**
 * Log 2FA actions for security audit
 */
async function log2FAAction(userId, action, success) {
  try {
    await supabase
      .from('two_factor_logs')
      .insert({
        user_id: userId,
        action,
        success,
        ip_address: null, // Could be populated from request if available
        user_agent: navigator.userAgent,
        created_at: new Date().toISOString()
      })
  } catch (error) {
    console.error('Error logging 2FA action:', error)
    // Don't throw - logging failures shouldn't break the flow
  }
}

/**
 * Get 2FA audit logs for a user (admin or self)
 * @param {string} userId - User ID
 * @param {number} limit - Number of logs to retrieve
 * @returns {Promise<Array>}
 */
export async function get2FALogs(userId, limit = 50) {
  try {
    const { data, error } = await supabase
      .from('two_factor_logs')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)
    
    if (error) {
      throw error
    }
    
    return data || []
  } catch (error) {
    console.error('Error fetching 2FA logs:', error)
    return []
  }
}

