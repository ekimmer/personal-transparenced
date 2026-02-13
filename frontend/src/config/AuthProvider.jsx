/**
 * Single auth provider for app-wide Cognito auth state.
 */
import { createContext, useContext } from 'react'
import { AuthProvider as OidcAuthProvider, useAuth as useOidcAuth } from 'react-oidc-context'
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

function OidcAuthInner({ children, useOidc = false }) {
  const oidc = useOidc ? useOidcAuth() : null
  const auth = useAppAuth(oidc)
  return (
    <FallbackAuthContext.Provider value={auth}>
      {children}
    </FallbackAuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(FallbackAuthContext)
}

export default function AuthProvider({ children }) {
  if (!isOidcConfigured()) {
    return <OidcAuthInner>{children}</OidcAuthInner>
  }

  return (
    <OidcAuthProvider {...getOidcConfig()}>
      <OidcAuthInner useOidc>{children}</OidcAuthInner>
    </OidcAuthProvider>
  )
}
