import apiClient from './apiClient'

/**
 * Fetch invite details by token from backend.
 * Endpoint: GET /api/invites/validate/:token?role=tutor|parent
 */
export async function getInviteByToken(token, role = 'tutor') {
  const endpoint = role === 'devops'
    ? `/api/devops/invites/validate/${encodeURIComponent(token)}`
    : `/api/invites/validate/${encodeURIComponent(token)}?role=${encodeURIComponent(role)}`
  const { data, error } = await apiClient.request(
    endpoint,
    { method: 'GET' }
  )

  if (error) {
    const e = new Error(error.message || 'Invite is invalid or expired')
    e.status = error.status
    throw e
  }

  return {
    orgName: data?.orgName ?? '',
    inviterName: data?.inviterName ?? '',
    email: data?.email ?? '',
    fullName: data?.fullName ?? '',
    inviteId: data?.inviteId ?? token,
  }
}

/**
 * Consume invite after account/profile completion.
 * Endpoint: POST /api/invites/consume
 */
export async function consumeInvite({ inviteId, role, fullName, email, password }) {
  const endpoint = role === 'devops' ? '/api/devops/invites/consume' : '/api/invites/consume'
  const { data, error } = await apiClient.request(endpoint, {
    method: 'POST',
    body: JSON.stringify({
      inviteId,
      role,
      fullName,
      email,
      password,
    }),
  })

  if (error) {
    const e = new Error(error.message || 'Failed to accept invite')
    e.status = error.status
    throw e
  }
  return data
}
