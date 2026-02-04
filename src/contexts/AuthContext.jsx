import { createContext, useContext, useEffect, useState } from 'react'
import apiClient from '../services/apiClient'
import {
  isFakeUserModeEnabled,
  getCurrentFakeUser
} from '../services/fakeUserService'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [role, setRole] = useState("unsigned")

  // Check if we're in development
  const isDev = window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    import.meta.env.DEV

  // Simple fake user setter for development
  const setFakeUser = (fakeUser) => {
    if (fakeUser) {
      setUser(fakeUser)
      setRole(fakeUser.role || 'unsigned')
    } else {
      setUser(null)
      setRole('unsigned')
    }
  }

  // Fetch user session
  useEffect(() => {
    const isDev = window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      import.meta.env.DEV

    const getSession = async () => {
      // In development, check for fake user mode first
      if (isDev && isFakeUserModeEnabled()) {
        const fakeUser = getCurrentFakeUser('local')
        if (fakeUser) {
          setUser(fakeUser)
          setRole(fakeUser.role || 'unsigned')
          setLoading(false)
          return
        }
      }

      // Try to get real session from API
      try {
        const { session, user: sessionUser, error } = await apiClient.auth.getSession()

        if (error) {
          // Connection error or auth error - user just not logged in
          setUser(null)
          setRole('unsigned')
          setLoading(false)
          return
        }

        if (sessionUser) {
          setUser(sessionUser)
          const userRole = sessionUser.role || (!sessionUser.isEmailVerified ? 'pending' : 'unsigned')
          setRole(userRole || 'unsigned')
        } else {
          setUser(null)
          setRole('unsigned')
        }

        setLoading(false)
      } catch (err) {
        console.error('Session initialization failed:', err.message)
        setUser(null)
        setRole('unsigned')
        setLoading(false)
      }
    }

    getSession()

    // Poll for session changes
    const pollInterval = setInterval(getSession, 60000)
    return () => clearInterval(pollInterval)
  }, [])

  const login = async ({ email, password }) => {
    const { user: loggedInUser, session } = await apiClient.auth.signInWithPassword({
      email,
      password
    })

    if (!loggedInUser) {
      throw new Error('Login failed')
    }

    const userRole = loggedInUser.role || 'unsigned'
    const isEmailVerified = loggedInUser.isEmailVerified || false

    if (!isEmailVerified || userRole === 'pending') {
      await apiClient.auth.signOut()
      throw new Error('Your account is pending approval. Please wait for an administrator to approve your account.')
    }

    setUser(loggedInUser)
    setRole(userRole)
    return { user: loggedInUser, session }
  }

  const logout = async () => {
    try {
      await apiClient.auth.signOut()
    } catch (err) {
      console.error('API logout error:', err.message)
    }
    setUser(null)
    setRole('unsigned')
  }

  const signup = async ({ fullName, email, password }) => {
    const { user: newUser, session } = await apiClient.auth.signUp({
      email,
      password,
      fullName
    })

    if (!newUser) {
      throw new Error('Signup failed')
    }

    setUser(newUser)
    const userRole = newUser.role || 'pending'
    setRole(userRole)
    return { user: newUser, session }
  }

  const signInWithGoogle = async () => {
    const redirectUrl = isDev
      ? 'http://localhost:5173/confirm-email'
      : `${import.meta.env.VITE_APP_URL || 'http://localhost:5173'}/confirm-email`

    await apiClient.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: redirectUrl }
    })

    return { data: null, error: null }
  }

  return (
    <AuthContext.Provider value={{
      user,
      signup,
      login,
      logout,
      loading,
      role,
      signInWithGoogle,
      setFakeUser // For development RoleSwitcher
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext }
export const useAuth = () => useContext(AuthContext)
