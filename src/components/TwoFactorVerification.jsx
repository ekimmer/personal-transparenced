/**
 * Two-Factor Authentication Verification Component
 * Used during login to verify 2FA code
 */

import { useState } from 'react'
import { verify2FALogin } from '../services/twoFactorService'

const TwoFactorVerification = ({ userId, userEmail, onVerified, onCancel }) => {
  const [verificationCode, setVerificationCode] = useState('')
  const [error, setError] = useState(null)
  const [isVerifying, setIsVerifying] = useState(false)
  const [useBackupCode, setUseBackupCode] = useState(false)

  const handleVerifyCode = async (e) => {
    e.preventDefault()
    setError(null)
    setIsVerifying(true)

    try {
      const result = await verify2FALogin(userId, userEmail, verificationCode)
      
      if (result.success) {
        if (result.isBackupCode) {
          // Show warning about backup code usage
          alert('Backup code used successfully. Consider regenerating your backup codes.')
        }
        onVerified()
      } else {
        setError('Invalid verification code. Please try again.')
        setVerificationCode('')
      }
    } catch (err) {
      console.error('Error verifying 2FA code:', err)
      
      if (err.message.includes('locked')) {
        setError(err.message)
      } else {
        setError('Failed to verify code. Please try again.')
      }
    } finally {
      setIsVerifying(false)
    }
  }

  const handleInputChange = (e) => {
    const value = e.target.value.toUpperCase()
    
    if (useBackupCode) {
      // Backup codes are alphanumeric, 8 characters
      setVerificationCode(value.replace(/[^A-Z0-9]/g, '').slice(0, 8))
    } else {
      // TOTP codes are 6 digits
      setVerificationCode(value.replace(/\D/g, '').slice(0, 6))
    }
  }

  const toggleBackupCode = () => {
    setUseBackupCode(!useBackupCode)
    setVerificationCode('')
    setError(null)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Two-Factor Authentication
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {useBackupCode 
              ? 'Enter one of your backup codes'
              : 'Enter the code from your authenticator app'
            }
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <form onSubmit={handleVerifyCode} className="space-y-6">
            <div>
              <label htmlFor="verification-code" className="sr-only">
                Verification code
              </label>
              <input
                id="verification-code"
                type="text"
                value={verificationCode}
                onChange={handleInputChange}
                placeholder={useBackupCode ? 'ABCD1234' : '000000'}
                className="appearance-none relative block w-full px-4 py-4 text-center text-2xl font-mono border border-gray-300 placeholder-gray-400 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                maxLength={useBackupCode ? 8 : 6}
                autoComplete="off"
                autoFocus
                required
              />
              <p className="mt-2 text-xs text-gray-500 text-center">
                {useBackupCode 
                  ? '8-character alphanumeric code'
                  : '6-digit code from your authenticator app'
                }
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={
                  (useBackupCode ? verificationCode.length !== 8 : verificationCode.length !== 6) || 
                  isVerifying
                }
                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {isVerifying ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Verifying...
                  </span>
                ) : (
                  'Verify'
                )}
              </button>
            </div>

            <div className="flex items-center justify-between text-sm">
              <button
                type="button"
                onClick={toggleBackupCode}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                {useBackupCode ? '← Use authenticator code' : 'Use backup code instead'}
              </button>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="w-full text-center text-sm text-gray-600 hover:text-gray-800"
              >
                Cancel and return to login
              </button>
            </div>
          </form>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">
            🔒 Security Tips
          </h3>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• Codes expire after 30 seconds</li>
            <li>• Each backup code can only be used once</li>
            <li>• Contact support if you've lost access to your authenticator</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default TwoFactorVerification


