import { NavLink, useLocation } from 'react-router-dom'
import { Home, Calendar, Users, FileText, ChevronDown, ChevronRight } from "lucide-react"
import { useState, useEffect } from 'react'

export default function Sidebar({ items }) {
  const location = useLocation()
  const [openMenus, setOpenMenus] = useState(() => {
    // Initialize state from localStorage if available
    const saved = localStorage.getItem('sidebar-open-menus')
    return saved ? JSON.parse(saved) : {}
  })
  const [parent, setParent] = useState(null)

  useEffect(() => {
    // Save openMenus to localStorage whenever it changes
    localStorage.setItem('sidebar-open-menus', JSON.stringify(openMenus))
  }, [openMenus])



  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <aside className="w-56 min-h-screen bg-white border-r border-gray-300 flex flex-col">
      {/* Header / Logo */}
      <div className="h-20 flex items-center justify-center border-b border-gray-300 select-none">
        <img
          src="/Icon3.png"
          alt="Logo"
          className="w-12 h-12 object-contain"
        />
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col mt-12 text-sm font-medium text-gray-600">
        {Object.entries(items).map(([key, item]) => {
          const hasDropdown = !!item.dropdown
          const isOpen = openMenus[key]

          // Dropdown parent
          if (hasDropdown) {
            return (
              <div key={key} className="border-b border-gray-200">
                <button
                  onClick={() => toggleMenu(key)}
                  className="w-full flex items-center justify-between px-5 py-3 hover:bg-gray-50 hover:text-gray-900 transition-colors select-none"
                >
                  <span>{key}</span>
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>

                {/* Dropdown links */}
                <div
                  className={`flex flex-col overflow-hidden transition-all duration-200 ${
                    isOpen ? 'max-h-40' : 'max-h-0'
                  }`}
                >
                  {Object.entries(item.dropdown).map(([subKey, subItem]) => (
                    <NavLink
                      key={subKey}
                      to={subItem.to}
                      className={({ isActive }) =>
                        `pl-10 pr-4 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 select-none
                        ${isActive ? 'bg-gray-100 text-gray-900 font-semibold select-none' : 'select-none'}`
                      }
                    >
                      {subKey}
                    </NavLink>
                  ))}
                </div>
              </div>
            )
          }

          // Regular single link
          return (
            <NavLink
              key={key}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-4 px-5 py-3 border-b border-gray-200
                 hover:bg-gray-50 hover:text-gray-900 transition-colors select-none
                 ${isActive ? 'bg-gray-100 text-gray-900 font-semibold' : ''}`
              }
            >
              {item.icon && <item.icon className="w-5 h-5" />}
              {item.label || key}
            </NavLink>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-300 text-xs text-gray-400 select-none">
        © 2025 TransparencEd
      </div>
    </aside>
  )
}
