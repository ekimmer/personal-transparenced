/**
 * Two-Factor Authentication Settings Component
 * Used in settings pages for all roles to manage 2FA
 */

import { useState, useEffect } from 'react'
import { useUser } from '../contexts/UserContext'
import { 
  check2FAStatus, 
  disable2FA, 
  regenerateBackupCodes,
  get2FALogs 
} from '../services/twoFactorService'
import TwoFactorEnrollment from './TwoFactorEnrollment'

const TwoFactorSettings = () => {
  const { user } = useUser()
  const [status, setStatus] = useState({ enabled: false, verified: false, requireSetup: false })
  const [isLoading, setIsLoading] = useState(true)
  const [showEnrollment, setShowEnrollment] = useState(false)
  const [showDisable, setShowDisable] = useState(false)
  const [showBackupCodes, setShowBackupCodes] = useState(false)
  const [showLogs, setShowLogs] = useState(false)
  const [disableCode, setDisableCode] = useState('')
  const [regenerateCode, setRegenerateCode] = useState('')
  const [newBackupCodes, setNewBackupCodes] = useState([])
  const [logs, setLogs] = useState([])
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  useEffect(() => {
    if (user) {
      loadStatus()
    }
  }, [user])

  const loadStatus = async () => {
    try {
      setIsLoading(true)
      const twoFactorStatus = await check2FAStatus(user.id)
      setStatus(twoFactorStatus)
    } catch (err) {
      console.error('Error loading 2FA status:', err)
      setError('Failed to load 2FA status')
    } finally {
      setIsLoading(false)
    }
  }

  const handleEnableComplete = () => {
    setShowEnrollment(false)
    setSuccess('Two-factor authentication has been enabled successfully!')
    loadStatus()
  }

  const handleDisable2FA = async () => {
    setError(null)
    try {
      const success = await disable2FA(user.id, user.email, disableCode)
      if (success) {
        setSuccess('Two-factor authentication has been disabled')
        setShowDisable(false)
        setDisableCode('')
        loadStatus()
      } else {
        setError('Invalid verification code')
      }
    } catch (err) {
      console.error('Error disabling 2FA:', err)
      setError(err.message || 'Failed to disable 2FA')
    }
  }

  const handleRegenerateBackupCodes = async () => {
    setError(null)
    try {
      const codes = await regenerateBackupCodes(user.id, user.email, regenerateCode)
      setNewBackupCodes(codes)
      setShowBackupCodes(true)
      setRegenerateCode('')
      setSuccess('Backup codes regenerated successfully! Make sure to save them.')
    } catch (err) {
      console.error('Error regenerating backup codes:', err)
      setError(err.message || 'Failed to regenerate backup codes')
    }
  }

  const handleViewLogs = async () => {
    setError(null)
    try {
      const auditLogs = await get2FALogs(user.id, 20)
      setLogs(auditLogs)
      setShowLogs(true)
    } catch (err) {
      console.error('Error loading logs:', err)
      setError('Failed to load audit logs')
    }
  }

  const downloadBackupCodes = () => {
    const text = `TutorInsightEngine - Two-Factor Authentication Backup Codes
Generated: ${new Date().toLocaleString()}

IMPORTANT: Store these codes in a safe place. Each code can only be used once.

${newBackupCodes.map((code, idx) => `${idx + 1}. ${code}`).join('\n')}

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (showEnrollment) {
    return (
      <div className="py-6">
        <TwoFactorEnrollment
          onComplete={handleEnableComplete}
          onCancel={() => setShowEnrollment(false)}
          isRequired={false}
        />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Two-Factor Authentication (2FA)</h3>
        <p className="text-sm text-gray-600">
          Add an extra layer of security to your account by requiring a code from your authenticator app in addition to your password.
        </p>
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="text-green-700 text-sm">{success}</p>
          <button
            onClick={() => setSuccess(null)}
            className="text-green-600 text-xs mt-2 underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-700 text-sm">{error}</p>
          <button
            onClick={() => setError(null)}
            className="text-red-600 text-xs mt-2 underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Current Status */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-semibold text-gray-900">Status</h4>
            <p className="text-sm text-gray-600 mt-1">
              {status.enabled && status.verified ? (
                <span className="inline-flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                  Enabled and active
                </span>
              ) : (
                <span className="inline-flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                  Not enabled
                </span>
              )}
            </p>
          </div>
          
          {!status.enabled ? (
            <button
              onClick={() => setShowEnrollment(true)}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Enable 2FA
            </button>
          ) : (
            <button
              onClick={() => setShowDisable(true)}
              className="px-6 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Disable 2FA
            </button>
          )}
        </div>

        {status.enabled && (
          <div className="border-t border-gray-200 pt-4 mt-4 space-y-3">
            <p className="text-sm text-gray-600">
              🔒 Your account is protected with two-factor authentication. You'll need your authenticator app to sign in.
            </p>
          </div>
        )}
      </div>

      {/* Backup Codes Management */}
      {status.enabled && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h4 className="font-semibold text-gray-900 mb-2">Backup Recovery Codes</h4>
          <p className="text-sm text-gray-600 mb-4">
            If you lose access to your authenticator app, you can use backup codes to sign in. Each code can only be used once.
          </p>
          
          {!showBackupCodes ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Enter verification code to regenerate backup codes:
              </label>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={regenerateCode}
                  onChange={(e) => setRegenerateCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  maxLength={6}
                />
                <button
                  onClick={handleRegenerateBackupCodes}
                  disabled={regenerateCode.length !== 6}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Regenerate
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                <p className="text-yellow-800 text-sm font-medium">
                  ⚠️ Save these codes now! You won't be able to see them again.
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mb-4">
                {newBackupCodes.map((code, idx) => (
                  <div key={idx} className="bg-gray-50 p-3 rounded border border-gray-200">
                    <span className="text-gray-500 text-sm mr-2">{idx + 1}.</span>
                    <code className="font-mono">{code}</code>
                  </div>
                ))}
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={downloadBackupCodes}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  📥 Download Codes
                </button>
                <button
                  onClick={() => {
                    setShowBackupCodes(false)
                    setNewBackupCodes([])
                  }}
                  className="flex-1 border border-gray-300 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Audit Logs */}
      {status.enabled && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h4 className="font-semibold text-gray-900 mb-2">Security Activity</h4>
          <p className="text-sm text-gray-600 mb-4">
            View recent 2FA authentication activity for your account.
          </p>
          
          {!showLogs ? (
            <button
              onClick={handleViewLogs}
              className="px-6 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              View Activity Log
            </button>
          ) : (
            <div>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {logs.length === 0 ? (
                  <p className="text-sm text-gray-500 italic">No activity logged yet</p>
                ) : (
                  logs.map((log, idx) => (
                    <div key={idx} className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded border border-gray-200">
                      <div className="flex-1">
                        <span className="text-sm font-medium text-gray-900">{log.action.replace(/_/g, ' ')}</span>
                        <span className={`ml-2 text-xs px-2 py-1 rounded ${log.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                          {log.success ? 'Success' : 'Failed'}
                        </span>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(log.created_at).toLocaleString()}
                      </span>
                    </div>
                  ))
                )}
              </div>
              <button
                onClick={() => setShowLogs(false)}
                className="mt-4 text-sm text-blue-600 hover:text-blue-700"
              >
                Hide Activity Log
              </button>
            </div>
          )}
        </div>
      )}

      {/* Disable 2FA Modal */}
      {showDisable && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-bold mb-4">Disable Two-Factor Authentication</h3>
            <p className="text-sm text-gray-600 mb-4">
              Are you sure you want to disable 2FA? Your account will be less secure without it.
            </p>
            
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Enter verification code to confirm:
            </label>
            <input
              type="text"
              value={disableCode}
              onChange={(e) => setDisableCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              className="w-full px-4 py-3 text-center text-xl font-mono border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
              maxLength={6}
              autoFocus
            />
            
            <div className="flex gap-3">
              <button
                onClick={handleDisable2FA}
                disabled={disableCode.length !== 6}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg font-medium hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Disable 2FA
              </button>
              <button
                onClick={() => {
                  setShowDisable(false)
                  setDisableCode('')
                }}
                className="flex-1 border border-gray-300 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TwoFactorSettings


