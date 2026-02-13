import React, { useEffect, useMemo, useState } from 'react'
import { loadRoleDashboardData } from '../../services/roleDashboardService'
import { listOrgSessions, normalizeSessionForCalendar } from '../../services/sessionService'
import { adminStyles } from '../../styles/adminStyles'
import { ExportDataButton } from '../../components/admin/AdminIcons'
import { AdminDropdown } from '../../components/admin'
import ScheduleIcon from '../../assets/layouticons/Schedule.svg'
import UpcomingSessionCard from '../../components/admin/calendar/UpcomingSessionCard'
import WeeklyScheduleGrid from '../../components/admin/calendar/WeeklyScheduleGrid'

function AdminCalendar() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [dashboard, setDashboard] = useState(null)
  const [sessions, setSessions] = useState([])
  const [selectedTopTab, setSelectedTopTab] = useState('TUTUROING SCHEDULES')
  const [viewMode, setViewMode] = useState('weekly')
  const [studentFilter, setStudentFilter] = useState('all')
  const [tutorFilter, setTutorFilter] = useState('all')
  const [isViewOpen, setIsViewOpen] = useState(false)
  const [isStudentOpen, setIsStudentOpen] = useState(false)
  const [isTutorOpen, setIsTutorOpen] = useState(false)

  useEffect(() => {
    let cancelled = false
    const load = async () => {
      try {
        setLoading(true)
        const data = await loadRoleDashboardData()
        if (!cancelled) setDashboard(data)
      } catch (e) {
        if (!cancelled) setError(e?.message || 'Failed to load calendar data')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const onClickOutside = (event) => {
      if (isViewOpen && !event.target.closest('.view-dropdown-container')) setIsViewOpen(false)
      if (isStudentOpen && !event.target.closest('.student-dropdown-container')) setIsStudentOpen(false)
      if (isTutorOpen && !event.target.closest('.tutor-dropdown-container')) setIsTutorOpen(false)
    }
    if (isViewOpen || isStudentOpen || isTutorOpen) {
      document.addEventListener('mousedown', onClickOutside)
      return () => document.removeEventListener('mousedown', onClickOutside)
    }
  }, [isViewOpen, isStudentOpen, isTutorOpen])

  useEffect(() => {
    let cancelled = false
    const loadSessions = async () => {
      try {
        if (!dashboard?.orgId) {
          if (!cancelled) setSessions([])
          return
        }
        const apiSessions = await listOrgSessions({
          orgId: dashboard.orgId,
          mineOnly: selectedTopTab === 'MY SESSIONS',
          studentUserId: studentFilter,
          tutorUserId: tutorFilter,
        })
        if (!cancelled) setSessions(apiSessions)
      } catch (e) {
        if (!cancelled) setError(e?.message || 'Failed to load sessions')
      }
    }
    loadSessions()
    return () => {
      cancelled = true
    }
  }, [dashboard?.orgId, selectedTopTab, studentFilter, tutorFilter])

  const normalizedSessions = useMemo(
    () => (sessions || []).map((s, idx) => normalizeSessionForCalendar(s, idx)),
    [sessions],
  )

  const studentOptions = useMemo(() => {
    const seen = new Set()
    const dynamic = normalizedSessions
      .filter((s) => s.studentFilterId && s.studentName)
      .filter((s) => {
        if (seen.has(s.studentFilterId)) return false
        seen.add(s.studentFilterId)
        return true
      })
      .map((s) => ({ value: s.studentFilterId, label: s.studentName }))
    return [{ value: 'all', label: `All Students (${dynamic.length})` }, ...dynamic]
  }, [normalizedSessions])

  const tutorOptions = useMemo(() => {
    const seen = new Set()
    const dynamic = normalizedSessions
      .filter((s) => s.tutorFilterId && s.tutorName)
      .filter((s) => {
        if (seen.has(s.tutorFilterId)) return false
        seen.add(s.tutorFilterId)
        return true
      })
      .map((s) => ({ value: s.tutorFilterId, label: s.tutorName }))
    return [{ value: 'all', label: `All Tutors (${dynamic.length})` }, ...dynamic]
  }, [normalizedSessions])

  useEffect(() => {
    if (studentFilter !== 'all' && !studentOptions.some((opt) => opt.value === studentFilter)) {
      setStudentFilter('all')
    }
    if (tutorFilter !== 'all' && !tutorOptions.some((opt) => opt.value === tutorFilter)) {
      setTutorFilter('all')
    }
  }, [studentFilter, tutorFilter, studentOptions, tutorOptions])

  const scheduleSessions = useMemo(
    () =>
      normalizedSessions
        .filter((s) => studentFilter === 'all' || s.studentFilterId === studentFilter)
        .filter((s) => tutorFilter === 'all' || s.tutorFilterId === tutorFilter),
    [normalizedSessions, studentFilter, tutorFilter],
  )

  const upcomingCards = useMemo(
    () =>
      scheduleSessions
        .slice()
        .sort((a, b) => a.startsAtMs - b.startsAtMs)
        .slice(0, 8),
    [scheduleSessions],
  )

  if (loading) return <div className="p-6 text-gray-600">Loading calendar...</div>
  if (error) return <div className="p-6 text-red-700">{error}</div>

  return (
    <div className={adminStyles.pageContainer}>
      <div className={adminStyles.contentContainer}>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-6">
            {['TUTUROING SCHEDULES', 'MY SESSIONS'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedTopTab(tab)}
                className={`font-medium transition-colors cursor-pointer text-lg ${
                  selectedTopTab === tab
                    ? 'text-admin-300 underline decoration-2 underline-offset-2'
                    : 'text-admin-200'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <ExportDataButton />
        </div>

        <div className="mb-4">
          <h2 className="text-lg font-semibold text-admin-300 uppercase">UPCOMING SESSIONS</h2>
        </div>

        <div className="mb-12 overflow-x-auto">
          <div className="flex min-w-max gap-4 pr-2">
            {upcomingCards.map((card, index) => (
              <UpcomingSessionCard
                key={card.id}
                index={index}
                courseName={card.courseName}
                studentName={card.studentName}
                tutorName={card.tutorName}
              />
            ))}
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-admin-300 uppercase">
            {selectedTopTab === 'MY SESSIONS' ? 'MY SESSIONS' : 'TUTORING SCHEDULES'}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="flex items-center gap-2 px-4 py-2 bg-admin-400 text-white rounded-xl hover:opacity-90 transition-opacity"
            >
              <img src={ScheduleIcon} alt="Schedule" className="w-4 h-4 brightness-0 invert" />
              <span className="text-sm font-medium">Schedule a Session</span>
            </button>

            <AdminDropdown
              value={viewMode}
              options={[
                { value: 'weekly', label: 'Weekly' },
                { value: 'monthly', label: 'Monthly' },
              ]}
              onChange={setViewMode}
              containerClass="view-dropdown-container"
              isOpen={isViewOpen}
              onToggle={() => setIsViewOpen(!isViewOpen)}
              minWidth="140px"
            />

            <AdminDropdown
              value={studentFilter}
              options={studentOptions}
              onChange={setStudentFilter}
              containerClass="student-dropdown-container"
              isOpen={isStudentOpen}
              onToggle={() => setIsStudentOpen(!isStudentOpen)}
              minWidth="170px"
            />

            <AdminDropdown
              value={tutorFilter}
              options={tutorOptions}
              onChange={setTutorFilter}
              containerClass="tutor-dropdown-container"
              isOpen={isTutorOpen}
              onToggle={() => setIsTutorOpen(!isTutorOpen)}
              minWidth="160px"
            />
          </div>
        </div>

        <WeeklyScheduleGrid sessions={scheduleSessions} />
      </div>
    </div>
  )
}

export default AdminCalendar