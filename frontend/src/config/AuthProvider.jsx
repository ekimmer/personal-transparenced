/**
 * Single auth provider: uses react-oidc-context when Cognito is configured.
 * When not configured, provides a minimal fallback (no user, no-op login).
 */
import { createContext, useContext } from 'react'
import { AuthProvider as OidcAuthProvider } from 'react-oidc-context'
import { getOidcConfig, isOidcConfigured } from './oidc'
import { useAppAuth } from '../hooks/useAppAuth'

const FallbackAuthContext = createContext({
  loading: false,
  login: () => { },
  logout: () => { },
  signup: () => { },
  signInWithGoogle: () => { },
  setFakeUser: () => { }
})

function OidcAuthInner({ children }) {
  const auth = useAppAuth()
  return (
    <FallbackAuthContext.Provider value={auth}>
      {children}
    </FallbackAuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(FallbackAuthContext)
}

const useCustomAuth = import.meta.env.VITE_USE_CUSTOM_AUTH === 'true'

export default function AuthProvider({ children }) {
  if (useCustomAuth && isDirectAuthConfigured()) {
    return <CustomAuthProvider>{children}</CustomAuthProvider>
  }

  if (!isOidcConfigured()) {
    return (
      <FallbackAuthContext.Provider value={{
        user: 'devops',
        role: 'unsigned',
        loading: false,
        login: () => console.warn('Configure VITE_COGNITO_* env vars'),
        logout: () => { },
        signup: () => console.warn('Configure VITE_COGNITO_* env vars'),
        signInWithGoogle: () => console.warn('Configure VITE_COGNITO_* env vars'),
        setFakeUser: () => { }
      }}>
        {children}
      </FallbackAuthContext.Provider>
    )
  }

  return (
    <OidcAuthProvider {...getOidcConfig()}>
      <OidcAuthInner>{children}</OidcAuthInner>
    </OidcAuthProvider>
  )
}
