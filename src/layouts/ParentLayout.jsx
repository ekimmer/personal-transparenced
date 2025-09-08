import { parent_sidebar } from '../constants/navigation'
import Sidebar from '../components/Sidebar'
import { Header } from '../components/Header'
import { Outlet } from "react-router-dom"

import { useLocation } from 'react-router-dom'

function ParentLayout() {
  const location = useLocation()

  // Option 1: derive title from route path (simple example)
  const routeTitles = {
    '/parent/dashboard': 'Dashboard',
    '/parent/students': 'My Students',
    '/parent/billings': 'Billings & Packages',
    '/parent/resources': 'Resources',
    '/parent/settings': 'Settings & Account',
  }

  const title = routeTitles[location.pathname] || 'Parent Dashboard'

  const issueCounts = {
    red: 3,
    blue: 7,
    green: 12,
  }

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar items={parent_sidebar} />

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

export default ParentLayout