import { isDevelopment } from '../services/DevService'

const getRegionFromPoolId = (poolId) => {
  if (!poolId || typeof poolId !== 'string' || !poolId.includes('_')) return ''
  return poolId.split('_')[0]
}

export function getCognitoConfig() {
  const isDev = isDevelopment()
  const userPoolId = import.meta.env.VITE_COGNITO_USER_POOL_ID
    || (isDev ? import.meta.env.VITE_COGNITO_USER_POOL_ID_DEV : import.meta.env.VITE_COGNITO_USER_POOL_ID_PROD)
  const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID
    || (isDev ? import.meta.env.VITE_COGNITO_CLIENT_ID_DEV : import.meta.env.VITE_COGNITO_CLIENT_ID_PROD)
  const region = import.meta.env.VITE_COGNITO_REGION
    || import.meta.env.VITE_AWS_REGION
    || getRegionFromPoolId(userPoolId)
    || 'us-east-1'
  const domain = import.meta.env.VITE_COGNITO_DOMAIN || import.meta.env.VITE_AWS_DOMAIN || ''
  const appUrl = (import.meta.env.VITE_APP_URL || window.location.origin || 'http://localhost:5173').replace(/\/$/, '')

  return {
    userPoolId,
    clientId,
    region,
    domain,
    appUrl,
    configured: Boolean(userPoolId && clientId),
  }
}

export function decodeJwtPayload(jwt) {
  if (!jwt || typeof jwt !== 'string') return null
  const parts = jwt.split('.')
  if (parts.length < 2) return null
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
    return JSON.parse(atob(padded))
  } catch {
    return null
  }
}

export function normalizeGroups(groupsClaim) {
  if (Array.isArray(groupsClaim)) return groupsClaim.map((g) => String(g).toLowerCase())
  if (typeof groupsClaim === 'string' && groupsClaim) return [groupsClaim.toLowerCase()]
  return []
}

export function resolvePrimaryGroup(groups) {
  const priority = ['devops', 'admin', 'suspended', 'user']
  for (const group of priority) {
    if (groups.includes(group)) return group
  }
  return 'unsigned'
}
