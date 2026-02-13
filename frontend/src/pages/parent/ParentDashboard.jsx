import React, { useEffect, useState } from 'react'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import RoleWorkspace from '../../components/role/RoleWorkspace'

const ParentDashboard = () => {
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

  if (loading) return <div className="p-6 text-gray-600">Loading parent dashboard...</div>
  if (error) return <div className="p-6 text-red-700">{error}</div>

  return (
    <RoleWorkspace
      role="parent"
      title="Parent Dashboard"
      subtitle="Monitor student support, communication, and billing"
      statBadges={[
        { label: 'My Students', value: dashboard?.parentStudentIds?.length || 0 },
        { label: 'Org Tutors', value: dashboard?.membersByRole?.tutor || 0 },
      ]}
      quickActions={[
        { label: 'Students', route: '/parent/students' },
        { label: 'Resources', route: '/parent/resources' },
        { label: 'Billings', route: '/parent/billings' },
        { label: 'Settings', route: '/parent/settings' },
        { label: 'Dashboard', route: '/parent/dashboard' },
      ]}
      checklistLeft={[
        { id: 'sessions', label: 'Review upcoming sessions' },
        { id: 'updates', label: 'Check student updates' },
        { id: 'notes', label: 'Send tutor follow-up' },
      ]}
      checklistRight={[
        { id: 'billing', label: 'Review billing summary' },
        { id: 'goals', label: 'Track weekly goals' },
        { id: 'resources', label: 'Review shared resources' },
      ]}
      leftTitle="Student Network"
      leftContent={
        <div className="space-y-2">
          {(dashboard?.parentStudentIds || []).length === 0 ? (
            <p className="text-sm text-main-grey-300">No linked students yet.</p>
          ) : (
            dashboard.parentStudentIds.map((id) => (
              <div key={id} className="rounded-md border border-parent-100 px-3 py-2 text-sm text-main-grey-400">
                {id}
              </div>
            ))
          )}
        </div>
      }
      rightTitle="Org Snapshot"
      rightContent={
        <div className="space-y-3">
          <div className="rounded-lg border-2 border-parent-100 p-3">
            <p className="text-xs uppercase text-main-grey-300">Parents</p>
            <p className="text-xl font-semibold text-parent-300">{dashboard?.membersByRole?.parent || 0}</p>
          </div>
          <div className="rounded-lg border-2 border-parent-100 p-3">
            <p className="text-xs uppercase text-main-grey-300">Students</p>
            <p className="text-xl font-semibold text-parent-300">{dashboard?.membersByRole?.student || 0}</p>
          </div>
        </div>
      }
    />
  )
}

export default ParentDashboard