import { tutor_sidebar } from '../constants/navigation'
import AppLayout from './AppLayout'

function TutorLayout() {
  const routeTitles = {
    '/tutor/dashboard': 'Dashboard',
    '/tutor/calendar': 'Calendar',
    '/tutor/resources': 'Resources & Handbooks',
    '/tutor/reports': 'Reports',
    '/tutor/settings': 'Settings'
  }

  return (
    <AppLayout
      sidebarItems={tutor_sidebar}
      routeTitles={routeTitles}
      defaultTitle="Tutor Dashboard"
      bgColor="bg-gray-50"
      maxWidth="max-w-10xl mx-auto"
    />
  )
}

export default TutorLayout