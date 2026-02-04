import { parent_sidebar } from '../constants/navigation'
import AppLayout from './AppLayout'

function ParentLayout() {
  const routeTitles = {
    '/parent/dashboard': 'Dashboard',
    '/parent/students': 'My Students',
    '/parent/billings': 'Billings & Packages',
    '/parent/resources': 'Resources',
    '/parent/settings': 'Settings & Account',
  }

  return (
    <AppLayout
      sidebarItems={parent_sidebar}
      routeTitles={routeTitles}
      defaultTitle="Parent Dashboard"
    />
  )
}

export default ParentLayout