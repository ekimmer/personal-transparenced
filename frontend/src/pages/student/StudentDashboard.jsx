import React, { useEffect, useState } from 'react'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import RoleWorkspace from '../../components/role/RoleWorkspace'

const StudentDashboard = () => {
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
        if (!cancelled) setError(e?.message || 'Failed to load dashboard')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) return <div className="p-6 text-gray-600">Loading student dashboard...</div>
  if (error) return <div className="p-6 text-red-700">{error}</div>

  return (
    <RoleWorkspace
      role="student"
      title="Student Dashboard"
      subtitle="Stay organized, track progress, and follow your plan"
      statBadges={[
        { label: 'Tutors', value: dashboard?.studentTutorIds?.length || 0 },
        { label: 'Parents', value: dashboard?.studentParentIds?.length || 0 },
      ]}
      quickActions={[
        { label: 'Calendar', route: '/student/calendar' },
        { label: 'Jobs', route: '/student/jobs' },
        { label: 'Reports', route: '/student/reports' },
        { label: 'Settings', route: '/student/settings' },
        { label: 'Home', route: '/student/dashboard' },
      ]}
      checklistLeft={[
        { id: 'sessions', label: 'Review upcoming sessions' },
        { id: 'assignments', label: 'Complete priority assignments' },
        { id: 'notes', label: 'Review tutor notes' },
      ]}
      checklistRight={[
        { id: 'goals', label: 'Update weekly goals' },
        { id: 'progress', label: 'Check progress trends' },
        { id: 'focus', label: 'Plan focused study time' },
      ]}
      leftTitle="My Support Team"
      leftContent={
        <div className="space-y-3">
          <div className="rounded-lg border-2 border-student-100 p-3">
            <p className="text-xs uppercase text-main-grey-300">Linked Tutors</p>
            <p className="text-lg font-semibold text-student-300">{dashboard?.studentTutorIds?.join(', ') || 'None yet'}</p>
          </div>
          <div className="rounded-lg border-2 border-student-100 p-3">
            <p className="text-xs uppercase text-main-grey-300">Linked Parents</p>
            <p className="text-lg font-semibold text-student-300">{dashboard?.studentParentIds?.join(', ') || 'None yet'}</p>
          </div>
        </div>
      }
      rightTitle="Readiness"
      rightContent={
        <div className="space-y-3">
          <div className="rounded-lg border-2 border-student-100 p-3">
            <p className="text-xs uppercase text-main-grey-300">Profile Complete</p>
            <p className="text-lg font-semibold text-student-300">{dashboard?.user?.profile_complete ? 'Yes' : 'No'}</p>
          </div>
          <div className="rounded-lg border-2 border-student-100 p-3">
            <p className="text-xs uppercase text-main-grey-300">Memberships</p>
            <p className="text-lg font-semibold text-student-300">{dashboard?.memberships?.length || 0}</p>
          </div>
        </div>
      }
    />
  )
}

export default StudentDashboard