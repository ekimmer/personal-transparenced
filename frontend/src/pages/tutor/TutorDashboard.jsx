import React, { useEffect, useMemo, useState } from 'react'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import RoleWorkspace from '../../components/role/RoleWorkspace'

const TutorDashboard = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [dashboard, setDashboard] = useState(null)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        setLoading(true)
        setError('')
        const data = await loadRoleDashboardData()
        if (!cancelled) setDashboard(data)
      } catch (e) {
        if (!cancelled) setError(e?.message || 'Failed to load tutor dashboard')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const assignedStudents = useMemo(() => {
    if (!dashboard) return []
    return dashboard.tutorStudentIds.map((id) => dashboard.membersByUserId[id]).filter(Boolean)
  }, [dashboard])

  if (loading) return <div className="p-6 text-gray-600">Loading tutor dashboard...</div>
  if (error) return <div className="p-6 text-red-700">{error}</div>

  return (
    <RoleWorkspace
      role="tutor"
      title="Tutor Dashboard"
      subtitle="Track your students and session flow"
      statBadges={[
        { label: 'Assigned Students', value: assignedStudents.length },
        { label: 'Org Tutors', value: dashboard?.membersByRole?.tutor || 0 },
      ]}
      quickActions={[
        { label: 'Calendar', route: '/tutor/calendar' },
        { label: 'CRM', route: '/tutor/crm' },
        { label: 'Reports', route: '/tutor/reports' },
        { label: 'Resources', route: '/tutor/resources' },
        { label: 'Settings', route: '/tutor/settings' },
      ]}
      checklistLeft={[
        { id: 'check-in', label: 'Check in with students' },
        { id: 'prep', label: 'Prep upcoming sessions' },
        { id: 'notes', label: 'Write session notes' },
      ]}
      checklistRight={[
        { id: 'plans', label: 'Refresh weekly plans' },
        { id: 'followups', label: 'Send family follow-ups' },
        { id: 'resources', label: 'Upload study resources' },
      ]}
      leftTitle="My Students"
      leftContent={
        assignedStudents.length === 0 ? (
          <p className="text-sm text-main-grey-300">No tutor-student links yet.</p>
        ) : (
          <div className="space-y-2">
            {assignedStudents.slice(0, 12).map((student) => (
              <div key={student.user_id} className="rounded-md border border-tutor-100 px-3 py-2 text-sm text-main-grey-400">
                {student.user_id}
              </div>
            ))}
          </div>
        )
      }
      rightTitle="Team Snapshot"
      rightContent={
        <div className="space-y-3">
          <div className="rounded-lg border-2 border-tutor-100 p-3">
            <p className="text-xs uppercase text-main-grey-300">Org Students</p>
            <p className="text-xl font-semibold text-tutor-300">{dashboard?.membersByRole?.student || 0}</p>
          </div>
          <div className="rounded-lg border-2 border-tutor-100 p-3">
            <p className="text-xs uppercase text-main-grey-300">Relationships</p>
            <p className="text-xl font-semibold text-tutor-300">{dashboard?.relationships?.length || 0}</p>
          </div>
        </div>
      }
    />
  )
}

export default TutorDashboard