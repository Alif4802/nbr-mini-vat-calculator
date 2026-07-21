// src/lib/clipboard.js
import { formatBDT } from './formatCurrency.js';

/**
 * Formats a VAT calculation result as a plain-text report.
 * @param {Object} result - Result from calculateVat
 * @param {string} priceType - 'exclusive' | 'inclusive'
 * @param {number} vatRate - VAT rate as percentage
 * @returns {string}
 */
export function generateCalculationSummary(result, priceType, vatRate) {
  const isInclusive = priceType === 'inclusive';

  let text = `=== VAT Calculation Summary ===\n`;
  text += `Base Price: ${formatBDT(result.basePrice)} (${isInclusive ? 'VAT-Inclusive' : 'VAT-Exclusive'})\n`;
  if (result.vatableValue !== result.basePrice) {
    text += `VATable Value: ${formatBDT(result.vatableValue)}\n`;
  }
  if (result.sdAmount > 0) {
    text += `Supplementary Duty (SD): ${formatBDT(result.sdAmount)}\n`;
  }
  text += `VAT (${vatRate}%): ${formatBDT(result.vatAmount)}\n`;
  text += `Total Payable (by buyer): ${formatBDT(result.totalPayable)}\n`;
  if (result.vdsAmount > 0) {
    text += `VAT Withheld at Source (VDS): -${formatBDT(result.vdsAmount)}\n`;
  }
  text += `Net Receivable (Seller gets): ${formatBDT(result.netReceivable)}\n`;
  text += `===============================\n`;
  text += `Calculated using NBR Mini-VAT Calculator (Unofficial).`;
  return text;
}
