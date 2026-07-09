// src/lib/formatCurrency.js

/**
 * Formats a number as a BDT currency string, e.g. 1234.5 -> "৳1,234.50"
 * @param {number} amount
 * @returns {string}
 */
export function formatBDT(amount) {
  const safeAmount = Number.isFinite(amount) ? amount : 0;
  const formatted = safeAmount.toLocaleString('en-BD', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `\u09F3${formatted}`; // ৳ Bengali Rupee/Taka sign
}
