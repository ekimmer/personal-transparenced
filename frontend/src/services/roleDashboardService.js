import apiClient from './apiClient'

function normalizeRole(value) {
  return String(value || '').toLowerCase()
}

function byCreatedAtDesc(a, b) {
  return new Date(b?.created_at || 0).getTime() - new Date(a?.created_at || 0).getTime()
}

async function safeRequest(path) {
  const { data, error } = await apiClient.request(path, { method: 'GET' })
  if (error) {
    const e = new Error(error.message || 'Request failed')
    e.status = error.status
    throw e
  }
  return data
}

export async function loadRoleDashboardData() {
  const user = await safeRequest('/api/user')
  const membershipRes = await safeRequest('/api/me/memberships')
  const memberships = Array.isArray(membershipRes?.memberships) ? membershipRes.memberships : []
  const primaryMembership = memberships[0] || null
  const orgId = primaryMembership?.org_id || user?.org_id || null

  let members = []
  let relationships = []
  if (orgId) {
    const [usersRes, relationshipsRes] = await Promise.all([
      safeRequest(`/api/orgs/${orgId}/users`),
      safeRequest(`/api/orgs/${orgId}/relationships`),
    ])
    members = Array.isArray(usersRes?.users) ? usersRes.users : []
    relationships = Array.isArray(relationshipsRes?.relationships) ? relationshipsRes.relationships : []
  }

  const membersByRole = members.reduce(
    (acc, member) => {
      const role = normalizeRole(member?.role)
      if (role === 'admin') acc.admin += 1
      if (role === 'tutor') acc.tutor += 1
      if (role === 'parent') acc.parent += 1
      if (role === 'student') acc.student += 1
      return acc
    },
    { admin: 0, tutor: 0, parent: 0, student: 0 },
  )

  const membersByUserId = members.reduce((acc, member) => {
    if (member?.user_id) acc[member.user_id] = member
    return acc
  }, {})

  const userId = user?.userId || user?.id
  const tutorStudentLinks = relationships.filter((x) => x?.relation_type === 'tutor_student').sort(byCreatedAtDesc)
  const parentStudentLinks = relationships.filter((x) => x?.relation_type === 'parent_student').sort(byCreatedAtDesc)

  const tutorStudentIds = tutorStudentLinks
    .filter((x) => x?.tutor_user_id === userId)
    .map((x) => x?.student_user_id)
    .filter(Boolean)
  const parentStudentIds = parentStudentLinks
    .filter((x) => x?.parent_user_id === userId)
    .map((x) => x?.student_user_id)
    .filter(Boolean)
  const studentTutorIds = tutorStudentLinks
    .filter((x) => x?.student_user_id === userId)
    .map((x) => x?.tutor_user_id)
    .filter(Boolean)
  const studentParentIds = parentStudentLinks
    .filter((x) => x?.student_user_id === userId)
    .map((x) => x?.parent_user_id)
    .filter(Boolean)

  return {
    user,
    orgId,
    memberships,
    primaryMembership,
    members,
    membersByRole,
    relationships,
    tutorStudentLinks,
    parentStudentLinks,
    membersByUserId,
    tutorStudentIds,
    parentStudentIds,
    studentTutorIds,
    studentParentIds,
  }
}
