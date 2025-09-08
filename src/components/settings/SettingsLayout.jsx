// SettingsLayout.jsx
import { useState } from "react"
import SettingsSidebar from "./SettingsSidebar"
import SettingsContent from "./SettingsContent"

import { useUser } from "../../contexts/UserContext"

export default function SettingsLayout({}) {
  const [active, setActive] = useState("profile")
  const { role } = useUser();

  return (
    <div className="max-w-5xl mt-10 mx-auto bg-white border border-gray-300 rounded-lg shadow-sm flex h-[60vh]">
      {/* Sidebar (left 35%) */}
      <div className="w-1/3 border-r border-gray-300">
        <SettingsSidebar role={role} active={active} onSelect={setActive} />
      </div>

      {/* Content (right 65%) */}
      <div className="flex-1 overflow-y-auto">
        <SettingsContent active={active} />
      </div>
    </div>
  )
}
