/**
 * Two-Factor Authentication Enrollment Component
 * Displays QR code and backup codes for 2FA setup
 */

import { useState, useEffect } from 'react'
import { enroll2FA, verify2FASetup } from '../services/twoFactorService'
import { useUser } from '../contexts/UserContext'

const TwoFactorEnrollment = ({ onComplete, onCancel, isRequired = false }) => {
  const { user } = useUser()
  const [step, setStep] = useState('loading') // loading, qr-code, verify, backup-codes, complete
  const [qrCode, setQrCode] = useState(null)
  const [secret, setSecret] = useState(null)
  const [backupCodes, setBackupCodes] = useState([])
  const [verificationCode, setVerificationCode] = useState('')
  const [error, setError] = useState(null)
  const [isVerifying, setIsVerifying] = useState(false)
  const [hasInitialized, setHasInitialized] = useState(false)

  useEffect(() => {
    // Prevent double initialization (React Strict Mode)
    if (user && !hasInitialized) {
      setHasInitialized(true)
      initializeEnrollment()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]) // Only run when user ID changes

  const initializeEnrollment = async () => {
    try {
      setStep('loading')
      setError(null)
      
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
      setError(err.message || 'Failed to initialize 2FA setup. Please try again.')
      setStep('error')
      setHasInitialized(false) // Allow retry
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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--theme-primary)' }}></div>
          <p style={{ color: 'var(--theme-text-dark)' }}>Initializing 2FA setup...</p>
        </div>
      </div>
    )
  }

  if (step === 'error') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="rounded-lg p-6" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
          <h2 className="text-xl font-bold mb-4" style={{ color: 'var(--theme-primary)' }}>Setup Error</h2>
          <p className="mb-4" style={{ color: 'var(--theme-text-dark)' }}>{error}</p>
          <div className="flex gap-4">
            <button
              onClick={() => {
                setHasInitialized(false)
                initializeEnrollment()
              }}
              className="px-4 py-2 text-white rounded-lg hover:opacity-90"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              Try Again
            </button>
            {!isRequired && onCancel && (
              <button
                onClick={onCancel}
                className="px-4 py-2 rounded-lg transition hover:opacity-90"
                style={{ backgroundColor: 'var(--theme-section-background)', color: 'var(--theme-text-dark)' }}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  if (step === 'qr-code') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--theme-text-dark)' }}>Set Up Two-Factor Authentication</h2>
        
        {isRequired && (
          <div className="rounded-lg p-4 mb-6" style={{ backgroundColor: 'rgba(255, 193, 7, 0.1)', border: '1px solid rgba(255, 193, 7, 0.2)' }}>
            <p className="text-sm" style={{ color: 'var(--theme-primary)' }}>
              <strong>Required:</strong> Two-factor authentication is required for your account to ensure the security of sensitive student information.
            </p>
          </div>
        )}

        <div className="rounded-lg shadow-md p-6 mb-6" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
          <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--theme-text-dark)' }}>Step 1: Scan QR Code</h3>
          <p className="mb-4" style={{ color: 'var(--theme-text-dark)', opacity: 0.8 }}>
            Scan this QR code with your authenticator app (Google Authenticator, Authy, Microsoft Authenticator, etc.)
          </p>
          
          {qrCode ? (
            <div className="flex flex-col items-center mb-4">
              <img src={qrCode} alt="2FA QR Code" className="border-4 rounded-lg" style={{ borderColor: 'var(--theme-border)' }} />
            </div>
          ) : (
            <div className="flex items-center justify-center h-64 rounded-lg" style={{ backgroundColor: 'var(--theme-section-background)' }}>
              <p style={{ color: 'var(--theme-text-dark)', opacity: 0.6 }}>Loading QR code...</p>
            </div>
          )}

          <div className="p-4 rounded-lg" style={{ backgroundColor: 'var(--theme-section-background)' }}>
            <p className="text-sm mb-2" style={{ color: 'var(--theme-text-dark)', opacity: 0.8 }}>Or enter this code manually:</p>
            <code className="block text-center font-mono text-lg p-3 rounded border select-all" style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)', color: 'var(--theme-text-dark)' }}>
              {secret || '••••••••••••••••'}
            </code>
          </div>
        </div>

        <div className="rounded-lg shadow-md p-6" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
          <h3 className="text-lg font-semibold mb-4" style={{ color: 'var(--theme-text-dark)' }}>Step 2: Verify Setup</h3>
          <p className="mb-4" style={{ color: 'var(--theme-text-dark)', opacity: 0.8 }}>
            Enter the 6-digit code from your authenticator app to verify the setup:
          </p>

          <form onSubmit={handleVerifyCode}>
            <div className="mb-4">
              <input
                type="text"
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000"
                className="w-full px-4 py-3 text-center text-2xl font-mono border rounded-lg focus:outline-none focus:ring-2"
                style={{ 
                  borderColor: 'var(--theme-border)', 
                  color: 'var(--theme-text-dark)',
                  backgroundColor: 'var(--theme-surface)',
                  focusRingColor: 'var(--theme-primary)'
                }}
                maxLength={6}
                pattern="\d{6}"
                required
              />
            </div>

            {error && (
              <div className="rounded-lg p-3 mb-4" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                <p className="text-sm" style={{ color: 'var(--theme-primary)' }}>{error}</p>
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={verificationCode.length !== 6 || isVerifying}
                className="flex-1 py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-white"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                {isVerifying ? 'Verifying...' : 'Verify & Continue'}
              </button>
              
              {!isRequired && onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-6 py-3 border rounded-lg font-semibold hover:opacity-90 transition-colors"
                  style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-dark)', backgroundColor: 'var(--theme-surface)' }}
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
        <h2 className="text-2xl font-bold mb-4" style={{ color: 'var(--theme-text-dark)' }}>Save Your Backup Codes</h2>
        
        <div className="rounded-lg p-4 mb-6" style={{ backgroundColor: 'rgba(255, 193, 7, 0.1)', border: '1px solid rgba(255, 193, 7, 0.2)' }}>
          <p className="text-sm" style={{ color: 'var(--theme-primary)' }}>
            <strong>Important:</strong> Store these backup codes in a safe place. Each code can only be used once if you lose access to your authenticator app.
          </p>
        </div>

        <div className="rounded-lg shadow-md p-6 mb-6" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {backupCodes.map((code, idx) => (
              <div key={idx} className="p-3 rounded-lg border" style={{ backgroundColor: 'var(--theme-section-background)', borderColor: 'var(--theme-border)' }}>
                <span className="text-sm mr-2" style={{ color: 'var(--theme-text-dark)', opacity: 0.6 }}>{idx + 1}.</span>
                <code className="font-mono text-lg" style={{ color: 'var(--theme-text-dark)' }}>{code}</code>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={downloadBackupCodes}
              className="flex-1 py-3 rounded-lg font-semibold hover:opacity-90 transition-colors text-white"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              📥 Download Codes
            </button>
            <button
              onClick={copyBackupCodes}
              className="flex-1 py-3 rounded-lg font-semibold hover:opacity-90 transition-colors text-white"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              📋 Copy Codes
            </button>
          </div>
        </div>

        <div className="rounded-lg shadow-md p-6" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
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
            <label htmlFor="saved-codes" className="text-sm cursor-pointer" style={{ color: 'var(--theme-text-dark)' }}>
              I have saved these backup codes in a secure location. I understand that I will not be able to see them again.
            </label>
          </div>

          <button
            id="complete-btn"
            onClick={handleComplete}
            disabled
            className="w-full py-3 rounded-lg font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-white"
            style={{ backgroundColor: 'var(--theme-primary)' }}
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
        <div className="rounded-lg shadow-md p-8 text-center" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: 'var(--theme-section-background)' }}>
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: 'var(--theme-primary)' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--theme-text-dark)' }}>Two-Factor Authentication Enabled!</h2>
          <p className="mb-6" style={{ color: 'var(--theme-text-dark)', opacity: 0.8 }}>
            Your account is now protected with two-factor authentication. You'll need your authenticator app to sign in.
          </p>
          {onComplete && (
            <button
              onClick={onComplete}
              className="px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-colors text-white"
              style={{ backgroundColor: 'var(--theme-primary)' }}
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

