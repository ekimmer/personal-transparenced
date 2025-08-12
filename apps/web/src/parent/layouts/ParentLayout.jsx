import { parent_sidebar } from '../../constants/navigation'
import Sidebar from '../../components/Sidebar'
import { Outlet } from "react-router-dom"

import { useLocation } from 'react-router-dom'

function ParentLayout() {
  const location = useLocation()

  // Option 1: derive title from route path (simple example)
  const routeTitles = {
    '/dashboard': 'Dashboard',
    '/students': 'My Students',
    '/billings': 'Billings & Packages',
    '/resources': 'Resources',
    '/settings': 'Settings & Account',
  }

  const title = routeTitles[location.pathname] || 'Parent Dashboard'

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar items={parent_sidebar} />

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

export default ParentLayout