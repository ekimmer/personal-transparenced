import { useState, useEffect } from 'react'
import { publicThemes, switchPublicTheme, getCurrentTheme } from '../constants/publicThemes'

const PublicThemeSwitcher = ({ className = "" }) => {
  const [currentTheme, setCurrentTheme] = useState(getCurrentTheme().name.toLowerCase())
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const theme = publicThemes[currentTheme]
    
    // Apply all theme colors to CSS variables
    document.documentElement.style.setProperty('--theme-primary', theme.primary)
    document.documentElement.style.setProperty('--theme-primary-hover', theme.primaryHover)
    document.documentElement.style.setProperty('--theme-primary-light', theme.primaryLight)
    document.documentElement.style.setProperty('--theme-primary-dark', theme.primaryDark)
    
    document.documentElement.style.setProperty('--theme-secondary', theme.secondary)
    document.documentElement.style.setProperty('--theme-secondary-hover', theme.secondaryHover)
    document.documentElement.style.setProperty('--theme-accent', theme.accent)
    document.documentElement.style.setProperty('--theme-accent-hover', theme.accentHover)
    
    document.documentElement.style.setProperty('--theme-hero-background', theme.heroBackground)
    document.documentElement.style.setProperty('--theme-navbar-background', theme.navbarBackground)
    document.documentElement.style.setProperty('--theme-section-background', theme.sectionBackground)
    
    document.documentElement.style.setProperty('--theme-text-primary', theme.textPrimary)
    document.documentElement.style.setProperty('--theme-text-secondary', theme.textSecondary)
    document.documentElement.style.setProperty('--theme-text-dark', theme.textDark)
    document.documentElement.style.setProperty('--theme-text-light', theme.textLight)
    
    document.documentElement.style.setProperty('--theme-surface', theme.surface)
    document.documentElement.style.setProperty('--theme-surface-hover', theme.surfaceHover)
    document.documentElement.style.setProperty('--theme-border', theme.border)
    document.documentElement.style.setProperty('--theme-border-hover', theme.borderHover)
  }, [currentTheme])

  const handleThemeChange = (themeName) => {
    setCurrentTheme(themeName)
    switchPublicTheme(themeName)
    setIsOpen(false)
  }

  const themes = Object.keys(publicThemes)

  return (
    <div className={`relative ${className}`}>
      {/* Theme Switcher Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-300 select-none"
      >
        <div 
          className="w-3 h-3 rounded-full"
          style={{ backgroundColor: publicThemes[currentTheme].primary }}
        />
        <span className="text-sm font-medium">{publicThemes[currentTheme].name}</span>
        <svg 
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Theme Options Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-48 bg-white/95 backdrop-blur-sm border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="p-2">
            <h3 className="text-sm font-semibold text-gray-700 mb-2 px-2">Test Themes</h3>
            {themes.map((themeName) => (
              <button
                key={themeName}
                onClick={() => handleThemeChange(themeName)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-all duration-200 select-none ${
                  currentTheme === themeName 
                    ? 'bg-blue-100 text-blue-900' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <div 
                  className="w-3 h-3 rounded-full border border-gray-300"
                  style={{ backgroundColor: publicThemes[themeName].primary }}
                />
                <span className="font-medium">{publicThemes[themeName].name}</span>
                {currentTheme === themeName && (
                  <svg className="w-4 h-4 text-blue-600 ml-auto" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default PublicThemeSwitcher
