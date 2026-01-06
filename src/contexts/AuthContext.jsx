import { createContext, useContext, useEffect, useState } from 'react'
import apiClient from '../services/apiClient'
import { 
  getCurrentFakeUser,
  getFakeUser,
  isFakeUserModeEnabled,
  setFakeUserMode,
  setCurrentFakeUserRole
} from '../services/fakeUserService'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [role, setRole] = useState("unsigned")
  const [connectionError, setConnectionError] = useState(null)

  // Expose setFakeUser for FakeUserSwitcher
  const setFakeUser = (fakeUser) => {
    if (fakeUser) {
      setUser(fakeUser)
      setRole(fakeUser.role || 'unsigned')
      setConnectionError(null)
    } else {
      setUser(null)
      setRole('unsigned')
    }
  }

  // Fetch user session on initial load
  useEffect(() => {
    const getSession = async () => {
      // In development, automatically load fake user based on saved role
      const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      if (isLocal || import.meta.env.DEV) {
        // First, check for role saved by RoleSwitcher (uses 'local' as key in dev)
        const savedRole = localStorage.getItem('local')
        
        // If we have a saved role, load the corresponding fake user
        if (savedRole && ['admin', 'parent', 'tutor', 'student'].includes(savedRole)) {
          const fakeUser = getFakeUser(savedRole)
          if (fakeUser) {
            // Auto-enable fake user mode and set the role
            setFakeUserMode(true)
            setCurrentFakeUserRole(savedRole)
            
            setUser(fakeUser)
            setRole(fakeUser.role || 'unsigned')
            setLoading(false)
            setConnectionError(null)
            return
          }
        }
        
        // Also check if fake user mode is explicitly enabled via switcher
        if (isFakeUserModeEnabled()) {
          const fakeUser = getCurrentFakeUser('local')
          if (fakeUser) {
            setUser(fakeUser)
            setRole(fakeUser.role || 'unsigned')
            setLoading(false)
            setConnectionError(null)
            return
          }
        }
      }

      try {
        const { session, user: sessionUser, error } = await apiClient.auth.getSession()
        // Handle connection errors gracefully
        if (error?.connectionError) {
          console.warn('API server not running:', error.message)
          setConnectionError('API server is not running. Please start it with: cd api && npm start')
          setUser(null)
          setRole('unsigned')
          setLoading(false)
          return
        }
        
        if (error) {
          // For auth errors (401), user is just not logged in - this is normal
          if (error.status === 401) {
            setUser(null)
            setRole('unsigned')
            setLoading(false)
            setConnectionError(null) // Clear any connection errors
            return
          }
          // For other errors, log but don't crash
          console.warn('Session fetch error:', error.message)
          setConnectionError(error.message)
          setUser(null)
          setRole('unsigned')
          setLoading(false)
          return
        }
        
        if (!sessionUser) {
          setUser(null)
          setRole('unsigned')
          setLoading(false)
          return
        }

        setUser(sessionUser)
        
        // Extract role from user object (API returns role in user object)
        // Check if email is verified - if not, user is pending
        const userRole = sessionUser.role || (!sessionUser.isEmailVerified ? 'pending' : 'unsigned')
        setRole(userRole || 'unsigned')
        setLoading(false)
        setConnectionError(null) // Clear any previous connection errors
      } catch (err) {
        console.error('Session initialization failed:', err.message)
        setConnectionError(err.message)
        setUser(null)
        setRole('unsigned')
        setLoading(false)
      }
    }

    getSession()

    // Poll for session changes periodically (since we don't have real-time subscriptions)
    const pollInterval = setInterval(() => {
      getSession()
    }, 60000) // Check every minute

    return () => {
      clearInterval(pollInterval)
    }
  }, [])

  const login = async ({ email, password }) => {
    try {
      // Use API client for authentication
      const { user: loggedInUser, session } = await apiClient.auth.signInWithPassword({ 
        email, 
        password 
      })
      
      if (!loggedInUser) {
        throw new Error('Login failed')
      }

      // Check user's role/status
      const userRole = loggedInUser.role || 'unsigned'
      const isEmailVerified = loggedInUser.isEmailVerified || false
      
      // Check if user is pending (not verified)
      if (!isEmailVerified || userRole === 'pending') {
        // Log out the user immediately since they shouldn't be logged in
        await apiClient.auth.signOut()
        throw new Error('Your account is pending approval. Please wait for an administrator to approve your account before logging in.')
      }

      // Update local state
      setUser(loggedInUser)
      setRole(userRole)

      return { user: loggedInUser, session }
    } catch (err) {
      throw new Error(err.message)
    }
  }

  const logout = async () => {
    try {
      // Try API logout
      try {
        await apiClient.auth.signOut()
      } catch (err) {
        console.error('API logout error:', err.message)
        // Continue to clear local state even if API call fails
      }
      
      // Always clear local state
      setUser(null)
      setRole('unsigned')
    } catch (err) {
      console.error('Logout error:', err)
      // Always clear local state, even on error
      setUser(null)
      setRole('unsigned')
    }
  }

  const signup = async ({ fullName, email, password }) => {
    try {
      // Use API client for signup
      const { user: newUser, session } = await apiClient.auth.signUp({
        email,
        password,
        fullName
      })
      
      if (!newUser) {
        throw new Error('Signup failed')
      }

      // Update local state
      setUser(newUser)
      const userRole = newUser.role || 'pending'
      setRole(userRole)

      return { user: newUser, session }
    } catch (err) {
      throw new Error(err.message)
    }
  }

  const signInWithGoogle = async () => {
    try {
      const redirectUrl = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
        ? 'http://localhost:5173/confirm-email'
        : `${import.meta.env.VITE_APP_URL || 'http://localhost:5173'}/confirm-email`

      // This will redirect to the OAuth provider
      await apiClient.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl
        }
      })

      // This won't return as it redirects
      return { data: null, error: null }
    } catch (err) {
      throw new Error(err.message)
    }
  }

  // Clear connection error
  const clearConnectionError = () => {
    setConnectionError(null)
  }

  return (
    <AuthContext.Provider value={{ 
      user, 
      signup, 
      login, 
      logout, 
      loading, 
      role, 
      connectionError,
      clearConnectionError,
      signInWithGoogle,
      setFakeUser // Expose for FakeUserSwitcher
    }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use auth context
export { AuthContext }
export const useAuth = () => useContext(AuthContext)
