import { admin_sidebar } from '../../constants/navigation'
import Sidebar from '../../components/Sidebar'
import { Outlet, useLocation } from "react-router-dom"
import { Bell, Search } from "lucide-react"

function AdminLayout() {
  const location = useLocation()

  const routeTitles = {
    '/dashboard': 'Dashboard',
    '/people': 'People',
    '/reports': 'Reports & Analytics',
    '/growthplaybook': 'Growth Playbook',
    '/system': 'System',
    '/tutors': 'Tutors',
    '/students': 'Students'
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
        <header className="bg-white border-b px-6 h-16 flex items-center justify-between shadow-sm">
          <h1 className="text-lg font-semibold text-gray-800 tracking-tight">
            {title}
          </h1>

          {/* Right side actions */}
          <div className="flex items-center gap-6">
            {/* Colored issue circles */}
            <div className="flex items-center gap-3 select-none">
              <div
                className="w-8 h-8 flex items-center justify-center rounded-full 
                          bg-red-500 text-white text-sm font-semibold 
                          transition-transform duration-200 ease-out hover:scale-125"
              >
                {issueCounts.red}
              </div>

              <div
                className="w-8 h-8 flex items-center justify-center rounded-full 
                          bg-blue-500 text-white text-sm font-semibold 
                          transition-transform duration-200 ease-out hover:scale-125"
              >
                {issueCounts.blue}
              </div>

              <div
                className="w-8 h-8 flex items-center justify-center rounded-full 
                          bg-green-500 text-white text-sm font-semibold 
                          transition-transform duration-200 ease-out hover:scale-125"
              >
                {issueCounts.green}
              </div>
            </div>

            {/* Search */}
            <div className="relative hidden md:block">
              <Search className="absolute left-2 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-8 pr-3 py-1.5 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Notifications */}
            <button className="p-2 rounded-full hover:bg-gray-100">
              <Bell className="w-5 h-5 text-gray-600" />
            </button>

            {/* User avatar */}
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center font-medium text-sm text-gray-700 select-none">
              WS
            </div>
          </div>
        </header>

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
