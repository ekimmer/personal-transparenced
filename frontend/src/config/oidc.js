/**
 * Cognito OIDC configuration for react-oidc-context
 * Set these env vars in .env.local and your production host:
 *   VITE_COGNITO_REGION (or VITE_AWS_REGION)
 *   VITE_COGNITO_USER_POOL_ID (or *_DEV/*_PROD variants)
 *   VITE_COGNITO_CLIENT_ID (or *_DEV/*_PROD variants)
 *   VITE_COGNITO_DOMAIN (or VITE_AWS_DOMAIN for hosted UI)
 *   VITE_APP_URL (redirect base, e.g. http://localhost:5173 or https://yourapp.com)
 */
import { isDevelopment } from '../services/DevService'

const isDev = isDevelopment()
const userPoolId = import.meta.env.VITE_COGNITO_USER_POOL_ID
  || (isDev ? import.meta.env.VITE_COGNITO_USER_POOL_ID_DEV : import.meta.env.VITE_COGNITO_USER_POOL_ID_PROD)
const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID
  || (isDev ? import.meta.env.VITE_COGNITO_CLIENT_ID_DEV : import.meta.env.VITE_COGNITO_CLIENT_ID_PROD)
const region = import.meta.env.VITE_COGNITO_REGION
  || import.meta.env.VITE_AWS_REGION
  || (userPoolId?.includes('_') ? userPoolId.split('_')[0] : 'us-east-1')
const cognitoDomain = import.meta.env.VITE_COGNITO_DOMAIN || import.meta.env.VITE_AWS_DOMAIN
const appUrl = import.meta.env.VITE_APP_URL || (typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5173')

export function isOidcConfigured() {
  return Boolean(region && userPoolId && clientId)
}

export function getOidcConfig() {
  const authority = `https://cognito-idp.${region}.amazonaws.com/${userPoolId}`
  const baseUrl = appUrl.replace(/\/$/, '')
  const redirectUri = baseUrl  // Must match Cognito app client callback URL(s)
  const postLogoutRedirectUri = baseUrl

  return {
    authority,
    client_id: clientId,
    redirect_uri: redirectUri,
    post_logout_redirect_uri: postLogoutRedirectUri,
    response_type: 'code',
    scope: 'openid email profile'
  }
}

export function getLogoutUrl() {
  if (!cognitoDomain || !clientId) return null
  const logoutUri = import.meta.env.VITE_APP_URL || (typeof window !== 'undefined' ? window.location.origin : '')
  return `${cognitoDomain.replace(/\/$/, '')}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`
}
