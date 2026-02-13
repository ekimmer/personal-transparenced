import React from 'react'
import CRM from '../../components/CRM'
import RoleWorkspace from '../../components/role/RoleWorkspace'

const TutorCRM = () => {
  return (
    <RoleWorkspace
      role="tutor"
      title="Tutor CRM"
      subtitle="Manage pipeline, students, and outreach"
      quickActions={[
        { label: 'Dashboard', route: '/tutor/dashboard' },
        { label: 'Calendar', route: '/tutor/calendar' },
        { label: 'Reports', route: '/tutor/reports' },
        { label: 'Resources', route: '/tutor/resources' },
        { label: 'Settings', route: '/tutor/settings' },
      ]}
      checklistLeft={[
        { id: 'new-leads', label: 'Review new leads' },
        { id: 'responses', label: 'Respond to open messages' },
        { id: 'handoffs', label: 'Update student notes' },
      ]}
      checklistRight={[
        { id: 'pipeline', label: 'Clean stale opportunities' },
        { id: 'parents', label: 'Parent check-ins' },
        { id: 'retention', label: 'Track retention risk' },
      ]}
      leftTitle="CRM Workspace"
      leftContent={<CRM />}
      rightTitle="CRM Focus"
      rightContent={
        <div className="space-y-2 text-sm text-main-grey-300">
          <p>Prioritize active students and high-risk follow-ups first.</p>
          <p>Keep communications synced after each session.</p>
        </div>
      }
    />
  )
}

export default TutorCRM