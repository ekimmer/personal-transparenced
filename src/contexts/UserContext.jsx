import { useAuth } from './AuthContext'
import { createContext, useContext, useEffect, useState } from 'react'

const UserContext = createContext()

export const UserProvider = ({ children }) => {
  const { role: authRole, user, loading: authLoading } = useAuth()
  
  const isLocal = window.location.hostname === 'localhost' || 
                  window.location.hostname === '127.0.0.1'
  const isDevelopment = isLocal || import.meta.env.DEV
  // Enable devops mode in development OR if user has devops role OR if env var is set
  const enableDevopsMode = import.meta.env.VITE_ENABLE_DEVOPS_MODE === 'true'
  const isDevops = authRole === 'devops' || isDevelopment || enableDevopsMode

  // Read role from localStorage synchronously on initial render (for RoleSwitcher)
  const getInitialRole = () => {
    if (!user) return authRole || 'unsigned'
    
    const userId = user?.id || 'local'
    const savedRole = localStorage.getItem(userId)
    
    // Only use saved role in devops mode
    if (savedRole && isDevops) {
      return savedRole
    }
    
    return authRole || 'unsigned'
  }

  const [role, setRole] = useState(getInitialRole)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Wait for auth to finish loading
    if (authLoading) {
      return
    }

    if (!user) {
      setLoading(false)
      setRole('unsigned')
      return
    }

    // Check localStorage for role override (for RoleSwitcher in dev)
    const userId = user?.id || 'local'
    const savedRole = localStorage.getItem(userId)
    
    if (savedRole && isDevops) {
      setRole(savedRole)
    } else {
      setRole(authRole || 'unsigned')
    }
    
    setLoading(false)
  }, [user, authRole, isDevops, authLoading])

  const changeRole = (newRole) => {
    if (!isDevops) return
    
    setRole(newRole)
    const userId = user?.id || 'local'
    localStorage.setItem(userId, newRole)
  }

  return (
    <UserContext.Provider value={{ 
      role, 
      changeRole, 
      isDevops, 
      loading, 
      user 
    }}>
      {children}
    </UserContext.Provider>
  )
}

export { UserContext }
export const useUser = () => useContext(UserContext)
