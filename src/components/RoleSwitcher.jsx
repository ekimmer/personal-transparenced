import { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { UserCog, ChevronUp, ChevronDown } from "lucide-react" // icons
import { useUser } from "../contexts/UserContext"
import { ROUTE_CONFIG } from "../routes/config"

const ROLES = {
  'unsigned': 'unsigned',
  'parent': 'parent',
  'tutor': 'tutor',
  'admin': 'admin',
  'student': 'student'
}

export default function RoleSwitcher({}) {
  const [open, setOpen] = useState(false)
  const roles = Object.keys(ROLES)
  const { role: userRole, changeRole, user, isDevops } = useUser();
  const navigate = useNavigate()
  const ref = useRef(null)

  // Only show in development/devops mode
  if (!isDevops) {
    return null
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const editRole = (role) => {
    if(role !== userRole) {
      // Save role to localStorage (same key that UserContext uses)
      const userId = user?.id || 'local'
      localStorage.setItem(userId, role)
      
      // Also save for fake user system
      if (role !== 'unsigned' && ['admin', 'parent', 'tutor', 'student'].includes(role)) {
        // Enable fake user mode and set role
        localStorage.setItem('useFakeUsers', 'true')
        localStorage.setItem('fakeUserRole', role)
      }
      
      // Change role in context first (this will update state immediately)
      changeRole(role)
      
      // Get dashboard route for the new role
      let dashboardPath = '/'
      if (role !== 'unsigned') {
        const roleRoutes = ROUTE_CONFIG[role]
        if (roleRoutes && roleRoutes.dashboard) {
          dashboardPath = roleRoutes.dashboard.path
        } else {
          // Fallback to pattern if route doesn't exist
          dashboardPath = `/${role}/dashboard`
        }
      }
      
      // Navigate using React Router (no page reload, faster)
      // Use a small delay to ensure state has updated
      setTimeout(() => {
        navigate(dashboardPath, { replace: true })
      }, 10)
    }
    setOpen(false);
  }

  return (
    <div ref={ref} className="fixed bottom-4 right-4 z-50">
      {/* Floating button */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 px-3 py-2 rounded-full 
                   bg-blue-600 text-white shadow-lg hover:bg-blue-700 
                   transition select-none"
      >
        <UserCog className="w-5 h-5" />
        <span className="text-sm font-medium">Switch Role</span>
        {open ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute bottom-12 right-0 bg-white border shadow-lg rounded-md w-40 overflow-hidden">
          {roles.map((role) => (
            <button
              key={role}
              onClick={() => editRole(ROLES[role])}
              className={`block w-full px-4 py-2 text-sm text-left hover:bg-gray-100 transition ${
                userRole === ROLES[role] ? 'bg-blue-50 font-medium' : ''
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}