/**
 * Format Number Utility
 * 
 * Formats numbers with currency ($) or percent (%) symbols,
 * with optional decimal places and comma separators.
 * 
 * @param {number|string} value - The number to format
 * @param {Object} options - Formatting options
 * @param {string} options.type - 'dollar' or 'percent' (default: 'dollar')
 * @param {number} options.decimals - Number of decimal places (optional, auto-calculated if not provided)
 * @param {boolean} options.commas - Whether to add comma separators (default: true)
 * @returns {string} - Formatted string (e.g., "$1,234.56" or "45.5%")
 * 
 * @example
 * formatNumber(1234.567, { type: 'dollar' }) // "$1,235"
 * formatNumber(9.567, { type: 'dollar' }) // "$9.6"
 * formatNumber(45.5, { type: 'percent' }) // "45.5%"
 * formatNumber(1234.567, { type: 'dollar', decimals: 2, commas: true }) // "$1,234.57"
 */
export const formatNumber = (value, options = {}) => {
  const {
    type = 'dollar',
    decimals = null,
    commas = true
  } = options;

  // Convert to number if string
  const numValue = typeof value === 'string' ? parseFloat(value) : value;

  // Handle invalid numbers
  if (isNaN(numValue) || numValue === null || numValue === undefined) {
    return type === 'dollar' ? '$0' : '0%';
  }

  // Determine decimal places if not provided
  let decimalPlaces;
  if (decimals !== null && decimals !== undefined) {
    decimalPlaces = decimals;
  } else {
    // Auto-calculate: 1 decimal if < 10, 0 decimals if >= 10
    decimalPlaces = Math.abs(numValue) < 10 ? 1 : 0;
  }

  // Round the number
  const rounded = Number(numValue.toFixed(decimalPlaces));

  // Format with commas if requested
  let formatted = rounded.toString();
  if (commas && decimalPlaces > 0) {
    // Split into integer and decimal parts
    const parts = rounded.toFixed(decimalPlaces).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    formatted = parts.join('.');
  } else if (commas) {
    // No decimals, just format the integer part
    formatted = rounded.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  // Add symbol
  if (type === 'dollar') {
    return `$${formatted}`;
  } else if (type === 'percent') {
    return `${formatted}%`;
  }

  return formatted;
};

/**
 * Format Dollar Amount
 * Shorthand for formatNumber with type: 'dollar'
 * 
 * @param {number|string} value - The number to format
 * @param {Object} options - Formatting options (decimals, commas)
 * @returns {string} - Formatted dollar string
 */
export const formatDollar = (value, options = {}) => {
  return formatNumber(value, { ...options, type: 'dollar' });
};

/**
 * Format Percent
 * Shorthand for formatNumber with type: 'percent'
 * 
 * @param {number|string} value - The number to format
 * @param {Object} options - Formatting options (decimals, commas)
 * @returns {string} - Formatted percent string
 */
export const formatPercent = (value, options = {}) => {
  return formatNumber(value, { ...options, type: 'percent' });
};
