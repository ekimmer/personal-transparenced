import { NavLink, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'

// Pre-load all icons from assets/layouticons using Vite's glob import
// This allows dynamic icon loading while maintaining Vite's optimization
const iconModules = import.meta.glob('../assets/layouticons/*.{png,jpg,jpeg,svg}', { 
  eager: true,
  import: 'default'
})

/**
 * Helper function to get icon path
 * @param {string} iconName - Name of the icon file (e.g., 'Placeholder.svg' or 'Home.png')
 * @returns {string|null} - Path to the icon or null if not found
 */
const getIconPath = (iconName) => {
  if (!iconName) return null
  
  // Try to find the icon in the pre-loaded modules
  // The glob pattern creates keys like '../assets/layouticons/Placeholder.svg'
  // Supports PNG, JPG, JPEG, and SVG formats
  const iconKey = `../assets/layouticons/${iconName}`
  const iconModule = iconModules[iconKey]
  
  if (iconModule) {
    return iconModule
  }
  
  // Fallback: log warning if icon not found
  console.warn(`Icon "${iconName}" not found. Make sure it exists in src/assets/layouticons/`)
  return null
}

export default function Sidebar({ items, companyIcon = 'Placeholder.svg', onSelectionChange }) {
  const location = useLocation()
  const [selectedItem, setSelectedItem] = useState(null)

  const companyIconPath = getIconPath(companyIcon)

  // Track selected item based on current route
  useEffect(() => {
    let newSelectedItem = null
    
    // Find the item that matches the current route
    for (const [key, item] of Object.entries(items)) {
      if (item.to && location.pathname === item.to) {
        newSelectedItem = key
        break
      }
    }
    
    // If no exact match, check for partial matches (for nested routes)
    if (!newSelectedItem) {
      for (const [key, item] of Object.entries(items)) {
        if (item.to && location.pathname.startsWith(item.to)) {
          newSelectedItem = key
          break
        }
      }
    }
    
    setSelectedItem(newSelectedItem)
    
    // Notify parent component of selection change
    if (onSelectionChange && typeof onSelectionChange === 'function') {
      onSelectionChange(newSelectedItem, newSelectedItem ? items[newSelectedItem] : null)
    }
  }, [location.pathname, items, onSelectionChange])

  return (
    <aside className="w-20 min-h-screen bg-[#DDE4ED] border-r border-gray-300 flex flex-col">
      {/* Navigation - Icons Only */}
      <nav className="flex flex-col items-center py-4 gap-6">
        {/* Company Logo - First item, no route */}
        <div className="flex items-center justify-center p-2 select-none">
          {companyIconPath ? (
            <img
              src={companyIconPath}
              alt="Company Logo"
              className="object-contain"
            />
          ) : (
            <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-xs">
              Logo
            </div>
          )}
        </div>

        {/* Navigation Icons - All same size, all navigate to routes */}
        {Object.entries(items).map(([key, item]) => {
          // Skip items without routes (only show navigable items)
          if (!item.to) return null

          const iconPath = item.icon ? getIconPath(item.icon) : null
          const isSelected = selectedItem === key
          const isActiveRoute = location.pathname === item.to || location.pathname.startsWith(item.to)
          const isSelectedState = isSelected || isActiveRoute

          return (
            <NavLink
              key={key}
              to={item.to}
              className={({ isActive }) => {
                const active = isActive || isSelectedState
                return `flex items-center justify-center p-2 rounded-lg transition-all select-none
                 ${active 
                   ? 'bg-[#322C5D] shadow-md scale-110' 
                   : 'hover:bg-white/50 hover:scale-105'
                 }`
              }}
              title={item.label || key}
            >
              {iconPath ? (
                <img
                  src={iconPath}
                  alt={item.label || key}
                  className={`object-contain max-w-[20px] max-h-[20px] ${isSelectedState ? 'brightness-0 invert' : ''}`}
                />
              ) : (
                <div className={`w-8 h-8 bg-gray-300 rounded flex items-center justify-center text-xs ${isSelectedState ? 'bg-gray-500 text-white' : 'text-gray-500'}`}>
                  ?
                </div>
              )}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}
