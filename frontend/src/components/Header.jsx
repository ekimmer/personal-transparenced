import { useUser } from "../contexts/UserContext"

// Pre-load Profile icon
const iconModules = import.meta.glob('../assets/layouticons/*.{png,jpg,jpeg,svg}', { 
  eager: true,
  import: 'default'
})

const getIconPath = (iconName) => {
  if (!iconName) return null
  const iconKey = `../assets/layouticons/${iconName}`
  return iconModules[iconKey] || null
}

// Helper to capitalize role name
const capitalizeRole = (role) => {
  if (!role || role === 'unsigned') return ''
  return role.charAt(0).toUpperCase() + role.slice(1)
}

export const Header = ({ title, companyName }) => {
    const { role } = useUser()
    const profileIconPath = getIconPath('Profile.svg')
    const displayText = companyName || "TransparencEd Tutor Insight Engine"
    const roleLabel = capitalizeRole(role)

    return (
        <header className="bg-[#EFF3F8] border-b border-gray-300 px-6 h-16 flex items-center justify-between shadow-sm select-none">
            <h1 className="text-lg font-semibold text-gray-800 tracking-tight">
                {displayText}
            </h1>

            {/* Right side - Role label and Profile icon */}
            <div className="flex items-center gap-6 mr-6">
                {/* Role label */}
                {roleLabel && (
                    <span className="px-3 py-1.5 text-sm font-medium text-white bg-[#59528C] rounded-2xl">
                        {roleLabel}
                    </span>
                )}

                {/* Profile icon */}
                {profileIconPath ? (
                    <img
                        src={profileIconPath}
                        alt="Profile"
                        className="w-6 h-6 object-contain"
                    />
                ) : (
                    <div className="w-6 h-6 bg-gray-300 rounded flex items-center justify-center text-gray-500 text-xs">
                        P
                    </div>
                )}
            </div>
        </header>
    )
}