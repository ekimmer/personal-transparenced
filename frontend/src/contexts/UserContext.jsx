import { useAuth } from '../config/AuthProvider'
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import apiClient from '../services/apiClient'

const UserContext = createContext()

/**
 * UserContext - single source for auth state and actions.
 * Auth is used here only; components get user, role, login, logout, signup from useUser().
 * Groups: devops | admin | user | suspended (from Cognito).
 * When group = "user", app role (admin/student/tutor/parent) comes from DynamoDB later.
 */
export const UserProvider = ({ children }) => {
  const auth = useAuth()
  const { user, role: authRole, group: authGroup, loading: authLoading, login, logout, signup, signInWithGoogle } = auth
  const normalizedGroup = String(authGroup || authRole || 'unsigned').toLowerCase()

  const enableDevopsMode = import.meta.env.VITE_ENABLE_DEVOPS_MODE === 'true'
  const isDevops = normalizedGroup === 'devops' || enableDevopsMode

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
  const consumingInviteRef = useRef(false)

  useEffect(() => {
    if (authLoading) return
    if (!user) {
      setLoading(false)
      // Preserve local role overrides only in explicit devops mode.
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

  useEffect(() => {
    let cancelled = false
    const resolveRole = async () => {
      if (authLoading || !user) return
      // Keep local role switcher behavior in devops/local dev mode.
      if (isDevops) return
      try {
        // Safety net: ensure DynamoDB user record exists (covers first-time
        // Google sign-ins if the Post-Confirmation Lambda had a transient failure).
        const { error: userError } = await apiClient.request('/api/user', { method: 'GET' })
        if (cancelled) return
        if (userError?.status === 404) {
          await apiClient.request('/api/user', { method: 'PUT', body: JSON.stringify({}) })
          if (cancelled) return
        }

        const { data, error } = await apiClient.request('/api/me/memberships', { method: 'GET' })
        if (cancelled || error) return
        const memberships = data?.memberships || []
        if (memberships.length > 0) {
          const resolvedRole = memberships[0]?.role
          if (resolvedRole) setRole(resolvedRole)
        }
      } catch {
        // Keep existing fallback role when memberships endpoint is unavailable.
      }
    }
    resolveRole()
    return () => { cancelled = true }
  }, [user, authLoading, isDevops])

  useEffect(() => {
    let cancelled = false
    const consumePendingInvite = async () => {
      if (authLoading || !user || consumingInviteRef.current) return
      const raw = localStorage.getItem('pending_invite_accept_v1')
      if (!raw) return
      let pending = null
      try {
        pending = JSON.parse(raw)
      } catch {
        localStorage.removeItem('pending_invite_accept_v1')
        return
      }
      if (!pending?.inviteId) {
        localStorage.removeItem('pending_invite_accept_v1')
        return
      }

      consumingInviteRef.current = true
      try {
        const consumeEndpoint = pending.role === 'devops' ? '/api/devops/invites/consume' : '/api/invites/consume'
        const { data, error } = await apiClient.request(consumeEndpoint, {
          method: 'POST',
          body: JSON.stringify({ inviteId: pending.inviteId }),
        })
        if (!cancelled && !error && data?.role && !isDevops) {
          setRole(data.role)
        }
        if (!error) localStorage.removeItem('pending_invite_accept_v1')
      } catch {
        // Keep pending invite if consume fails so user can retry later.
      } finally {
        consumingInviteRef.current = false
      }
    }
    consumePendingInvite()
    return () => { cancelled = true }
  }, [user, authLoading, isDevops])

  const changeRole = (newRole) => {
    if (!isDevops) return
    setRole(newRole)
    localStorage.setItem(user?.id || 'local', newRole)
  }

  return (
    <UserContext.Provider value={{
      user,
      role,
      group: normalizedGroup, // Cognito group: devops | admin | user | suspended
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