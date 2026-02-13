import React from 'react'
import CustomCalendar from '../../components/calendar/Calendar'
import RoleWorkspace from '../../components/role/RoleWorkspace'

const TutorCalendar = () => {
  return (
    <RoleWorkspace
      role="tutor"
      title="Tutor Calendar"
      subtitle="Plan sessions and monitor weekly load"
      quickActions={[
        { label: 'Dashboard', route: '/tutor/dashboard' },
        { label: 'CRM', route: '/tutor/crm' },
        { label: 'Reports', route: '/tutor/reports' },
        { label: 'Resources', route: '/tutor/resources' },
        { label: 'Settings', route: '/tutor/settings' },
      ]}
      checklistLeft={[
        { id: 'today', label: 'Confirm today sessions' },
        { id: 'prep', label: 'Prep student materials' },
        { id: 'followup', label: 'Schedule follow-ups' },
      ]}
      checklistRight={[
        { id: 'availability', label: 'Update availability' },
        { id: 'conflicts', label: 'Resolve conflicts' },
        { id: 'capacity', label: 'Balance session load' },
      ]}
      leftTitle="Calendar"
      leftContent={<CustomCalendar role="tutor" />}
      rightTitle="Tips"
      rightContent={
        <div className="space-y-2 text-sm text-main-grey-300">
          <p>Use consistent session blocks for each student.</p>
          <p>Leave 10 minute buffers for notes and transitions.</p>
          <p>Group similar subject sessions for prep efficiency.</p>
        </div>
      }
    />
  )
}

export default TutorCalendar