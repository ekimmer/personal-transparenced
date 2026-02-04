/**
 * Format Date Utility
 * 
 * Formats dates in various formats
 * 
 * @param {Date|string|number} date - Date to format
 * @param {Object} options - Formatting options
 * @param {string} options.format - Format type ('long', 'short', 'numeric', etc.)
 * @returns {string} - Formatted date string
 * 
 * @example
 * formatDate(new Date(2025, 10, 12)) // "November 12th, 2025"
 */

/**
 * Get ordinal suffix for day (1st, 2nd, 3rd, 4th, etc.)
 */
const getOrdinalSuffix = (day) => {
  if (day > 3 && day < 21) return 'th';
  switch (day % 10) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
};

/**
 * Format date as "Month Dayth, Year" (e.g., "November 12th, 2025")
 */
export const formatDateLong = (date) => {
  if (!date) return '';
  
  const dateObj = date instanceof Date ? date : new Date(date);
  if (isNaN(dateObj.getTime())) return '';

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const month = months[dateObj.getMonth()];
  const day = dateObj.getDate();
  const year = dateObj.getFullYear();

  return `${month} ${day}${getOrdinalSuffix(day)}, ${year}`;
};

/**
 * Format date for last payment display
 * Shorthand for formatDateLong
 */
export const formatLastPayment = (date) => {
  return formatDateLong(date);
};

/**
 * Get time period label for message grouping
 * Returns labels like "Today this morning", "Today this afternoon", "Yesterday", etc.
 * 
 * @param {Date|string|number} date - Date to categorize
 * @returns {string} - Time period label
 */
export const getTimePeriodLabel = (date) => {
  if (!date) return '';
  
  const dateObj = date instanceof Date ? date : new Date(date);
  if (isNaN(dateObj.getTime())) return '';
  
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  const msgDate = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
  const msgTime = dateObj.getHours();
  
  // Check if same day
  if (msgDate.getTime() === today.getTime()) {
    // Today - check if morning (before 12 PM) or afternoon
    return msgTime < 12 ? 'Today this morning' : 'Today this afternoon';
  }
  
  // Check if yesterday
  if (msgDate.getTime() === yesterday.getTime()) {
    return 'Yesterday';
  }
  
  // Check if within last 7 days
  const daysDiff = Math.floor((today - msgDate) / (1000 * 60 * 60 * 24));
  if (daysDiff <= 7) {
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    return daysOfWeek[dateObj.getDay()];
  }
  
  // Older than a week - return formatted date
  return formatDateLong(dateObj);
};

/**
 * Format time for message display (e.g., "3:12 PM")
 * 
 * @param {Date|string|number} date - Date to format
 * @returns {string} - Formatted time string
 */
export const formatMessageTime = (date) => {
  if (!date) return '';
  
  const dateObj = date instanceof Date ? date : new Date(date);
  if (isNaN(dateObj.getTime())) return '';
  
  const hours = dateObj.getHours();
  const minutes = dateObj.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  const displayMinutes = minutes < 10 ? `0${minutes}` : minutes;
  
  return `${displayHours}:${displayMinutes} ${ampm}`;
};

/**
 * Format date and time for message group separator (e.g., "Mon, Nov 12 · 3:12 PM")
 * 
 * @param {Date|string|number} date - Date to format
 * @returns {string} - Formatted date and time string
 */
export const formatGroupSeparator = (date) => {
  if (!date) return '';
  
  const dateObj = date instanceof Date ? date : new Date(date);
  if (isNaN(dateObj.getTime())) return '';
  
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  
  const msgDate = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  let datePart = '';
  
  if (msgDate.getTime() === today.getTime()) {
    datePart = 'Today';
  } else if (msgDate.getTime() === yesterday.getTime()) {
    datePart = 'Yesterday';
  } else {
    // Format as "Mon, Nov 12" or "Mon, Nov 12, 2024" if not current year
    const dayOfWeek = daysOfWeek[dateObj.getDay()];
    const month = months[dateObj.getMonth()];
    const day = dateObj.getDate();
    const year = dateObj.getFullYear();
    
    if (year === now.getFullYear()) {
      datePart = `${dayOfWeek}, ${month} ${day}`;
    } else {
      datePart = `${dayOfWeek}, ${month} ${day}, ${year}`;
    }
  }
  
  const timePart = formatMessageTime(dateObj);
  return `${datePart} · ${timePart}`;
};
