import { student_sidebar } from '../../constants/navigation'
import Sidebar from '../../components/Sidebar'
import { Outlet } from "react-router-dom"

import { useLocation } from 'react-router-dom'

function StudentLayout() {
  const location = useLocation()

  // Option 1: derive title from route path (simple example)
  const routeTitles = {
    '/dashboard': 'Dashboard',
    '/jobs': 'Jobs',
    '/calendar': 'Calendar',
    '/reports': 'Reports & Progress',
    '/settings': 'Settings'
  }

  const title = routeTitles[location.pathname] || 'Student Dashboard'

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar items={student_sidebar} />

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <header className="bg-white border-b shadow px-6 py-4 flex items-center select-none">
          <h1 className="text-xl font-semibold text-blue-700">{title}</h1>
        </header>

        {/* Content area with scroll */}
        <section className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </section>
      </main>
    </div>
  )
}

export default StudentLayout