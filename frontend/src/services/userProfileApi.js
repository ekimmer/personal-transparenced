/**
 * Backend user profile API — GET/PUT to API Gateway Lambdas (users table).
 * Set VITE_API_URL to your API Gateway invoke URL (e.g. https://xxx.execute-api.region.amazonaws.com/dev).
 */

const getBaseUrl = () => import.meta.env.VITE_API_URL || ''

/**
 * Decode JWT payload (no verification; used to read sub from Cognito id token).
 * @param {string} token - JWT
 * @returns {{ sub?: string } | null}
 */
function decodeJwtPayload(token) {
  if (!token || typeof token !== 'string') return null
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return null
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')))
    return payload
  } catch {
    return null
  }
}

import UserPool from './UserPool.js'

/**
 * Get current Cognito session (UserPool). Returns { email, sub, idToken } or null.
 * Use this when signed in via TestSignIn (UserPool) to get userId (sub) for API calls.
 */
export function getCognitoSession() {
  return new Promise((resolve) => {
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
      const idToken = session.getIdToken().getJwtToken()
      const payload = decodeJwtPayload(idToken)
      resolve({
        email: cognitoUser.getUsername(),
        sub: payload?.sub || null,
        idToken,
      })
    })
  })
}

async function request(method, path, body, idToken) {
  const base = getBaseUrl().replace(/\/$/, '')
  const url = `${base}${path}`
  const headers = { 'Content-Type': 'application/json' }
  if (idToken) headers.Authorization = `Bearer ${idToken}`
  const res = await fetch(url, {
    method,
    headers,
    ...(body != null ? { body: JSON.stringify(body) } : {}),
  })
  const text = await res.text()
  const data = text ? JSON.parse(text) : null
  if (!res.ok) {
    const err = new Error(data?.error || `HTTP ${res.status}`)
    err.status = res.status
    err.data = data
    throw err
  }
  return data
}

/**
 * GET /users/{userId}
 */
export async function getProfile(userId, idToken) {
  return request('GET', `/users/${encodeURIComponent(userId)}`, null, idToken)
}

/**
 * PUT /users/{userId} — create or update. Set profile_complete: true when profile is filled.
 */
export async function updateProfile(userId, data, idToken) {
  return request('PUT', `/users/${encodeURIComponent(userId)}`, data, idToken)
}

/**
 * Ensure a user record exists. If GET returns 404, create empty (profile_complete: false).
 * Returns the profile (existing or newly created).
 */
export async function ensureUser(userId, email, idToken) {
  try {
    return await getProfile(userId, idToken)
  } catch (e) {
    if (e.status === 404) {
      return await updateProfile(
        userId,
        {
          email: email || '',
          display_name: '',
          organization_name: '',
          time_zone: '',
          profile_complete: false,
        },
        idToken
      )
    }
    throw e
  }
}
