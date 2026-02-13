import { useEffect, useState } from 'react'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import RoleWorkspace from '../../components/role/RoleWorkspace'

export default function ParentResources() {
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
        if (!cancelled) setError(e?.message || 'Failed to load resources')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  if (loading) return <div className="p-6 text-gray-600">Loading resources...</div>
  if (error) return <div className="p-6 text-red-700">{error}</div>

  return (
    <RoleWorkspace
      role="parent"
      title="Parent Resources"
      subtitle="Guides, documents, and study supports"
      statBadges={[
        { label: 'My Students', value: dashboard?.parentStudentIds?.length || 0 },
        { label: 'Org Tutors', value: dashboard?.membersByRole?.tutor || 0 },
      ]}
      quickActions={[
        { label: 'Dashboard', route: '/parent/dashboard' },
        { label: 'Students', route: '/parent/students' },
        { label: 'Billings', route: '/parent/billings' },
        { label: 'Settings', route: '/parent/settings' },
        { label: 'Resources', route: '/parent/resources' },
      ]}
      checklistLeft={[
        { id: 'download', label: 'Download weekly materials' },
        { id: 'review', label: 'Review session summaries' },
        { id: 'share', label: 'Share with student' },
      ]}
      checklistRight={[
        { id: 'archive', label: 'Archive outdated files' },
        { id: 'organize', label: 'Organize by subject' },
        { id: 'plan', label: 'Prepare next week set' },
      ]}
      leftTitle="Resource Hub"
      leftContent={
        <ul className="list-disc list-inside text-sm text-main-grey-300 space-y-1">
          <li>Upload and share worksheets</li>
          <li>Session recap attachments</li>
          <li>Parent guidance and study plans</li>
        </ul>
      }
      rightTitle="Coverage"
      rightContent={
        <div className="rounded-lg border-2 border-parent-100 p-3">
          <p className="text-xs uppercase text-main-grey-300">Org Students</p>
          <p className="text-xl font-semibold text-parent-300">{dashboard?.membersByRole?.student || 0}</p>
        </div>
      }
    />
  )
}
