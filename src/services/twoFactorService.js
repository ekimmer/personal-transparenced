/**
 * Two-Factor Authentication Service
 * Handles all 2FA operations including enrollment, verification, and management
 */

import { supabase } from '../supabase/client'

// ============================================================================
// TOTP UTILITIES
// ============================================================================

/**
 * Generate a random TOTP secret
 */
const generateTOTPSecret = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
  let secret = ''
  for (let i = 0; i < 32; i++) {
    secret += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return secret
}

/**
 * Generate backup codes
 */
const generateBackupCodes = () => {
  const codes = []
  for (let i = 0; i < 8; i++) {
    let code = ''
    for (let j = 0; j < 8; j++) {
      code += Math.random().toString(36).substring(2, 3).toUpperCase()
    }
    codes.push(code)
  }
  return codes
}

/**
 * Hash a backup code for storage
 */
const hashBackupCode = (code) => {
  // Simple hash for demo - in production, use proper hashing like bcrypt
  return btoa(code).replace(/[+/=]/g, '')
}

/**
 * Verify a backup code
 */
const verifyBackupCode = (providedCode, hashedCode) => {
  return hashBackupCode(providedCode) === hashedCode
}

/**
 * Generate QR code URL for TOTP
 */
const generateQRCodeURL = (secret, email) => {
  const issuer = 'TutorInsightEngine'
  const account = email
  const url = `otpauth://totp/${encodeURIComponent(issuer)}:${encodeURIComponent(account)}?secret=${secret}&issuer=${encodeURIComponent(issuer)}`
  
  // Use a QR code service (you can replace this with your preferred service)
  return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`
}

/**
 * Verify TOTP code (simplified - in production use a proper TOTP library)
 */
const verifyTOTPCode = (secret, code) => {
  // This is a simplified verification - in production, use a proper TOTP library
  // For now, we'll just check if the code is 6 digits
  return /^\d{6}$/.test(code)
}

// ============================================================================
// 2FA ENROLLMENT
// ============================================================================

/**
 * Initialize 2FA enrollment for a user
 */
export const enroll2FA = async (userId, userEmail) => {
  try {
    // Check if user already has 2FA enabled
    const { data: existing2FA, error: checkError } = await supabase
      .from('two_factor_auth')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (existing2FA && !checkError) {
      throw new Error('Two-factor authentication is already enabled for this user')
    }

    // Generate new secret and backup codes
    const secret = generateTOTPSecret()
    const backupCodes = generateBackupCodes()
    const hashedBackupCodes = backupCodes.map(code => hashBackupCode(code))
    
    // Generate QR code URL
    const qrCodeURL = generateQRCodeURL(secret, userEmail)

    // Store the 2FA data in the database
    const { data, error } = await supabase
      .from('two_factor_auth')
      .insert({
        user_id: userId,
        totp_secret: secret, // In production, encrypt this
        backup_codes: hashedBackupCodes
      })
      .select()
      .single()

    if (error) throw error

    // Log the enrollment action
    await log2FAAction(userId, 'enrollment_started', true)

    return {
      secret,
      qrCode: qrCodeURL,
      backupCodes,
      success: true
    }
  } catch (error) {
    console.error('Error enrolling 2FA:', error)
    await log2FAAction(userId, 'enrollment_started', false, { error: error.message })
    throw new Error(error.message || 'Failed to initialize 2FA setup')
  }
}

/**
 * Verify 2FA setup with a TOTP code
 */
export const verify2FASetup = async (userId, userEmail, verificationCode) => {
  try {
    // Get the user's 2FA data
    const { data: twoFactorData, error: fetchError } = await supabase
      .from('two_factor_auth')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (fetchError || !twoFactorData) {
      throw new Error('2FA setup not found. Please start the enrollment process again.')
    }

    // Verify the TOTP code
    const isValidCode = verifyTOTPCode(twoFactorData.totp_secret, verificationCode)
    
    if (!isValidCode) {
      await log2FAAction(userId, 'setup_verification', false)
      return false
    }

    // Update user preferences to mark 2FA as enabled and verified
    const { error: updateError } = await supabase
      .from('user_preferences')
      .update({
        two_factor_enabled: true,
        two_factor_verified: true,
        require_2fa_setup: false
      })
      .eq('user_id', userId)

    if (updateError) {
      console.error('Error updating user preferences:', updateError)
      throw new Error('Failed to enable 2FA')
    }

    // Log successful verification
    await log2FAAction(userId, 'setup_verification', true)

    return true
  } catch (error) {
    console.error('Error verifying 2FA setup:', error)
    await log2FAAction(userId, 'setup_verification', false, { error: error.message })
    throw new Error(error.message || 'Failed to verify 2FA setup')
  }
}

// ============================================================================
// 2FA LOGIN VERIFICATION
// ============================================================================

/**
 * Verify 2FA code during login
 */
export const verify2FALogin = async (userId, userEmail, verificationCode) => {
  try {
    // Get the user's 2FA data
    const { data: twoFactorData, error: fetchError } = await supabase
      .from('two_factor_auth')
      .select('*')
      .eq('user_id', userId)
      .single()

    if (fetchError || !twoFactorData) {
      throw new Error('2FA not enabled for this user')
    }

    // Check if account is locked
    if (twoFactorData.locked_until && new Date(twoFactorData.locked_until) > new Date()) {
      throw new Error('Account is temporarily locked due to too many failed attempts')
    }

    // Check if it's a backup code (8 characters, alphanumeric)
    if (/^[A-Z0-9]{8}$/.test(verificationCode)) {
      return await verifyBackupCodeLogin(userId, verificationCode, twoFactorData)
    }

    // Verify TOTP code
    const isValidCode = verifyTOTPCode(twoFactorData.totp_secret, verificationCode)
    
    if (!isValidCode) {
      await handleFailedAttempt(userId, twoFactorData)
      await log2FAAction(userId, 'login_verification', false)
      return { success: false, isBackupCode: false }
    }

    // Successful verification
    await supabase
      .from('two_factor_auth')
      .update({
        last_used_at: new Date().toISOString(),
        failed_attempts: 0
      })
      .eq('user_id', userId)

    await log2FAAction(userId, 'login_verification', true)

    return { success: true, isBackupCode: false }
  } catch (error) {
    console.error('Error verifying 2FA login:', error)
    await log2FAAction(userId, 'login_verification', false, { error: error.message })
    throw error
  }
}

/**
 * Verify backup code during login
 */
const verifyBackupCodeLogin = async (userId, backupCode, twoFactorData) => {
  try {
    // Check if backup code exists and hasn't been used
    const hashedCode = hashBackupCode(backupCode)
    const backupCodes = twoFactorData.backup_codes || []
    
    const codeIndex = backupCodes.findIndex(hashed => hashed === hashedCode)
    
    if (codeIndex === -1) {
      await handleFailedAttempt(userId, twoFactorData)
      await log2FAAction(userId, 'backup_code_verification', false)
      return { success: false, isBackupCode: true }
    }

    // Remove the used backup code
    const updatedBackupCodes = backupCodes.filter((_, index) => index !== codeIndex)
    
    await supabase
      .from('two_factor_auth')
      .update({
        backup_codes: updatedBackupCodes,
        last_used_at: new Date().toISOString(),
        failed_attempts: 0
      })
      .eq('user_id', userId)

    await log2FAAction(userId, 'backup_code_verification', true)

    return { success: true, isBackupCode: true }
  } catch (error) {
    console.error('Error verifying backup code:', error)
    throw error
  }
}

/**
 * Handle failed 2FA attempts
 */
const handleFailedAttempt = async (userId, twoFactorData) => {
  const failedAttempts = (twoFactorData.failed_attempts || 0) + 1
  const maxAttempts = 5
  const lockDuration = 15 * 60 * 1000 // 15 minutes

  let updates = {
    failed_attempts: failedAttempts
  }

  // Lock account if too many failed attempts
  if (failedAttempts >= maxAttempts) {
    updates.locked_until = new Date(Date.now() + lockDuration).toISOString()
  }

  await supabase
    .from('two_factor_auth')
    .update(updates)
    .eq('user_id', userId)
}

// ============================================================================
// 2FA MANAGEMENT
// ============================================================================

/**
 * Check 2FA status for a user
 */
export const check2FAStatus = async (userId) => {
  try {
    // Get user preferences
    const { data: preferences, error: prefError } = await supabase
      .from('user_preferences')
      .select('two_factor_enabled, two_factor_verified, require_2fa_setup')
      .eq('user_id', userId)
      .single()

    if (prefError && prefError.code !== 'PGRST116') {
      throw prefError
    }

    // Get 2FA data
    const { data: twoFactorData, error: twoFactorError } = await supabase
      .from('two_factor_auth')
      .select('*')
      .eq('user_id', userId)
      .single()

    const hasTwoFactorData = !twoFactorError && twoFactorData

    return {
      enabled: preferences?.two_factor_enabled || false,
      verified: preferences?.two_factor_verified || false,
      requireSetup: preferences?.require_2fa_setup || false,
      hasSecret: hasTwoFactorData,
      backupCodesRemaining: hasTwoFactorData ? (twoFactorData.backup_codes?.length || 0) : 0
    }
  } catch (error) {
    console.error('Error checking 2FA status:', error)
    return {
      enabled: false,
      verified: false,
      requireSetup: false,
      hasSecret: false,
      backupCodesRemaining: 0
    }
  }
}

/**
 * Disable 2FA for a user
 */
export const disable2FA = async (userId, verificationCode) => {
  try {
    // Verify the code before disabling
    const verificationResult = await verify2FALogin(userId, '', verificationCode)
    
    if (!verificationResult.success) {
      throw new Error('Invalid verification code')
    }

    // Remove 2FA data
    await supabase
      .from('two_factor_auth')
      .delete()
      .eq('user_id', userId)

    // Update user preferences
    await supabase
      .from('user_preferences')
      .update({
        two_factor_enabled: false,
        two_factor_verified: false,
        require_2fa_setup: false
      })
      .eq('user_id', userId)

    await log2FAAction(userId, 'disabled', true)

    return { success: true }
  } catch (error) {
    console.error('Error disabling 2FA:', error)
    await log2FAAction(userId, 'disabled', false, { error: error.message })
    throw new Error(error.message || 'Failed to disable 2FA')
  }
}

/**
 * Regenerate backup codes
 */
export const regenerateBackupCodes = async (userId, verificationCode) => {
  try {
    // Verify the code before regenerating
    const verificationResult = await verify2FALogin(userId, '', verificationCode)
    
    if (!verificationResult.success) {
      throw new Error('Invalid verification code')
    }

    // Generate new backup codes
    const newBackupCodes = generateBackupCodes()
    const hashedBackupCodes = newBackupCodes.map(code => hashBackupCode(code))

    // Update the backup codes
    await supabase
      .from('two_factor_auth')
      .update({
        backup_codes: hashedBackupCodes
      })
      .eq('user_id', userId)

    await log2FAAction(userId, 'backup_codes_regenerated', true)

    return {
      success: true,
      backupCodes: newBackupCodes
    }
  } catch (error) {
    console.error('Error regenerating backup codes:', error)
    await log2FAAction(userId, 'backup_codes_regenerated', false, { error: error.message })
    throw new Error(error.message || 'Failed to regenerate backup codes')
  }
}

/**
 * Get 2FA audit logs for a user
 */
export const get2FALogs = async (userId, limit = 50) => {
  try {
    const { data, error } = await supabase
      .from('two_factor_logs')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error

    return data || []
  } catch (error) {
    console.error('Error fetching 2FA logs:', error)
    return []
  }
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Log 2FA actions for audit trail
 */
const log2FAAction = async (userId, action, success, metadata = null) => {
  try {
    await supabase
      .from('two_factor_logs')
      .insert({
        user_id: userId,
        action,
        success,
        ip_address: await getClientIP(),
        user_agent: navigator.userAgent,
        metadata
      })
  } catch (error) {
    console.error('Error logging 2FA action:', error)
    // Don't throw error for logging failures
  }
}

/**
 * Get client IP address (simplified)
 */
const getClientIP = async () => {
  // In a real application, you'd get this from headers or a service
  return '127.0.0.1'
}

// Export all functions
export default {
  enroll2FA,
  verify2FASetup,
  verify2FALogin,
  check2FAStatus,
  disable2FA,
  regenerateBackupCodes,
  get2FALogs
}