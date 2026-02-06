/**
 * Cognito OIDC configuration for react-oidc-context
 * Set these env vars in .env.local and your production host:
 *   VITE_COGNITO_REGION
 *   VITE_COGNITO_USER_POOL_ID
 *   VITE_COGNITO_CLIENT_ID
 *   VITE_COGNITO_DOMAIN (e.g. https://xxx.auth.us-east-1.amazoncognito.com - for logout)
 *   VITE_APP_URL (redirect base, e.g. http://localhost:5173 or https://yourapp.com)
 */

const region = import.meta.env.VITE_COGNITO_REGION || 'us-east-1'
const userPoolId = import.meta.env.VITE_COGNITO_USER_POOL_ID
const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID
const cognitoDomain = import.meta.env.VITE_COGNITO_DOMAIN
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
