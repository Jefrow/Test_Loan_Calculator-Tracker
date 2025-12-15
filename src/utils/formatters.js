/**
 * Format a number as currency with commas and 2 decimal places
 * @param {number|string} value - The value to format
 * @param {boolean} includeSymbol - Whether to include the $ symbol (default: true)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (value, includeSymbol = true) => {
  const num = Number(value);

  if (isNaN(num)) {
    return includeSymbol ? '$0.00' : '0.00';
  }

  const formatted = num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return includeSymbol ? `$${formatted}` : formatted;
};

/**
 * Format a number with commas (no decimals)
 * @param {number|string} value - The value to format
 * @returns {string} Formatted number string
 */
export const formatNumber = (value) => {
  const num = Number(value);

  if (isNaN(num)) {
    return '0';
  }

  return num.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });
};

/**
 * Format a percentage value
 * @param {number|string} value - The value to format
 * @param {number} decimals - Number of decimal places (default: 2)
 * @returns {string} Formatted percentage string
 */
export const formatPercentage = (value, decimals = 2) => {
  const num = Number(value);

  if (isNaN(num)) {
    return '0%';
  }

  return `${num.toFixed(decimals)}%`;
};

/**
 * Parse a formatted currency string back to a number
 * @param {string} value - The formatted currency string
 * @returns {number} Parsed number
 */
export const parseCurrency = (value) => {
  if (typeof value === 'number') {
    return value;
  }

  // Remove $, commas, and spaces
  const cleaned = String(value).replace(/[$,\s]/g, '');
  const num = Number(cleaned);

  return isNaN(num) ? 0 : num;
};

/**
 * Format a compact currency value (e.g., $1.5K, $2.3M)
 * @param {number|string} value - The value to format
 * @returns {string} Formatted compact currency string
 */
export const formatCompactCurrency = (value) => {
  const num = Number(value);

  if (isNaN(num)) {
    return '$0';
  }

  if (num >= 1000000) {
    return `$${(num / 1000000).toFixed(1)}M`;
  }

  if (num >= 1000) {
    return `$${(num / 1000).toFixed(1)}K`;
  }

  return `$${num.toFixed(0)}`;
};
