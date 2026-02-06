import React from 'react';
import { adminStyles } from '../../styles/adminStyles';
import { formatDollar } from '../../utils/formatNumber';
import { formatLastPayment } from '../../utils/formatDate';

// Pre-load score icons
const scoreIconModules = import.meta.glob('../../assets/scoreicons/*.{png,jpg,jpeg,svg}', {
  eager: true,
  import: 'default'
});

/**
 * Get score icon path
 */
const getScoreIconPath = (iconName) => {
  if (!iconName) return null;
  const iconKey = `../../assets/scoreicons/${iconName.trim()}`;
  const iconModule = scoreIconModules[iconKey];
  if (!iconModule) return null;
  return typeof iconModule === 'string' ? iconModule : (iconModule?.default || iconModule);
};

/**
 * Student Payout Card Component
 * Displays student payout information in a card format
 * 
 * @param {Object} props
 * @param {string} props.studentName - Name of the student
 * @param {boolean} props.isActive - Whether the student is active
 * @param {string} props.email - Student's email address
 * @param {string|number} props.sessionsPurchased - Number of sessions purchased
 * @param {string|number} props.sessionsRemaining - Number of sessions remaining
 * @param {string|number} props.totalPaid - Total amount paid
 * @param {Date|string} props.lastPaymentDate - Date of last payment
 * @param {string} props.className - Additional classes
 * @param {Function} props.onClick - Click handler (optional)
 */
export const StudentPayoutCard = ({
  studentName,
  isActive = true,
  email,
  sessionsPurchased,
  sessionsRemaining,
  totalPaid,
  lastPaymentDate,
  className = '',
  onClick
}) => {
  const activeIconPath = getScoreIconPath('sentiment_excited.svg');
  const inactiveIconPath = getScoreIconPath('mood_bad.svg');

  return (
    <div
      className={`${adminStyles.payoutCard} ${adminStyles.studentPayoutCard} ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : ''} ${className}`}
      onClick={onClick}
    >
      {/* Top Row: Name (left) and Status Box (right) */}
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-main-grey-400 font-semibold text-lg">
          {studentName || 'Student Name'}
        </h3>
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${isActive ? 'bg-accent-sludge' : 'bg-accent-lipstick'}`}>
          {isActive ? (
            <>
              {activeIconPath && <img src={activeIconPath} alt="Active" className="w-4 h-4" />}
              <span className="text-white text-sm font-medium">Active</span>
            </>
          ) : (
            <>
              {inactiveIconPath && <img src={inactiveIconPath} alt="Inactive" className="w-4 h-4" />}
              <span className="text-white text-sm font-medium">Inactive</span>
            </>
          )}
        </div>
      </div>

      {/* Email */}
      {email && (
        <p className="text-main-grey-400 text-base mb-1">
          {email}
        </p>
      )}

      {/* Sessions Purchased */}
      {sessionsPurchased !== undefined && sessionsPurchased !== null && (
        <p className="text-main-grey-400 text-base">
          Purchased {sessionsPurchased} sessions
        </p>
      )}

      {/* Payment Summary Div */}
      <div className="bg-main-white border-2 border-student-300 rounded-lg mt-4 p-4">
        <div className="grid grid-cols-2">
          {/* Sessions Remaining */}
          <div>
            <p className="text-student-300 text-base mb-1">SESSIONS REMAINING</p>
            <p className="text-main-grey-400 text-lg font-semibold">
              {sessionsRemaining !== undefined && sessionsRemaining !== null ? sessionsRemaining : '0'}
            </p>
          </div>

          {/* Total Paid */}
          <div>
            <p className="text-student-300 text-base mb-1">TOTAL PAID</p>
            <p className="text-main-grey-400 text-lg font-semibold">
              {totalPaid !== undefined && totalPaid !== null ? formatDollar(totalPaid) : '$0'}
            </p>
          </div>
        </div>
      </div>

      {/* Last Payment */}
      {lastPaymentDate && (
        <p className="text-main-grey-400 text-base mt-3">
          Last payment: {formatLastPayment(lastPaymentDate)}
        </p>
      )}

      {/* Divider */}
      <div className="w-full h-[2px] bg-student-300 mt-5" />

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6">
        {/* View History Button */}
        <button
          className="flex-1 bg-main-white border-2 border-student-400 text-student-400 rounded-2xl py-2 px-3 text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            // TODO: Handle view history action
          }}
        >
          View History
        </button>

        {/* Nudge top-up Button */}
        <button
          className="flex-1 bg-student-400 text-main-white rounded-2xl py-2 px-3 text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            // TODO: Handle nudge top-up action
          }}
        >
          Nudge top-up
        </button>
      </div>
    </div>
  );
};
