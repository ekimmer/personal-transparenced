import { student_sidebar } from '../constants/navigation'
import { Header } from '../components/Header'
import Sidebar from '../components/Sidebar'
import { Outlet } from "react-router-dom"

import { useLocation } from 'react-router-dom'

function StudentLayout() {
  const location = useLocation()

  // Option 1: derive title from route path (simple example)
  const routeTitles = {
    '/student/dashboard': 'Dashboard',
    '/student/calendar': 'Calendar',
    '/student/reports': 'Reports & Progress',
    '/student/settings': 'Settings'
  }

  const title = routeTitles[location.pathname] || 'Student Dashboard'

  const issueCounts = {
    red: 3,
    blue: 7,
    green: 12,
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar items={student_sidebar} />

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Header 
          title={title}
          issues={issueCounts}
        />

        {/* Content area with scroll */}
        <section className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </section>
      </main>
    </div>
  )
}

export default StudentLayout