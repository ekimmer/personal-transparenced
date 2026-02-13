import React from 'react'
import CustomCalendar from '../../components/calendar/Calendar'
import RoleWorkspace from '../../components/role/RoleWorkspace'

const StudentCalendar = () => {
  return (
    <RoleWorkspace
      role="student"
      title="Student Calendar"
      subtitle="See classes, sessions, and study blocks"
      quickActions={[
        { label: 'Dashboard', route: '/student/dashboard' },
        { label: 'Jobs', route: '/student/jobs' },
        { label: 'Reports', route: '/student/reports' },
        { label: 'Settings', route: '/student/settings' },
        { label: 'Calendar', route: '/student/calendar' },
      ]}
      checklistLeft={[
        { id: 'week', label: 'Review this week schedule' },
        { id: 'prep', label: 'Prepare for tomorrow session' },
        { id: 'blocks', label: 'Protect study blocks' },
      ]}
      checklistRight={[
        { id: 'attendance', label: 'Track attendance habits' },
        { id: 'goals', label: 'Align sessions to goals' },
        { id: 'balance', label: 'Balance workload' },
      ]}
      leftTitle="Calendar"
      leftContent={<CustomCalendar role="student" />}
      rightTitle="Calendar Tips"
      rightContent={
        <div className="space-y-2 text-sm text-main-grey-300">
          <p>Schedule short review blocks after each session.</p>
          <p>Front-load hard subjects earlier in the week.</p>
        </div>
      }
    />
  )
}

export default StudentCalendar