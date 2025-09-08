import { useState, useEffect, useRef } from "react"
import { UserCog, ChevronUp, ChevronDown } from "lucide-react" // icons
import { useUser } from "../contexts/UserContext"
import { useNavigate } from "react-router-dom"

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
  const { role: userRole, changeRole } = useUser();
  const ref = useRef(null)
  const navigate = useNavigate()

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
    if(role!==userRole) {
      changeRole(role)
      navigate(role === 'unsigned' ? '/' : `/${role}/dashboard`)
    }
    setOpen(false);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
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
              onClick={() => {
                editRole(ROLES[role])
                setOpen(false)
              }}
              className="block w-full px-4 py-2 text-sm text-left hover:bg-gray-100 transition"
            >
              {role}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}