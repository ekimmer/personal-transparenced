import { tutor_sidebar } from '../constants/navigation'
import { Header } from '../components/Header'
import Sidebar from '../components/Sidebar'
import { Outlet } from "react-router-dom"

import { useLocation } from 'react-router-dom'

function TutorLayout() {
  const location = useLocation()

  // Option 1: derive title from route path (simple example)
  const routeTitles = {
    '/tutor/dashboard': 'Dashboard',
    '/tutor/calendar': 'Calendar',
    '/tutor/resources': 'Resources & Handbooks',
    '/tutor/reports': 'Reports',
    '/tutor/settings': 'Settings'
  }

  const title = routeTitles[location.pathname] || 'Tutor Dashboard'

  const issueCounts = {
    red: 3,
    blue: 7,
    green: 12,
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar items={tutor_sidebar} />

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Header 
          title={title}
          issues={issueCounts}
        />

        {/* Content area */}
        <section className="flex-1 overflow-y-auto p-6">
          <div className="max-w-10xl mx-auto">
            <Outlet />
          </div>
        </section>
      </main>
    </div>
  )
}

export default TutorLayout