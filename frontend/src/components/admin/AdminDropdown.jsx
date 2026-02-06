import React from 'react';
import { adminStyles, getDropdownItemClassName } from '../../styles/adminStyles';
import { DropdownArrow } from './AdminIcons';

/**
 * Reusable Admin Dropdown Component
 * @param {Object} props
 * @param {string} props.value - Selected value
 * @param {Array} props.options - Array of {value, label} objects
 * @param {Function} props.onChange - Change handler
 * @param {string} props.label - Optional label prefix
 * @param {string} props.containerClass - Container class name for click outside detection
 * @param {boolean} props.isOpen - Whether dropdown is open
 * @param {Function} props.onToggle - Toggle handler
 * @param {string} props.className - Additional classes
 */
export const AdminDropdown = ({
  value,
  options,
  onChange,
  label = '',
  containerClass = '',
  isOpen,
  onToggle,
  className = '',
  minWidth = '150px',
  maxWidth = '300px'
}) => {
  const selectedOption = options.find(opt => {
    const optValue = opt.value || opt;
    return optValue === value;
  });
  const displayValue = selectedOption?.label || selectedOption?.value || value;

  return (
    <div className={`relative ${containerClass}`}>
      <button
        onClick={onToggle}
        className={`${adminStyles.dropdownButton} ${className}`}
        style={{ minWidth, maxWidth }}
      >
        {label && <span className="whitespace-nowrap">{label}</span>}
        <span className="flex-1 text-left capitalize">{displayValue}</span>
        <DropdownArrow />
      </button>
      {isOpen && (
        <div className={adminStyles.dropdownMenu}>
          {options.map((option, index) => {
            const optionValue = option.value || option;
            const optionLabel = option.label || option;
            const isActive = value === optionValue;
            const isFirst = index === 0;
            const isLast = index === options.length - 1;

            return (
              <button
                key={optionValue}
                onClick={() => {
                  onChange(optionValue);
                  onToggle();
                }}
                className={getDropdownItemClassName(isActive, isFirst, isLast)}
              >
                {optionLabel}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
