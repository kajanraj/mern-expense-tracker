/**
 * Currency Formatter Utility
 * Provides centralized currency formatting for LKR (Sri Lankan Rupees)
 * Uses Intl.NumberFormat for proper locale-based formatting
 */

// Currency configuration
export const CURRENCY_CONFIG = {
    code: 'LKR',
    symbol: 'Rs.',
    locale: 'en-LK', // Sri Lankan locale
};

/**
 * Format amount with currency symbol
 * @param {number} amount - The amount to format
 * @param {boolean} includeSymbol - Whether to include currency symbol (default: true)
 * @returns {string} Formatted currency string
 * 
 * Examples:
 * formatCurrency(1000) -> "Rs. 1,000.00"
 * formatCurrency(1500.50) -> "Rs. 1,500.50"
 * formatCurrency(1000, false) -> "1,000.00"
 */
export const formatCurrency = (amount, includeSymbol = true) => {
    if (amount == null || isNaN(amount)) {
        return includeSymbol ? `${CURRENCY_CONFIG.symbol} 0.00` : '0.00';
    }

    const formatter = new Intl.NumberFormat(CURRENCY_CONFIG.locale, {
        style: 'currency',
        currency: CURRENCY_CONFIG.code,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

    const formatted = formatter.format(amount);

    // If not including symbol, remove it
    if (!includeSymbol) {
        return formatted.replace(CURRENCY_CONFIG.code, '').trim();
    }

    // Replace currency code with symbol
    return formatted.replace(CURRENCY_CONFIG.code, CURRENCY_CONFIG.symbol).trim();
};

/**
 * Format amount without decimal places
 * @param {number} amount - The amount to format
 * @param {boolean} includeSymbol - Whether to include currency symbol (default: true)
 * @returns {string} Formatted currency string without decimals
 * 
 * Examples:
 * formatCurrencyNoDecimal(1000) -> "Rs. 1,000"
 * formatCurrencyNoDecimal(1500) -> "Rs. 1,500"
 */
export const formatCurrencyNoDecimal = (amount, includeSymbol = true) => {
    if (amount == null || isNaN(amount)) {
        return includeSymbol ? `${CURRENCY_CONFIG.symbol} 0` : '0';
    }

    const formatter = new Intl.NumberFormat(CURRENCY_CONFIG.locale, {
        style: 'currency',
        currency: CURRENCY_CONFIG.code,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    });

    const formatted = formatter.format(amount);

    if (!includeSymbol) {
        return formatted.replace(CURRENCY_CONFIG.code, '').trim();
    }

    return formatted.replace(CURRENCY_CONFIG.code, CURRENCY_CONFIG.symbol).trim();
};

/**
 * Format amount with sign prefix (for transactions)
 * @param {number} amount - The amount to format
 * @param {string} type - Type of transaction ('income' or 'expense')
 * @returns {string} Formatted currency string with +/- prefix
 * 
 * Examples:
 * formatCurrencyWithSign(1000, 'income') -> "+ Rs. 1,000.00"
 * formatCurrencyWithSign(500, 'expense') -> "- Rs. 500.00"
 */
export const formatCurrencyWithSign = (amount, type = 'income') => {
    if (amount == null || isNaN(amount)) {
        return type === 'income' ? '+ Rs. 0.00' : '- Rs. 0.00';
    }

    const formatted = formatCurrency(amount, true);
    const sign = type === 'income' ? '+' : '-';
    return `${sign} ${formatted}`;
};

/**
 * Get just the currency symbol
 * @returns {string} Currency symbol (e.g., "Rs.")
 */
export const getCurrencySymbol = () => {
    return CURRENCY_CONFIG.symbol;
};

/**
 * Get currency code
 * @returns {string} Currency code (e.g., "LKR")
 */
export const getCurrencyCode = () => {
    return CURRENCY_CONFIG.code;
};

/**
 * Format amount for charts and compact display
 * @param {number} amount - The amount to format
 * @returns {string} Compact formatted currency (no symbol, with separators)
 * 
 * Examples:
 * formatCurrencyCompact(1000) -> "1,000"
 * formatCurrencyCompact(1500.50) -> "1,500.50"
 */
export const formatCurrencyCompact = (amount) => {
    if (amount == null || isNaN(amount)) {
        return '0';
    }

    const formatter = new Intl.NumberFormat(CURRENCY_CONFIG.locale, {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    });

    return formatter.format(amount);
};
