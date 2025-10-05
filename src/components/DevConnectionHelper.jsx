import { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { checkSupabaseConnection } from '../supabase/client'

const DevConnectionHelper = () => {
  const { connectionError, user, role, loading } = useAuth()
  const [connectionStatus, setConnectionStatus] = useState(null)
  const [lastCheck, setLastCheck] = useState(null)

  useEffect(() => {
    const checkConnection = async () => {
      const status = await checkSupabaseConnection()
      setConnectionStatus(status)
      setLastCheck(new Date().toLocaleTimeString())
      
      // Enhanced logging for development
      console.group('🔍 Supabase Connection Status')
      console.log('✅ Connected:', status.connected)
      console.log('📊 Error:', status.error || 'None')
      console.log('👤 User:', user ? `${user.email} (${role})` : 'Not logged in')
      console.log('⏰ Last Check:', lastCheck || 'Never')
      console.log('🌐 Environment:', window.location.hostname)
      console.groupEnd()
    }

    // Check immediately
    checkConnection()

    // Check every 30 seconds in development
    const interval = setInterval(checkConnection, 30000)

    return () => clearInterval(interval)
  }, [user, role, lastCheck])

  // Only show in development
  if (window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
    return null
  }

  return (
    <div className="fixed bottom-4 left-4 z-40 bg-gray-900 text-white p-3 rounded-lg text-xs font-mono max-w-sm">
      <div className="flex items-center space-x-2 mb-2">
        <div className={`w-2 h-2 rounded-full ${connectionStatus?.connected ? 'bg-green-400' : 'bg-red-400'}`}></div>
        <span>Supabase</span>
        <span className="text-gray-400">•</span>
        <span>{connectionStatus?.connected ? 'Connected' : 'Disconnected'}</span>
      </div>
      
      {connectionError && (
        <div className="text-red-300 text-xs mb-2">
          <div>⚠️ {connectionError}</div>
        </div>
      )}
      
      <div className="text-gray-400 space-y-1">
        <div>User: {user ? `${user.email?.substring(0, 20)}...` : 'None'}</div>
        <div>Role: {role}</div>
        <div>Loading: {loading ? 'Yes' : 'No'}</div>
        {lastCheck && <div>Last Check: {lastCheck}</div>}
      </div>
      
      {!connectionStatus?.connected && (
        <div className="mt-2 text-yellow-300 text-xs">
          <div>💡 Run: npx supabase start</div>
        </div>
      )}
    </div>
  )
}

export default DevConnectionHelper
