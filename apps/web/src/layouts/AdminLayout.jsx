import { admin_sidebar } from '../constants/navigation'
import Sidebar from '../components/Sidebar'
import { Header } from '../components/Header'
import { Outlet, useLocation } from "react-router-dom"

function AdminLayout() {
  const location = useLocation()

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

  const title = routeTitles[location.pathname] || 'Admin Dashboard'

  // Placeholder issue counts (later you can wire to real data)
  const issueCounts = {
    red: 3,
    blue: 7,
    green: 12,
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <Sidebar items={admin_sidebar} />

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Header 
          title={title}
          issues={issueCounts}
        />

        {/* Content area */}
        <section className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </section>
      </main>
    </div>
  )
}

export default AdminLayout
