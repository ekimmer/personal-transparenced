import apiClient from './apiClient'

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

function toDate(value) {
  if (!value) return null
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? null : d
}

function toHHMM(date) {
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

function toShortName(value) {
  const parts = String(value || '').trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'Unknown'
  if (parts.length === 1) return parts[0]
  return `${parts[parts.length - 1]} ${parts[0].charAt(0)}.`
}

function slug(value) {
  return String(value || '').trim().toLowerCase().replace(/\s+/g, '-')
}

export async function listOrgSessions({ orgId, mineOnly = false, studentUserId = 'all', tutorUserId = 'all' }) {
  if (!orgId) return []
  const params = new URLSearchParams()
  if (mineOnly) params.set('mine', 'true')
  if (studentUserId && studentUserId !== 'all') params.set('studentUserId', studentUserId)
  if (tutorUserId && tutorUserId !== 'all') params.set('tutorUserId', tutorUserId)
  const query = params.toString() ? `?${params.toString()}` : ''
  const { data, error } = await apiClient.request(`/api/orgs/${orgId}/sessions${query}`)
  if (error) throw new Error(error.message || 'Failed to load sessions')
  return Array.isArray(data?.sessions) ? data.sessions : []
}

export function normalizeSessionForCalendar(session, index = 0) {
  const startDate = toDate(session?.starts_at || session?.start_at || session?.start_time)
  const endDate = toDate(session?.ends_at || session?.end_at || session?.end_time)

  const fallbackDay = String(session?.day || 'SUN').toUpperCase()
  const day = startDate ? DAYS[startDate.getDay()] : fallbackDay
  const startTime = startDate ? toHHMM(startDate) : String(session?.startTime || '00:00')
  const endTime = endDate ? toHHMM(endDate) : String(session?.endTime || '00:15')

  const studentName = String(session?.student_name || session?.studentName || 'Unknown')
  const tutorName = String(session?.tutor_name || session?.tutorName || 'Unknown')

  const studentId = String(session?.student_user_id || session?.studentUserId || '')
  const tutorId = String(session?.tutor_user_id || session?.tutorUserId || '')

  const type = String(session?.session_type || session?.type || 'student-tutor')

  return {
    id: String(session?.session_id || session?.id || `session-${index}`),
    day,
    startTime,
    endTime,
    courseName: String(session?.course_name || session?.courseName || 'Session'),
    studentName,
    tutorName,
    studentFilterId: studentId || slug(studentName),
    tutorFilterId: tutorId || slug(tutorName),
    type,
    startsAtMs: startDate ? startDate.getTime() : Number.MAX_SAFE_INTEGER,
    studentNameShort: toShortName(studentName),
    tutorNameShort: toShortName(tutorName),
  }
}
