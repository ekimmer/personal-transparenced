import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthenticationDetails, CognitoUser, CognitoUserAttribute } from 'amazon-cognito-identity-js'
import UserPool from '../services/UserPool'
import { decodeJwtPayload, getCognitoConfig, normalizeGroups, resolvePrimaryGroup } from '../config/cognito'

function mapSessionToUser(session, cognitoUser) {
  const idTokenJwt = session?.getIdToken?.().getJwtToken?.()
  const accessTokenJwt = session?.getAccessToken?.().getJwtToken?.()
  const claims = decodeJwtPayload(idTokenJwt) || {}
  const groups = normalizeGroups(claims['cognito:groups'])
  const primaryGroup = resolvePrimaryGroup(groups)
  const displayName = claims.name || claims.email || cognitoUser?.getUsername?.() || ''

  return {
    id: claims.sub || cognitoUser?.getUsername?.() || '',
    email: claims.email || '',
    username: claims.preferred_username || claims.email || cognitoUser?.getUsername?.() || '',
    user_metadata: { display_name: displayName },
    isEmailVerified: claims.email_verified === true,
    role: primaryGroup,
    group: primaryGroup,
    groups,
    id_token: idTokenJwt || '',
    access_token: accessTokenJwt || '',
  }
}

function mapOidcUser(oidcUser) {
  if (!oidcUser?.profile) return null
  const claims = oidcUser.profile
  const groups = normalizeGroups(claims['cognito:groups'])
  const primaryGroup = resolvePrimaryGroup(groups)
  const role = primaryGroup !== 'unsigned'
    ? primaryGroup
    : (claims['custom:role'] || 'unsigned')
  return {
    id: claims.sub || '',
    email: claims.email || '',
    username: claims.preferred_username || claims.email || '',
    user_metadata: { display_name: claims.name || claims.email || '' },
    isEmailVerified: claims.email_verified === true,
    role,
    group: primaryGroup,
    groups,
    id_token: oidcUser.id_token || '',
    access_token: oidcUser.access_token || '',
  }
}

function getCurrentSessionUser() {
  return new Promise((resolve) => {
    try {
      const cognitoUser = UserPool.getCurrentUser()
      if (!cognitoUser) {
        resolve(null)
        return
      }
      cognitoUser.getSession((err, session) => {
        if (err || !session?.isValid?.()) {
          resolve(null)
          return
        }
        resolve(mapSessionToUser(session, cognitoUser))
      })
    } catch {
      resolve(null)
    }
  })
}

export function useAppAuth(oidc = null) {
  const cfg = useMemo(() => getCognitoConfig(), [])
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  const refreshSession = useCallback(async () => {
    const sessionUser = await getCurrentSessionUser()
    setUser(sessionUser)
    setLoading(false)
    return sessionUser
  }, [])

  useEffect(() => {
    refreshSession()
  }, [refreshSession])

  useEffect(() => {
    if (oidc?.isAuthenticated && oidc?.user) {
      const mapped = mapOidcUser(oidc.user)
      if (mapped) {
        setUser(mapped)
        setLoading(false)
      }
      return
    }
    if (oidc && !oidc.isLoading && !oidc.isAuthenticated) {
      refreshSession()
    }
  }, [oidc?.isAuthenticated, oidc?.isLoading, oidc?.user, refreshSession])

  const login = useCallback(({ email, password } = {}) => {
    return new Promise((resolve, reject) => {
      if (!cfg.configured) {
        reject(new Error('Cognito is not configured'))
        return
      }
      const username = String(email || '').trim().toLowerCase()
      if (!username || !password) {
        reject(new Error('Email and password are required'))
        return
      }
      const cognitoUser = new CognitoUser({
        Username: username,
        Pool: UserPool,
      })
      const authDetails = new AuthenticationDetails({
        Username: username,
        Password: password,
      })

      cognitoUser.authenticateUser(authDetails, {
        onSuccess: async (session) => {
          const mapped = mapSessionToUser(session, cognitoUser)
          setUser(mapped)
          resolve({ user: mapped, session })
        },
        onFailure: (err) => {
          reject(err)
        },
        newPasswordRequired: () => {
          reject(new Error('New password required. Please complete password challenge in Cognito.'))
        },
      })
    })
  }, [cfg.configured])

  const redirectHostedUi = useCallback((mode = 'login', provider = '') => {
    if (!cfg.domain || !cfg.clientId) {
      const details = Array.isArray(cfg.missing) && cfg.missing.length > 0
        ? ` Missing: ${cfg.missing.join(', ')}.`
        : ''
      throw new Error(`Hosted UI is not configured (missing Cognito domain/client ID).${details}`)
    }
    const base = `${cfg.domain.replace(/\/$/, '')}/${mode}`
    const query = new URLSearchParams({
      client_id: cfg.clientId,
      response_type: 'code',
      scope: 'openid email profile',
      redirect_uri: cfg.appUrl,
    })
    if (provider) query.set('identity_provider', provider)
    window.location.href = `${base}?${query.toString()}`
  }, [cfg.appUrl, cfg.clientId, cfg.domain])

  const signup = useCallback(async ({ fullName, email, password } = {}) => {
    if (!cfg.configured) {
      throw new Error('Cognito is not configured')
    }

    const username = String(email || '').trim().toLowerCase()
    if (!username || !password) {
      if (oidc?.signinRedirect) return oidc.signinRedirect()
      return redirectHostedUi('signup')
    }

    const attributes = [
      new CognitoUserAttribute({ Name: 'email', Value: username }),
    ]
    if (fullName && String(fullName).trim()) {
      attributes.push(new CognitoUserAttribute({ Name: 'name', Value: String(fullName).trim() }))
    }

    const signUpResult = await new Promise((resolve, reject) => {
      try {
        UserPool.signUp(username, password, attributes, null, (err, result) => {
          if (err) {
            reject(err)
            return
          }
          resolve(result)
        })
      } catch (err) {
        reject(err)
      }
    })

    if (signUpResult?.userConfirmed === false) {
      return {
        user: null,
        session: null,
        signUpResult,
        requiresEmailConfirmation: true,
      }
    }

    const cognitoUser = signUpResult?.user || new CognitoUser({ Username: username, Pool: UserPool })
    const authDetails = new AuthenticationDetails({
      Username: username,
      Password: password,
    })

    return await new Promise((resolve, reject) => {
      cognitoUser.authenticateUser(authDetails, {
        onSuccess: (session) => {
          const mapped = mapSessionToUser(session, cognitoUser)
          setUser(mapped)
          resolve({ user: mapped, session, signUpResult, requiresEmailConfirmation: false })
        },
        onFailure: (err) => {
          if (err?.code === 'UserNotConfirmedException') {
            resolve({
              user: null,
              session: null,
              signUpResult,
              requiresEmailConfirmation: true,
            })
            return
          }
          reject(err)
        },
      })
    })
  }, [cfg.configured, oidc, redirectHostedUi])

  return {
    user,
    role: user?.role || 'unsigned',
    group: user?.group || 'unsigned',
    groups: user?.groups || [],
    loading,
    login,
    logout: async () => {
      try {
        const cognitoUser = UserPool.getCurrentUser()
        if (cognitoUser) cognitoUser.signOut()
      } finally {
        setUser(null)
        if (oidc?.removeUser) {
          await oidc.removeUser()
        }
        if (cfg.domain && cfg.clientId) {
          const logoutBase = `${cfg.domain.replace(/\/$/, '')}/logout`
          const query = new URLSearchParams({
            client_id: cfg.clientId,
            logout_uri: cfg.appUrl,
          })
          window.location.href = `${logoutBase}?${query.toString()}`
        }
      }
    },
    signup,
    signInWithGoogle: () => {
      if (oidc?.signinRedirect) {
        return oidc.signinRedirect({ extraQueryParams: { identity_provider: 'Google' } })
      }
      return redirectHostedUi('login', 'Google')
    },
    setFakeUser: () => {},
    refreshSession,
  }
}
