import React from 'react';
import { adminStyles } from '../../styles/adminStyles';

/**
 * Reusable Admin Stats Card Component
 * @param {Object} props
 * @param {string} props.title - Card title
 * @param {string|React.ReactNode} props.value - Card value
 * @param {string} props.className - Additional classes
 */
export const AdminStatsCard = ({ title, value, className = '' }) => {
  return (
    <div className={`${adminStyles.statsCard} ${className}`}>
      <div className={adminStyles.statsCardTitle}>
        {title}
      </div>
      <div className={adminStyles.statsCardValue}>
        {value}
      </div>
    </div>
  );
};
