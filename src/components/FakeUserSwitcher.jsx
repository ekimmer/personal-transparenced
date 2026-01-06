/**
 * Fake User Switcher Component
 * Allows switching between fake users for development
 * Only visible in development mode
 */

import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useUser } from '../contexts/UserContext'
import { 
  getCurrentFakeUserRole, 
  setCurrentFakeUserRole, 
  isFakeUserModeEnabled,
  setFakeUserMode,
  getAllFakeUsers
} from '../services/fakeUserService'

const isDevelopment = () => {
  return window.location.hostname === 'localhost' || 
         window.location.hostname === '127.0.0.1' ||
         import.meta.env.DEV;
};

export default function FakeUserSwitcher() {
  const { user } = useUser()
  const [open, setOpen] = useState(false)
  const [enabled, setEnabled] = useState(isFakeUserModeEnabled())
  const { setFakeUser } = useAuth()
  const { changeRole } = useUser()
  const fakeUsers = getAllFakeUsers()
  
  // Get current role - check both fakeUserRole and RoleSwitcher saved role
  const savedRoleFromSwitcher = user?.id 
    ? localStorage.getItem(user.id) 
    : localStorage.getItem('local')
  const currentRole = getCurrentFakeUserRole(user?.id) || savedRoleFromSwitcher || 'admin'

  // Only show in development
  if (!isDevelopment()) {
    return null
  }

  const handleToggle = () => {
    const newEnabled = !enabled
    setEnabled(newEnabled)
    setFakeUserMode(newEnabled)
    
    if (newEnabled) {
      // Enable fake user mode - set default role
      const role = currentRole || 'admin'
      setCurrentFakeUserRole(role)
      setFakeUser(fakeUsers[role])
      changeRole(role)
    } else {
      // Disable fake user mode - clear fake user
      setFakeUser(null)
      changeRole('unsigned')
    }
  }

  const handleRoleChange = (role) => {
    setCurrentFakeUserRole(role)
    setFakeUser(fakeUsers[role])
    changeRole(role)
    setOpen(false)
  }

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <div className="bg-white rounded-lg shadow-lg border border-gray-300 p-4 min-w-[280px]">
        {/* Toggle */}
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-gray-700">
            Fake User Mode
          </label>
          <button
            onClick={handleToggle}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              enabled ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                enabled ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Role Selector */}
        {enabled && (
          <div className="space-y-2">
            <p className="text-xs text-gray-600 mb-2">Switch Role:</p>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(fakeUsers).map(([role, user]) => (
                <button
                  key={role}
                  onClick={() => handleRoleChange(role)}
                  className={`px-3 py-2 text-sm rounded-md transition-colors ${
                    currentRole === role
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {user.firstName} ({role})
                </button>
              ))}
            </div>
            <div className="mt-2 pt-2 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Current: <strong>{fakeUsers[currentRole]?.firstName} {fakeUsers[currentRole]?.lastName}</strong>
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {fakeUsers[currentRole]?.email}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

