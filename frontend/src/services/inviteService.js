/**
 * Invite service: validate token and get invite details.
 * FAKE BACKEND — temp data for development. Replace with real API (e.g. GET /api/invites/validate/:token).
 *
 * Link format: /invite/accept/{role}/:token  (optional ?email= for prefill)
 */

const FAKE_INVITES = {
  tutor: {
    demo: {
      orgName: 'Acme Tutoring',
      inviterName: 'Jane Smith',
      email: 'tutor@example.com',
      fullName: 'Alex Tutor',
    },
    abc123: {
      orgName: 'Acme Tutoring',
      inviterName: 'Jane Smith',
      email: 'tutor@example.com',
      fullName: 'Alex Tutor',
    },
  },
  parent: {
    demo: {
      orgName: 'Acme Tutoring',
      inviterName: 'Jane Smith',
      email: 'parent@example.com',
      fullName: '',
    },
    abc123: {
      orgName: 'Acme Tutoring',
      inviterName: 'Jane Smith',
      email: 'parent@example.com',
      fullName: '',
    },
  },
}

/**
 * Fetch invite details by token. Use role to pick tutor vs parent temp data.
 * @param {string} token - Invite token from URL
 * @param {'tutor'|'parent'} role
 * @returns {Promise<{ orgName: string, inviterName: string, email: string, fullName: string }>}
 */
export async function getInviteByToken(token, role = 'tutor') {
  await new Promise((r) => setTimeout(r, 300))
  const roleData = FAKE_INVITES[role]
  if (!roleData) {
    return { orgName: '', inviterName: '', email: '', fullName: '' }
  }
  const data = roleData[token] ?? roleData.demo ?? Object.values(roleData)[0]
  return {
    orgName: data?.orgName ?? '',
    inviterName: data?.inviterName ?? '',
    email: data?.email ?? '',
    fullName: data?.fullName ?? '',
  }
}
