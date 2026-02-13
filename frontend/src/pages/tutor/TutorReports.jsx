import React, { useEffect, useMemo, useState } from 'react'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import RoleWorkspace from '../../components/role/RoleWorkspace'

const TutorReports = () => {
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

  const myStudentCount = useMemo(() => {
    if (!dashboard) return 0
    return dashboard.tutorStudentIds.length
  }, [dashboard])

  if (loading) return <div className="p-6 text-gray-600">Loading reports...</div>
  if (error) return <div className="p-6 text-red-700">{error}</div>

  return (
    <RoleWorkspace
      role="tutor"
      title="Tutor Reports"
      subtitle="Review outcomes and signal risk early"
      statBadges={[
        { label: 'My Students', value: myStudentCount },
        { label: 'Org Students', value: dashboard?.membersByRole?.student || 0 },
      ]}
      quickActions={[
        { label: 'Dashboard', route: '/tutor/dashboard' },
        { label: 'Calendar', route: '/tutor/calendar' },
        { label: 'CRM', route: '/tutor/crm' },
        { label: 'Resources', route: '/tutor/resources' },
        { label: 'Settings', route: '/tutor/settings' },
      ]}
      checklistLeft={[
        { id: 'attendance', label: 'Review attendance changes' },
        { id: 'progress', label: 'Check growth by student' },
        { id: 'alerts', label: 'Flag at-risk students' },
      ]}
      checklistRight={[
        { id: 'families', label: 'Share weekly highlights' },
        { id: 'goals', label: 'Adjust student goals' },
        { id: 'notes', label: 'Close open report notes' },
      ]}
      leftTitle="Linked Students"
      leftContent={
        myStudentCount === 0 ? (
          <p className="text-sm text-main-grey-300">No linked students yet.</p>
        ) : (
          <div className="space-y-2">
            {dashboard.tutorStudentIds.map((id) => (
              <div key={id} className="rounded-md border border-tutor-100 px-3 py-2 text-sm text-main-grey-400">
                {id}
              </div>
            ))}
          </div>
        )
      }
      rightTitle="Report Inputs"
      rightContent={
        <div className="space-y-3">
          <div className="rounded-lg border-2 border-tutor-100 p-3">
            <p className="text-xs uppercase text-main-grey-300">Relationships</p>
            <p className="text-xl font-semibold text-tutor-300">{dashboard?.relationships?.length || 0}</p>
          </div>
          <p className="text-sm text-main-grey-300">
            Reporting APIs can now attach here with no layout changes.
          </p>
        </div>
      }
    />
  )
}

export default TutorReports