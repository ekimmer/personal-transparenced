import React from 'react';
import { adminStyles, getIconPath } from '../../styles/adminStyles';

/**
 * Search Icon SVG Component
 */
export const SearchIcon = () => (
  <svg
    className={adminStyles.searchIcon}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
    />
  </svg>
);

/**
 * Dropdown Arrow Icon SVG Component
 */
export const DropdownArrow = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

/**
 * Export Data Button Component
 * @param {Object} props - Component props
 * @param {Function} props.onClick - Click handler
 * @param {string} props.className - Additional classes
 */
export const ExportDataButton = ({ onClick, className = '' }) => (
  <button 
    onClick={onClick}
    className={`${adminStyles.primaryButton} ${className}`}
  >
    {getIconPath('Documents.svg') && (
      <img
        src={getIconPath('Documents.svg')}
        alt="Export"
        className="w-4 h-4"
        style={{ filter: 'brightness(0) invert(1)' }}
      />
    )}
    <span className={adminStyles.primaryButtonText}>Export Data</span>
  </button>
);
