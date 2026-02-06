// Complete color schemes for public pages - customize all colors here
export const publicThemes = {
  ocean: {
    name: 'Ocean',
    // Primary colors
    primary: '#0ea5e9',
    primaryHover: '#0284c7',
    primaryLight: '#38bdf8',
    primaryDark: '#0369a1',
    
    // Secondary colors
    secondary: '#7c3aed',
    secondaryHover: '#6b21a8',
    accent: '#f97316',
    accentHover: '#ea580c',
    
    // Background colors
    heroBackground: 'linear-gradient(135deg, #0ea5e9 0%, #7c3aed 50%, #0c4a6e 100%)',
    navbarBackground: '#ffffff',
    sectionBackground: '#f0f9ff',
    
    // Text colors
    textPrimary: '#ffffff',
    textSecondary: '#e0f2fe',
    textDark: '#0c4a6e',
    textLight: '#64748b',
    
    // Surface colors
    surface: '#ffffff',
    surfaceHover: '#f8fafc',
    border: '#e2e8f0',
    borderHover: '#cbd5e1'
  },
  
  forest: {
    name: 'Forest',
    // Primary colors
    primary: '#22c55e',
    primaryHover: '#16a34a',
    primaryLight: '#4ade80',
    primaryDark: '#15803d',
    
    // Secondary colors
    secondary: '#059669',
    secondaryHover: '#047857',
    accent: '#f97316',
    accentHover: '#ea580c',
    
    // Background colors
    heroBackground: 'linear-gradient(135deg, #22c55e 0%, #16a34a 50%, #14532d 100%)',
    navbarBackground: '#ffffff',
    sectionBackground: '#f0fdf4',
    
    // Text colors
    textPrimary: '#ffffff',
    textSecondary: '#dcfce7',
    textDark: '#14532d',
    textLight: '#64748b',
    
    // Surface colors
    surface: '#ffffff',
    surfaceHover: '#f8fafc',
    border: '#e2e8f0',
    borderHover: '#cbd5e1'
  },
  
  sunset: {
    name: 'Sunset',
    // Primary colors
    primary: '#f97316',
    primaryHover: '#ea580c',
    primaryLight: '#fb923c',
    primaryDark: '#c2410c',
    
    // Secondary colors
    secondary: '#dc2626',
    secondaryHover: '#b91c1c',
    accent: '#0ea5e9',
    accentHover: '#0284c7',
    
    // Background colors
    heroBackground: 'linear-gradient(135deg, #f97316 0%, #ea580c 50%, #7c2d12 100%)',
    navbarBackground: '#ffffff',
    sectionBackground: '#fff7ed',
    
    // Text colors
    textPrimary: '#ffffff',
    textSecondary: '#ffedd5',
    textDark: '#7c2d12',
    textLight: '#64748b',
    
    // Surface colors
    surface: '#ffffff',
    surfaceHover: '#f8fafc',
    border: '#e2e8f0',
    borderHover: '#cbd5e1'
  },
  
  royal: {
    name: 'Royal',
    // Primary colors
    primary: '#a855f7',
    primaryHover: '#9333ea',
    primaryLight: '#c084fc',
    primaryDark: '#7c3aed',
    
    // Secondary colors
    secondary: '#7c3aed',
    secondaryHover: '#6b21a8',
    accent: '#f97316',
    accentHover: '#ea580c',
    
    // Background colors
    heroBackground: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 50%, #3b0764 100%)',
    navbarBackground: '#ffffff',
    sectionBackground: '#faf5ff',
    
    // Text colors
    textPrimary: '#ffffff',
    textSecondary: '#f3e8ff',
    textDark: '#3b0764',
    textLight: '#64748b',
    
    // Surface colors
    surface: '#ffffff',
    surfaceHover: '#f8fafc',
    border: '#e2e8f0',
    borderHover: '#cbd5e1'
  },
  
  modern: {
    name: 'Modern',
    // Primary colors
    primary: '#475569',
    primaryHover: '#334155',
    primaryLight: '#64748b',
    primaryDark: '#1e293b',
    
    // Secondary colors
    secondary: '#64748b',
    secondaryHover: '#475569',
    accent: '#f97316',
    accentHover: '#ea580c',
    
    // Background colors
    heroBackground: 'linear-gradient(135deg, #475569 0%, #334155 50%, #0f172a 100%)',
    navbarBackground: '#ffffff',
    sectionBackground: '#f8fafc',
    
    // Text colors
    textPrimary: '#ffffff',
    textSecondary: '#e2e8f0',
    textDark: '#0f172a',
    textLight: '#64748b',
    
    // Surface colors
    surface: '#ffffff',
    surfaceHover: '#f8fafc',
    border: '#e2e8f0',
    borderHover: '#cbd5e1'
  }
}

// Get current theme (default to ocean)
export const getCurrentTheme = () => {
  const saved = localStorage.getItem('publicTheme') || 'ocean'
  return publicThemes[saved] || publicThemes.ocean
}

// Switch theme
export const switchPublicTheme = (themeName) => {
  if (publicThemes[themeName]) {
    localStorage.setItem('publicTheme', themeName)
    return publicThemes[themeName]
  }
  return publicThemes.ocean
}
