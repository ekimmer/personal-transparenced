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
 * Tutor Payout Card Component
 * Displays tutor payout information in a card format
 * 
 * @param {Object} props
 * @param {string} props.tutorName - Name of the tutor
 * @param {boolean} props.isActive - Whether the tutor is active
 * @param {string} props.email - Tutor's email address
 * @param {string|number} props.amountPerSession - Amount per session
 * @param {string|number} props.sessionsPerWeek - Number of sessions per week
 * @param {string|number} props.totalEarned - Total amount earned
 * @param {string|number} props.alreadyPaid - Amount already paid
 * @param {string|number} props.amountDue - Amount due
 * @param {Date|string} props.lastPaymentDate - Date of last payment
 * @param {string} props.amount - Payout amount (optional, for total)
 * @param {string} props.status - Payout status (pending, completed, etc.)
 * @param {string} props.date - Payout date
 * @param {string} props.paymentMethod - Payment method (bank, paypal, etc.)
 * @param {string} props.className - Additional classes
 * @param {Function} props.onClick - Click handler (optional)
 */
export const TutorPayoutCard = ({
  tutorName,
  isActive = true,
  email,
  amountPerSession,
  sessionsPerWeek,
  totalEarned,
  alreadyPaid,
  amountDue,
  lastPaymentDate,
  amount,
  status = 'pending',
  date,
  paymentMethod,
  className = '',
  onClick
}) => {
  const activeIconPath = getScoreIconPath('sentiment_excited.svg');
  const inactiveIconPath = getScoreIconPath('mood_bad.svg');

  return (
    <div
      className={`${adminStyles.payoutCard} ${adminStyles.tutorPayoutCard} ${onClick ? 'cursor-pointer hover:shadow-md transition-shadow' : ''} ${className}`}
      onClick={onClick}
    >
      {/* Top Row: Name (left) and Status Box (right) */}
      <div className="flex items-start justify-between mb-3">
        {/* Person's Name - Top Left */}
        <h3 className="text-main-grey-400 font-semibold text-lg">
          {tutorName || 'Tutor Name'}
        </h3>

        {/* Status Box - Top Right */}
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${isActive ? 'bg-accent-sludge' : 'bg-accent-lipstick'}`}>
          {isActive ? (
            <>
              {activeIconPath && (
                <img
                  src={activeIconPath}
                  alt="Active"
                  className="w-4 h-4"
                />
              )}
              <span className="text-white text-sm font-medium">Active</span>
            </>
          ) : (
            <>
              {inactiveIconPath && (
                <img
                  src={inactiveIconPath}
                  alt="Inactive"
                  className="w-4 h-4"
                />
              )}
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

      {/* Amount per Session and Sessions per Week */}
      <div className="flex items-center gap-4">
        {amountPerSession !== undefined && amountPerSession !== null && (
          <p className="text-main-grey-400 text-base">
            {formatDollar(amountPerSession)}/session
          </p>
        )}
        {sessionsPerWeek !== undefined && sessionsPerWeek !== null && (
          <p className="text-main-grey-400 text-base">
            {sessionsPerWeek} sessions/week
          </p>
        )}
      </div>

      {/* Payment Summary Div */}
      <div className="bg-main-white border-2 border-tutor-300 rounded-lg mt-4 p-4">
        <div className="flex items-center justify-between">
          {/* Total Earned */}
          <div>
            <p className="text-tutor-300 text-base mb-1">TOTAL EARNED</p>
            <p className="text-main-grey-400 text-lg font-semibold">
              {totalEarned !== undefined && totalEarned !== null ? formatDollar(totalEarned) : '$0'}
            </p>
          </div>

          {/* Already Paid */}
          <div>
            <p className="text-tutor-300 text-base mb-1">ALREADY PAID</p>
            <p className="text-main-grey-400 text-lg font-semibold">
              {alreadyPaid !== undefined && alreadyPaid !== null ? formatDollar(alreadyPaid) : '$0'}
            </p>
          </div>

          {/* Amount Due */}
          <div>
            <p className="text-tutor-300 text-base mb-1">AMOUNT DUE</p>
            <p className="text-main-grey-400 text-lg font-semibold">
              {amountDue !== undefined && amountDue !== null ? formatDollar(amountDue) : '$0'}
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
      <div className="w-full h-[2px] bg-tutor-300 mt-5" />

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6">
        {/* View History Button */}
        <button
          className="flex-1 bg-main-white border-2 border-tutor-400 text-tutor-400 rounded-2xl py-2 px-3 text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            // TODO: Handle view history action
          }}
        >
          View History
        </button>

        {/* Pay Button */}
        <button
          className={`flex-1 text-main-white rounded-2xl py-2 px-3 text-sm font-medium transition-opacity ${!amountDue || amountDue === 0
            ? 'bg-tutor-300 cursor-not-allowed opacity-60'
            : 'bg-tutor-400 hover:opacity-90 cursor-pointer'
            }`}
          disabled={!amountDue || amountDue === 0}
          onClick={(e) => {
            e.stopPropagation();
            if (amountDue && amountDue !== 0) {
              // TODO: Handle pay action
            }
          }}
        >
          {!amountDue || amountDue === 0 ? 'Fully Paid' : `Pay ${formatDollar(amountDue)}`}
        </button>
      </div>
    </div>
  );
};
