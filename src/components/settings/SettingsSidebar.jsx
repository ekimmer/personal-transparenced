// SettingsSidebar.jsx
import { useAuth } from '../../contexts/AuthContext'

export default function SettingsSidebar({ role, active, onSelect }) {
  const roleSettings = {
    admin: ["Profile", "Notifications", "Billing", "System"],
    tutor: ["Profile", "Availability", "Notifications", "Payments"],
    student: ["Profile", "Notifications", "Learning"],
    parent: ["Profile", "Notifications", "Billing"],
  }

  const { logout } = useAuth();

  const options = roleSettings[role] || []

  return (
    <div className="flex flex-col h-full">
      {/* Account Settings */}
      <div className="p-4 border-b border-gray-300">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
          Account Settings
        </h2>
        <ul className="space-y-1">
          {options.map((opt) => (
            <li key={opt}>
              <button
                onClick={() => onSelect(opt.toLowerCase())}
                className={`w-full text-left px-3 py-2 rounded-md transition-colors
                  ${
                    active === opt.toLowerCase()
                      ? "bg-gray-100 text-gray-900 font-semibold"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom actions */}
      <div className="mt-auto p-4 space-y-1 border-t border-gray-300">
        <button
          onClick={() => onSelect("help")}
          className={`w-full text-left px-3 py-2 rounded-md transition-colors
            ${
              active === "help"
                ? "bg-gray-100 text-gray-900 font-semibold"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
        >
          Help
        </button>
        <button
          onClick={logout}
          className="w-full text-left px-3 py-2 rounded-md text-red-600 hover:bg-red-50"
        >
          Log Out
        </button>
      </div>
    </div>
  )
}
