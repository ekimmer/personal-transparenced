import React from 'react'
import Resources from '../../components/Resources'
import RoleWorkspace from '../../components/role/RoleWorkspace'

const TutorResources = () => {
  return (
    <RoleWorkspace
      role="tutor"
      title="Tutor Resources"
      subtitle="Content library, handbooks, and teaching aids"
      quickActions={[
        { label: 'Dashboard', route: '/tutor/dashboard' },
        { label: 'Calendar', route: '/tutor/calendar' },
        { label: 'CRM', route: '/tutor/crm' },
        { label: 'Reports', route: '/tutor/reports' },
        { label: 'Settings', route: '/tutor/settings' },
      ]}
      checklistLeft={[
        { id: 'upload', label: 'Upload new worksheets' },
        { id: 'tag', label: 'Tag by subject and level' },
        { id: 'share', label: 'Share with students' },
      ]}
      checklistRight={[
        { id: 'archive', label: 'Archive outdated files' },
        { id: 'review', label: 'Review usage trends' },
        { id: 'refresh', label: 'Refresh top materials' },
      ]}
      leftTitle="Resource Library"
      leftContent={<Resources />}
      rightTitle="Content Quality"
      rightContent={
        <div className="space-y-2 text-sm text-main-grey-300">
          <p>Keep one clear objective per worksheet.</p>
          <p>Store answer keys separately for tutor use.</p>
        </div>
      }
    />
  )
}

export default TutorResources