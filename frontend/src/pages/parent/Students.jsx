import { useEffect, useMemo, useState } from 'react'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import RoleWorkspace from '../../components/role/RoleWorkspace'

export default function ParentStudents() {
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
        if (!cancelled) setError(e?.message || 'Failed to load students')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const children = useMemo(() => {
    if (!dashboard) return []
    return dashboard.parentStudentIds.map((id) => dashboard.membersByUserId[id]).filter(Boolean)
  }, [dashboard])

  if (loading) return <div className="p-6 text-gray-600">Loading students...</div>
  if (error) return <div className="p-6 text-red-700">{error}</div>

  return (
    <RoleWorkspace
      role="parent"
      title="My Students"
      subtitle="All student relationships connected to your account"
      statBadges={[
        { label: 'My Students', value: children.length },
        { label: 'Org Students', value: dashboard?.membersByRole?.student || 0 },
      ]}
      quickActions={[
        { label: 'Dashboard', route: '/parent/dashboard' },
        { label: 'Resources', route: '/parent/resources' },
        { label: 'Billings', route: '/parent/billings' },
        { label: 'Settings', route: '/parent/settings' },
        { label: 'Students', route: '/parent/students' },
      ]}
      checklistLeft={[
        { id: 'progress', label: 'Review student progress' },
        { id: 'attendance', label: 'Check attendance patterns' },
        { id: 'messages', label: 'Message assigned tutors' },
      ]}
      checklistRight={[
        { id: 'goals', label: 'Update weekly goals' },
        { id: 'reviews', label: 'Review upcoming milestones' },
        { id: 'support', label: 'Plan support sessions' },
      ]}
      leftTitle="Student List"
      leftContent={
        children.length === 0 ? (
          <p className="text-sm text-main-grey-300">No student links found yet for your account.</p>
        ) : (
          <div className="space-y-2">
            {children.map((student) => (
              <div key={student.user_id} className="rounded-md border border-parent-100 px-3 py-2">
                <p className="text-sm font-medium text-main-grey-400">{student.user_id}</p>
                <p className="text-xs uppercase text-main-grey-300">{student.role}</p>
              </div>
            ))}
          </div>
        )
      }
      rightTitle="Relationship Stats"
      rightContent={
        <div className="rounded-lg border-2 border-parent-100 p-3">
          <p className="text-xs uppercase text-main-grey-300">Parent-Student Links</p>
          <p className="text-xl font-semibold text-parent-300">{dashboard?.parentStudentLinks?.length || 0}</p>
        </div>
      }
    />
  )
}
