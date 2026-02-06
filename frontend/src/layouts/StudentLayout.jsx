import { student_sidebar } from '../constants/navigation'
import AppLayout from './AppLayout'

function StudentLayout() {
  const routeTitles = {
    '/student/dashboard': 'Dashboard',
    '/student/calendar': 'Calendar',
    '/student/reports': 'Reports & Progress',
    '/student/settings': 'Settings'
  }

  return (
    <AppLayout
      sidebarItems={student_sidebar}
      routeTitles={routeTitles}
      defaultTitle="Student Dashboard"
    />
  )
}

export default StudentLayout