import { isDevelopment } from '../services/DevService'

function byStage(baseKey, isDev) {
  const direct = import.meta.env[baseKey]
  if (direct) return direct
  const staged = import.meta.env[`${baseKey}_${isDev ? 'DEV' : 'PROD'}`]
  return staged || ''
}

const getRegionFromPoolId = (poolId) => {
  if (!poolId || typeof poolId !== 'string' || !poolId.includes('_')) return ''
  return poolId.split('_')[0]
}

export function getCognitoConfig() {
  const isDev = isDevelopment()
  const userPoolId = byStage('VITE_COGNITO_USER_POOL_ID', isDev)
  const clientId = byStage('VITE_COGNITO_CLIENT_ID', isDev)
  const region = byStage('VITE_COGNITO_REGION', isDev)
    || byStage('VITE_AWS_REGION', isDev)
    || getRegionFromPoolId(userPoolId)
    || 'us-east-1'
  const domain = byStage('VITE_COGNITO_DOMAIN', isDev) || byStage('VITE_AWS_DOMAIN', isDev) || ''
  const appUrl = (byStage('VITE_APP_URL', isDev) || window.location.origin || 'http://localhost:5173').replace(/\/$/, '')
  const missing = []
  if (!userPoolId) missing.push('Cognito user pool ID')
  if (!clientId) missing.push('Cognito client ID')
  if (!domain) missing.push('Cognito Hosted UI domain')

  return {
    userPoolId,
    clientId,
    region,
    domain,
    appUrl,
    missing,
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
