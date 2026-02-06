import { admin_sidebar } from '../constants/navigation'
import AppLayout from './AppLayout'

function AdminLayout() {
  const routeTitles = {
    '/admin/dashboard': 'Dashboard',
    '/admin/people': 'People',
    '/admin/reports': 'Reports & Analytics',
    '/admin/growthplaybook': 'Growth Playbook',
    '/admin/system': 'System',
    '/admin/tutors': 'Tutors',
    '/admin/students': 'Students',
    '/admin/settings': 'Settings'
  }

  return (
    <AppLayout
      sidebarItems={admin_sidebar}
      routeTitles={routeTitles}
      defaultTitle="Admin Dashboard"
      bgColor="bg-white"
    // maxWidth="max-w-7xl mx-auto"
    />
  )
}

export default AdminLayout
