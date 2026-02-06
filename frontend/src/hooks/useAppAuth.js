/**
 * Thin wrapper around react-oidc-context's useAuth.
 * Maps their API to the shape our app expects: user, role, loading, login, logout, signup, signInWithGoogle.
 */
import { useAuth } from 'react-oidc-context'
import { getLogoutUrl } from '../config/oidc'

function mapUser(oidcUser) {
  if (!oidcUser?.profile) return null
  const p = oidcUser.profile
  return {
    id: p.sub,
    email: p.email,
    username: p.preferred_username || p.email,
    user_metadata: { display_name: p.name || p.email },
    isEmailVerified: p.email_verified === true,
    role: p['custom:role'] || 'unsigned'
  }
}

export function useAppAuth() {
  const auth = useAuth()

  const user = auth.isAuthenticated ? mapUser(auth.user) : null
  const role = user?.role || 'unsigned'

  return {
    user,
    role,
    loading: auth.isLoading,
    login: () => auth.signinRedirect(),
    logout: async () => {
      auth.removeUser()
      const url = getLogoutUrl()
      if (url) window.location.href = url
    },
    signup: () => auth.signinRedirect(),
    signInWithGoogle: () => auth.signinRedirect(),
    setFakeUser: () => {} // No-op for OIDC (no fake user mode)
  }
}
