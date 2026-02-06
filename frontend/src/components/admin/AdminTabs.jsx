import React from 'react';
import { getTabClassName } from '../../styles/adminStyles';

/**
 * Reusable Admin Tabs Component
 * @param {Object} props
 * @param {Array<string>} props.tabs - Array of tab labels
 * @param {string} props.selectedTab - Currently selected tab
 * @param {Function} props.onTabChange - Tab change handler
 * @param {string} props.className - Additional classes
 */
export const AdminTabs = ({ tabs, selectedTab, onTabChange, className = '' }) => {
  return (
    <div className={`mb-6 flex items-center ${className}`}>
      <div className="flex items-center gap-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={getTabClassName(selectedTab === tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};
