import Sidebar from '../components/Sidebar'
import { Header } from '../components/Header'
import { Outlet, useLocation } from "react-router-dom"

function AppLayout({ 
  sidebarItems, 
  routeTitles, 
  defaultTitle, 
  issueCounts = { red: 3, blue: 7, green: 12 },
  bgColor = '',
  maxWidth = '',
  companyIcon = 'Placeholder.svg',
  companyName = null
}) {
  const location = useLocation()
  const title = routeTitles[location.pathname] || defaultTitle

  return (
    <div className={`flex h-screen ${bgColor}`}>
      {/* Sidebar */}
      <Sidebar items={sidebarItems} companyIcon={companyIcon} />

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar */}
        <Header 
          title={title}
          companyName={companyName}
        />

        {/* Content area */}
        <section className="flex-1 overflow-y-auto p-2">
          {maxWidth ? (
            <div className={maxWidth}>
              <Outlet />
            </div>
          ) : (
            <Outlet />
          )}
        </section>
      </main>
    </div>
  )
}

export default AppLayout

