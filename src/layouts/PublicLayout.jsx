// src/layouts/PublicLayout.jsx
import { useEffect } from 'react'
import PublicNavbar from '../components/PublicNavbar'
import { Outlet } from "react-router-dom"
import { useLocation } from "react-router-dom"
import { publicThemes, getCurrentTheme } from '../constants/publicThemes'

const utility_routes = [
  '/login',
  '/signup',
  '/forgot-password',
  '/confirm-email',
  '/setup-2fa',
]

export default function PublicLayout() {
  const location = useLocation()
  const isUtilityRoute = utility_routes.includes(location.pathname)
  
  // Initialize theme on layout mount - applies to all public pages
  useEffect(() => {
    const theme = getCurrentTheme()
    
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
  }, [])
  
  return (
    <>
      {!isUtilityRoute && <PublicNavbar />}
      <main className="">
        <Outlet />
      </main>
    </>
  )
}
