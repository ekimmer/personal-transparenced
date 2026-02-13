import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import { adminStyles } from '../../styles/adminStyles'

const AdminJobs = () => {
  const navigate = useNavigate()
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
        if (!cancelled) setError(e?.message || 'Failed to load jobs data')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const unassignedStudents = useMemo(() => {
    if (!dashboard) return []
    const assigned = new Set((dashboard.tutorStudentLinks || []).map((x) => x.student_user_id).filter(Boolean))
    return (dashboard.members || []).filter((m) => m.role === 'student' && !assigned.has(m.user_id))
  }, [dashboard])

  if (loading) return <div className="p-6 text-gray-600">Loading jobs...</div>
  if (error) return <div className="p-6 text-red-700">{error}</div>

  return (
    <div className={adminStyles.pageContainer}>
      <div className={adminStyles.contentContainer}>
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-semibold text-admin-300">JOBS</h1>
          <div className="flex items-center gap-6 select-none">
            <div className="flex items-center gap-2">
              <span className="text-main-grey-400 font-medium">Students</span>
              <div className="w-8 h-8 rounded-full bg-white border-2 border-admin-400 flex items-center justify-center">
                <span className="text-admin-400 text-sm font-semibold">{dashboard?.membersByRole?.student || 0}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-main-grey-400 font-medium">Unassigned</span>
              <div className="w-8 h-8 rounded-full bg-white border-2 border-admin-400 flex items-center justify-center">
                <span className="text-admin-400 text-sm font-semibold">{unassignedStudents.length}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-5 gap-8">
          {[
            { label: 'Dashboard', route: '/admin/dashboard' },
            { label: 'Calendar', route: '/admin/calendar' },
            { label: 'People', route: '/admin/people' },
            { label: 'Reports', route: '/admin/reports' },
            { label: 'Documents', route: '/admin/documents' },
          ].map((action) => (
            <button
              key={action.route}
              type="button"
              onClick={() => navigate(action.route)}
              className="flex flex-col items-center justify-center p-3 bg-[#E6E4F6] rounded-lg hover:shadow-md transition-all cursor-pointer select-none text-xs font-medium text-admin-400"
            >
              {action.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
          <div className="border-2 border-admin-100 rounded-lg p-4">
            <h2 className="text-sm font-semibold text-admin-300 mb-3">DAILY CHECKLIST</h2>
            <p className="text-sm text-main-grey-300">Review pending assignment actions.</p>
          </div>
          <div className="border-2 border-admin-100 rounded-lg p-4">
            <h2 className="text-sm font-semibold text-admin-300 mb-3">WEEKLY CHECKLIST</h2>
            <p className="text-sm text-main-grey-300">Resolve unassigned student workload.</p>
          </div>
        </div>

        <div className="border-t-2 border-admin-100 my-5" />

        <div className="rounded-lg border-2 border-admin-100 p-4">
          <h2 className="text-lg font-semibold text-admin-300 mb-3">Students Needing Tutor Assignment</h2>
          {unassignedStudents.length === 0 ? (
            <p className="text-sm text-main-grey-300">All current students have at least one tutor relationship.</p>
          ) : (
            <div className="space-y-2">
              {unassignedStudents.map((student) => (
                <div key={student.user_id} className="rounded-md border border-admin-100 px-3 py-2 text-sm text-main-grey-400">
                  {student.user_id}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminJobs