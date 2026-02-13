import { useAuth } from '../config/AuthProvider'
import { createContext, useContext, useEffect, useState } from 'react'

const UserContext = createContext()

/**
 * UserContext - single source for auth state and actions.
 * Auth is used here only; components get user, role, login, logout, signup from useUser().
 * Groups: devops | admin | user | suspended (from Cognito).
 * When group = "user", app role (admin/student/tutor/parent) comes from DynamoDB later.
 */
export const UserProvider = ({ children }) => {
  const auth = useAuth()
  const { user, role: authRole, loading: authLoading, login, logout, signup, signInWithGoogle } = auth

  const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
  const isDevelopment = isLocal || import.meta.env.DEV
  const enableDevopsMode = import.meta.env.VITE_ENABLE_DEVOPS_MODE === 'true'
  const isDevops = authRole === 'devops' || isDevelopment || enableDevopsMode

  const getInitialRole = () => {
    if (!user || user === 'devops') {
      if (isDevops) {
        const saved = localStorage.getItem('local')
        if (saved) return saved
      }
      return authRole || 'unsigned'
    }
    const userId = user?.id || 'local'
    const savedRole = localStorage.getItem(userId)
    if (savedRole && isDevops) return savedRole
    return authRole || 'unsigned'
  }

  const [role, setRole] = useState(getInitialRole)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (authLoading) return
    if (!user) {
      setLoading(false)
      // When no auth user (e.g. signed in via UserPool only), preserve RoleSwitcher choice so switching roles still works
      if (isDevops) {
        const savedRole = localStorage.getItem('local')
        if (savedRole) {
          setRole(savedRole)
          return
        }
      }
      setRole('unsigned')
      return
    }
    const userId = user?.id || 'local'
    const savedRole = localStorage.getItem(userId)
    setRole((savedRole && isDevops) ? savedRole : (authRole || 'unsigned'))
    setLoading(false)
  }, [user, authRole, authLoading, isDevops])

  const changeRole = (newRole) => {
    if (!isDevops) return
    setRole(newRole)
    localStorage.setItem(user?.id || 'local', newRole)
  }

  return (
    <UserContext.Provider value={{
      user,
      role,
      group: authRole, // Cognito group: devops | admin | user | suspended
      loading,
      isDevops,
      changeRole,
      // Auth actions - only place these are exposed
      login,
      logout,
      signup,
      signInWithGoogle,
    }}>
      {children}
    </UserContext.Provider>
  )
}

export { UserContext }
export const useUser = () => useContext(UserContext)