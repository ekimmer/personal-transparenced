import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { checkSupabaseConnection } from '../supabase/client'

const ConnectionStatus = () => {
  const { connectionError, clearConnectionError } = useAuth()
  const [isVisible, setIsVisible] = useState(false)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    if (connectionError) {
      setIsVisible(true)
    }
  }, [connectionError])

  const handleRetry = async () => {
    setRetryCount(prev => prev + 1)
    const status = await checkSupabaseConnection()
    
    if (status.connected) {
      clearConnectionError()
      setIsVisible(false)
      setRetryCount(0)
    } else {
      // Show retry failed message briefly
      setTimeout(() => {
        // Keep the error visible
      }, 2000)
    }
  }

  const handleDismiss = () => {
    setIsVisible(false)
    clearConnectionError()
  }

  if (!isVisible || !connectionError) {
    return null
  }

  return (
    <div className="fixed top-4 right-4 z-50 max-w-md">
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 shadow-lg">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3 flex-1">
            <h3 className="text-sm font-medium text-red-800">
              Database Connection Issue
            </h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{connectionError}</p>
              <div className="mt-3">
                <div className="text-xs text-red-600">
                  <p><strong>Quick Fix:</strong></p>
                  <p>1. Open your terminal</p>
                  <p>2. Run: <code className="bg-red-100 px-1 rounded">npx supabase start</code></p>
                  <p>3. Wait for the database to start</p>
                  <p>4. Refresh this page</p>
                </div>
              </div>
            </div>
            <div className="mt-4 flex space-x-3">
              <button
                onClick={handleRetry}
                className="bg-red-100 text-red-800 px-3 py-1 rounded text-sm font-medium hover:bg-red-200 transition-colors"
              >
                {retryCount > 0 ? `Retry (${retryCount})` : 'Retry Connection'}
              </button>
              <button
                onClick={handleDismiss}
                className="bg-gray-100 text-gray-800 px-3 py-1 rounded text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ConnectionStatus
