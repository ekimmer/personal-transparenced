import React, { useEffect, useState } from 'react'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import RoleWorkspace from '../../components/role/RoleWorkspace'

const StudentReports = () => {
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
        if (!cancelled) setError(e?.message || 'Failed to load reports')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) return <div className="p-6 text-gray-600">Loading reports...</div>
  if (error) return <div className="p-6 text-red-700">{error}</div>

  return (
    <RoleWorkspace
      role="student"
      title="Student Reports"
      subtitle="Progress, trends, and learning insights"
      statBadges={[
        { label: 'Profile', value: dashboard?.user?.profile_complete ? 'Complete' : 'Pending' },
        { label: 'Tutors', value: dashboard?.studentTutorIds?.length || 0 },
      ]}
      quickActions={[
        { label: 'Dashboard', route: '/student/dashboard' },
        { label: 'Calendar', route: '/student/calendar' },
        { label: 'Jobs', route: '/student/jobs' },
        { label: 'Settings', route: '/student/settings' },
        { label: 'Reports', route: '/student/reports' },
      ]}
      checklistLeft={[
        { id: 'scores', label: 'Review score trends' },
        { id: 'effort', label: 'Review effort consistency' },
        { id: 'targets', label: 'Compare vs goals' },
      ]}
      checklistRight={[
        { id: 'wins', label: 'Capture weekly wins' },
        { id: 'issues', label: 'Flag blockers early' },
        { id: 'plan', label: 'Plan next focus areas' },
      ]}
      leftTitle="Report Feed"
      leftContent={
        <p className="text-sm text-main-grey-300">
          Report APIs can plug in here next; this page is now aligned to authenticated student/org context.
        </p>
      }
      rightTitle="Data Signals"
      rightContent={
        <div className="space-y-2">
          <div className="rounded-md border border-student-100 px-3 py-2 text-sm">
            Parents Linked: {dashboard?.studentParentIds?.length || 0}
          </div>
          <div className="rounded-md border border-student-100 px-3 py-2 text-sm">
            Memberships: {dashboard?.memberships?.length || 0}
          </div>
        </div>
      }
    />
  )
}

export default StudentReports