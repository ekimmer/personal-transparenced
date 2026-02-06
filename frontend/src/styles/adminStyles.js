/**
 * Admin Page Shared Styles and Utilities
 * Centralized styling constants and helper functions for admin pages
 */

// Import the new color system
import { colorSystem, legacyColors } from './colorSystem.js';

// ============================================
// COLOR CONSTANTS
// ============================================
// Legacy colors for backward compatibility
export const adminColors = legacyColors;

// Re-export color system for easy access
export { colorSystem, getColor, getTailwindClass } from './colorSystem.js';

// ============================================
// COMMON CLASS NAMES
// ============================================
export const adminStyles = {
  // Page container
  pageContainer: 'h-[80vh] bg-white select-none flex flex-col',
  contentContainer: 'w-full px-10 pt-8 pb-4 flex-1 flex flex-col',

  // Headers
  pageHeader: 'text-xl font-semibold',
  pageHeaderText: 'text-admin-300',

  // Buttons
  primaryButton: 'flex items-center gap-2 px-4 py-2 bg-admin-400 text-white rounded-xl hover:opacity-90 transition-opacity',
  primaryButtonText: 'text-sm font-medium',

  // Inputs
  searchInput: 'px-4 py-2 pr-10 border-2 border-main-grey-200 rounded-lg text-sm text-main-grey-300 font-medium bg-white focus:outline-none focus:border-admin-300 min-w-[200px]',
  searchIcon: 'absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-main-grey-300 pointer-events-none',

  // Dropdowns
  dropdownButton: 'px-4 py-2 border-2 border-main-grey-200 rounded-lg text-sm text-main-grey-300 font-medium bg-white hover:bg-gray-50 transition-colors flex items-center gap-2',
  dropdownMenu: 'absolute left-0 mt-2 w-48 bg-white border-2 border-main-grey-200 rounded-lg shadow-lg z-10 overflow-hidden',
  dropdownItem: 'w-full text-left px-4 py-2 text-sm text-main-grey-300 hover:bg-gray-50 transition-colors',
  dropdownItemActive: 'bg-gray-100 font-medium',

  // Tabs
  tabButton: 'font-medium transition-colors cursor-pointer text-lg',
  tabButtonActive: 'text-admin-300 underline decoration-2 underline-offset-2',
  tabButtonInactive: 'text-admin-200',

  // Stats Cards
  statsCard: 'border-2 border-admin-200 rounded-lg px-4 py-3 bg-white',
  statsCardTitle: 'text-xs font-medium text-main-grey-300 mb-2 uppercase',
  statsCardValue: 'text-lg font-semibold text-main-grey-400',

  // Payout Cards
  payoutCard: 'border-2 rounded-lg p-5 shadow-sm',
  tutorPayoutCard: 'border-tutor-300 bg-main-grey-100',
  studentPayoutCard: 'border-student-300 bg-main-grey-100',

  // Text
  textDark: 'text-main-grey-400',
  textGray: 'text-main-grey-300',
  textPrimary: 'text-admin-300',
}

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get icon path from layouticons
 * @param {string} iconName - Name of the icon file (e.g., 'Home.svg')
 * @returns {string|null} - Path to the icon or null if not found
 */
let iconModules = null;

export const getIconPath = (iconName) => {
  if (!iconName) return null;

  // Lazy load icon modules
  if (!iconModules) {
    // NOTE: This file lives in `src/styles/`, so icons are at `../assets/...`
    iconModules = import.meta.glob('../assets/layouticons/*.{png,jpg,jpeg,svg}', {
      eager: true,
      import: 'default'
    });
  }

  const iconKey = `../assets/layouticons/${iconName.trim()}`;
  const iconModule = iconModules[iconKey];

  // Handle both direct URL strings and module objects
  return typeof iconModule === 'string' ? iconModule : (iconModule?.default || iconModule);
};

/**
 * Get className for tab button based on active state
 * @param {boolean} isActive - Whether the tab is active
 * @returns {string} - Combined className string
 */
export const getTabClassName = (isActive) => {
  return `${adminStyles.tabButton} ${isActive ? adminStyles.tabButtonActive : adminStyles.tabButtonInactive}`;
};

/**
 * Get className for dropdown item based on active state
 * @param {boolean} isActive - Whether the item is active
 * @param {boolean} isFirst - Whether it's the first item
 * @param {boolean} isLast - Whether it's the last item
 * @returns {string} - Combined className string
 */
export const getDropdownItemClassName = (isActive, isFirst = false, isLast = false) => {
  let className = adminStyles.dropdownItem;
  if (isActive) className += ` ${adminStyles.dropdownItemActive}`;
  if (isFirst) className += ' rounded-t-lg';
  if (isLast) className += ' rounded-b-lg';
  return className;
};

// ============================================
// REUSABLE COMPONENT CLASSES
// ============================================

/**
 * Search Input Component Props
 */
export const searchInputProps = {
  className: adminStyles.searchInput,
  type: 'text',
  placeholder: 'Search',
};

// Note: JSX components (SearchIcon, DropdownArrow, ExportDataButton)
// have been moved to src/components/admin/AdminIcons.jsx
