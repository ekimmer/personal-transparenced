import React from 'react';
import { adminStyles } from '../../styles/adminStyles';

/**
 * Reusable Admin Page Header Component
 * @param {Object} props
 * @param {string} props.title - Page title
 * @param {React.ReactNode} props.rightContent - Content to display on the right side
 */
export const AdminPageHeader = ({ title, rightContent }) => {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h1 className={`${adminStyles.pageHeader} ${adminStyles.pageHeaderText}`}>
        {title}
      </h1>
      {rightContent && (
        <div className="flex items-center gap-3">
          {rightContent}
        </div>
      )}
    </div>
  );
};
