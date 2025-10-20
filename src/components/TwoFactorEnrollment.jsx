/**
 * Two-Factor Authentication Enrollment Component
 * Displays QR code and backup codes for 2FA setup
 */

import { useState, useEffect } from 'react'
import { enroll2FA, verify2FASetup } from '../services/twoFactorService'
import { useAuth } from '../contexts/AuthContext'

const TwoFactorEnrollment = ({ onComplete, onCancel, isRequired = false }) => {
  const { user } = useAuth()
  const [step, setStep] = useState('loading') // loading, qr-code, verify, backup-codes, complete
  const [qrCode, setQrCode] = useState(null)
  const [secret, setSecret] = useState(null)
  const [backupCodes, setBackupCodes] = useState([])
  const [verificationCode, setVerificationCode] = useState('')
  const [error, setError] = useState(null)
  const [isVerifying, setIsVerifying] = useState(false)

  useEffect(() => {
    if (user) {
      initializeEnrollment()
    }
  }, [user])

  const initializeEnrollment = async () => {
    try {
      setStep('loading')
      const { secret: newSecret, qrCode: newQrCode, backupCodes: newBackupCodes } = await enroll2FA(
        user.id,
        user.email
      )
      
      setSecret(newSecret)
      setQrCode(newQrCode)
      setBackupCodes(newBackupCodes)
      setStep('qr-code')
    } catch (err) {
      console.error('Error initializing 2FA enrollment:', err)
      setError('Failed to initialize 2FA setup. Please try again.')
      setStep('qr-code')
    }
  }

  const handleVerifyCode = async (e) => {
    e.preventDefault()
    setError(null)
    setIsVerifying(true)

    try {
      const isValid = await verify2FASetup(user.id, user.email, verificationCode)
      
      if (isValid) {
        setStep('backup-codes')
      } else {
        setError('Invalid verification code. Please try again.')
        setVerificationCode('')
      }
    } catch (err) {
      console.error('Error verifying 2FA code:', err)
      setError('Failed to verify code. Please try again.')
    } finally {
      setIsVerifying(false)
    }
  }

  const handleComplete = () => {
    setStep('complete')
    if (onComplete) {
      onComplete()
    }
  }

  const downloadBackupCodes = () => {
    const text = `TutorInsightEngine - Two-Factor Authentication Backup Codes
Generated: ${new Date().toLocaleString()}

IMPORTANT: Store these codes in a safe place. Each code can only be used once.

${backupCodes.map((code, idx) => `${idx + 1}. ${code}`).join('\n')}

If you lose access to your authenticator app, you can use these codes to sign in.
`
    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `backup-codes-${new Date().toISOString().split('T')[0]}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  const copyBackupCodes = () => {
    const text = backupCodes.join('\n')
    navigator.clipboard.writeText(text)
      .then(() => alert('Backup codes copied to clipboard!'))
      .catch(() => alert('Failed to copy codes. Please download them instead.'))
  }

  if (step === 'loading') {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Initializing 2FA setup...</p>
        </div>
      </div>
    )
  }

  if (step === 'qr-code') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Set Up Two-Factor Authentication</h2>
        
        {isRequired && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800 text-sm">
              <strong>Required:</strong> Two-factor authentication is required for your account to ensure the security of sensitive student information.
            </p>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Step 1: Scan QR Code</h3>
          <p className="text-gray-600 mb-4">
            Scan this QR code with your authenticator app (Google Authenticator, Authy, Microsoft Authenticator, etc.)
          </p>
          
          {qrCode ? (
            <div className="flex flex-col items-center mb-4">
              <img src={qrCode} alt="2FA QR Code" className="border-4 border-gray-200 rounded-lg" />
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
              <p className="text-gray-500">Loading QR code...</p>
            </div>
          )}

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600 mb-2">Or enter this code manually:</p>
            <code className="block text-center font-mono text-lg bg-white p-3 rounded border border-gray-300 select-all">
              {secret || '••••••••••••••••'}
            </code>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Step 2: Verify Setup</h3>
          <p className="text-gray-600 mb-4">
            Enter the 6-digit code from your authenticator app to verify the setup:
          </p>

          <form onSubmit={handleVerifyCode}>
            <div className="mb-4">
              <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000"
                className="w-full px-4 py-3 text-center text-2xl font-mono border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                maxLength={6}
                pattern="\d{6}"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={verificationCode.length !== 6 || isVerifying}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {isVerifying ? 'Verifying...' : 'Verify & Continue'}
              </button>
              
              {!isRequired && onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-6 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    )
  }

  if (step === 'backup-codes') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4">Save Your Backup Codes</h2>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p className="text-yellow-800 text-sm">
            <strong>Important:</strong> Store these backup codes in a safe place. Each code can only be used once if you lose access to your authenticator app.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            {backupCodes.map((code, idx) => (
              <div key={idx} className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                <span className="text-gray-500 text-sm mr-2">{idx + 1}.</span>
                <code className="font-mono text-lg">{code}</code>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={downloadBackupCodes}
              className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
            >
              📥 Download Codes
            </button>
            <button
              onClick={copyBackupCodes}
              className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              📋 Copy Codes
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-start mb-4">
            <input
              type="checkbox"
              id="saved-codes"
              onChange={(e) => {
                if (e.target.checked) {
                  document.getElementById('complete-btn').disabled = false
                } else {
                  document.getElementById('complete-btn').disabled = true
                }
              }}
              className="mt-1 mr-3"
            />
            <label htmlFor="saved-codes" className="text-sm text-gray-700 cursor-pointer">
              I have saved these backup codes in a secure location. I understand that I will not be able to see them again.
            </label>
          </div>

          <button
            id="complete-btn"
            onClick={handleComplete}
            disabled
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Complete Setup
          </button>
        </div>
      </div>
    )
  }

  if (step === 'complete') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Two-Factor Authentication Enabled!</h2>
          <p className="text-gray-600 mb-6">
            Your account is now protected with two-factor authentication. You'll need your authenticator app to sign in.
          </p>
          {onComplete && (
            <button
              onClick={onComplete}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Continue to Dashboard
            </button>
          )}
        </div>
      </div>
    )
  }

  return null
}

export default TwoFactorEnrollment

