import React from 'react';
import { searchInputProps } from '../../styles/adminStyles';
import { SearchIcon } from './AdminIcons';

/**
 * Reusable Admin Search Input Component
 * @param {Object} props
 * @param {string} props.value - Input value
 * @param {Function} props.onChange - Change handler
 * @param {string} props.placeholder - Placeholder text
 * @param {string} props.className - Additional classes
 */
export const AdminSearchInput = ({ 
  value, 
  onChange, 
  placeholder = 'Search',
  className = '' 
}) => {
  return (
    <div className={`relative ${className}`}>
      <input
        {...searchInputProps}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`${searchInputProps.className} ${className}`}
      />
      <SearchIcon />
    </div>
  );
};
