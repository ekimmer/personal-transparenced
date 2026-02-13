import React, { useEffect, useMemo, useState } from 'react'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import RoleWorkspace from '../../components/role/RoleWorkspace'

const StudentJobs = () => {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [dashboard, setDashboard] = useState(null)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        setLoading(true)
        const data = await loadRoleDashboardData()
        if (!cancelled) setDashboard(data)
      } catch (e) {
        if (!cancelled) setError(e?.message || 'Failed to load jobs')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const hasTutor = useMemo(() => (dashboard?.studentTutorIds?.length || 0) > 0, [dashboard])

  if (loading) return <div className="p-6 text-gray-600">Loading jobs...</div>
  if (error) return <div className="p-6 text-red-700">{error}</div>

  return (
    <RoleWorkspace
      role="student"
      title="Student Jobs"
      subtitle="Assignments and task execution workspace"
      statBadges={[
        { label: 'Linked Tutors', value: dashboard?.studentTutorIds?.length || 0 },
        { label: 'Status', value: hasTutor ? 'Ready' : 'Pending' },
      ]}
      quickActions={[
        { label: 'Dashboard', route: '/student/dashboard' },
        { label: 'Calendar', route: '/student/calendar' },
        { label: 'Reports', route: '/student/reports' },
        { label: 'Settings', route: '/student/settings' },
        { label: 'Jobs', route: '/student/jobs' },
      ]}
      checklistLeft={[
        { id: 'priority', label: 'Complete priority tasks first' },
        { id: 'deadlines', label: 'Check due dates' },
        { id: 'review', label: 'Review submission quality' },
      ]}
      checklistRight={[
        { id: 'plan', label: 'Plan next week workload' },
        { id: 'feedback', label: 'Review tutor feedback' },
        { id: 'gaps', label: 'Close concept gaps' },
      ]}
      leftTitle="Current Learning Queue"
      leftContent={
        <p className="text-sm text-main-grey-300">
          This page is connected to live role links. Assignment endpoints can be mounted here with no layout changes.
        </p>
      }
      rightTitle="Readiness"
      rightContent={
        <div className="space-y-2">
          <div className="rounded-md border border-student-100 px-3 py-2 text-sm">
            Linked Tutors: {dashboard?.studentTutorIds?.length || 0}
          </div>
          <div className="rounded-md border border-student-100 px-3 py-2 text-sm">
            Status: {hasTutor ? 'Ready for assignments' : 'Waiting for tutor assignment'}
          </div>
        </div>
      }
    />
  )
}

export default StudentJobs