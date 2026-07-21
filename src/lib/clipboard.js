// src/lib/clipboard.js
import { formatBDT } from './formatCurrency.js';

/**
 * Formats a VAT calculation result as a plain-text report.
 * @param {Object} result - Result from calculateVat
 * @param {string} priceType - 'exclusive' | 'inclusive'
 * @param {number} vatRate - VAT rate as percentage
 * @param {string} [sectorId] - Sector ID
 * @param {string} [customSectorLabel] - Custom sector description
 * @returns {string}
 */
export function generateCalculationSummary(result, priceType, vatRate, sectorId, customSectorLabel) {
  const isInclusive = priceType === 'inclusive';
  const isCustomSector = sectorId === 'custom' && customSectorLabel;
  const vatLabel = isCustomSector ? `VAT (${customSectorLabel} - ${vatRate}%)` : `VAT (${vatRate}%)`;

  let text = `=== VAT Calculation Summary ===\n`;
  text += `Base Price: ${formatBDT(result.basePrice)} (${isInclusive ? 'VAT-Inclusive' : 'VAT-Exclusive'})\n`;
  if (result.vatableValue !== result.basePrice) {
    text += `VATable Value: ${formatBDT(result.vatableValue)}\n`;
  }
  if (result.sdAmount > 0) {
    text += `Supplementary Duty (SD): ${formatBDT(result.sdAmount)}\n`;
  }
  text += `${vatLabel}: ${formatBDT(result.vatAmount)}\n`;
  text += `Total Payable (by buyer): ${formatBDT(result.totalPayable)}\n`;
  if (result.vdsAmount > 0) {
    text += `VAT Withheld at Source (VDS): -${formatBDT(result.vdsAmount)}\n`;
  }
  text += `Net Receivable (Seller gets): ${formatBDT(result.netReceivable)}\n`;
  text += `===============================\n`;
  text += `Calculated using NBR Mini-VAT Calculator (Unofficial).`;
  return text;
}

/**
 * Formats a multi-item invoice breakdown as a plain-text report for Messenger / WhatsApp.
 * @param {Object} multiResult - Result from calculateMultiItemInvoice
 * @returns {string}
 */
export function generateMultiItemSummary(multiResult) {
  let text = `=== Multi-Item Invoice Summary ===\n`;

  if (Array.isArray(multiResult.items) && multiResult.items.length > 0) {
    multiResult.items.forEach((item, index) => {
      const name = item.name || `Item #${index + 1}`;
      const isCustomSector = item.sectorId === 'custom' && item.customSectorLabel;
      const vatDetail = isCustomSector
        ? `VAT (${item.customSectorLabel} - ${item.vatRate}%): ${formatBDT(item.vatAmount)}`
        : `VAT: ${formatBDT(item.vatAmount)}`;

      text += `${index + 1}. ${name} x ${item.quantity} @ ${formatBDT(item.unitPrice)} = ${formatBDT(item.itemBasePrice)} (${vatDetail})\n`;
    });
    text += `-----------------------------------\n`;
  }

  text += `Subtotal: ${formatBDT(multiResult.subtotal)}\n`;
  if (multiResult.totalSd > 0) {
    text += `Total SD: ${formatBDT(multiResult.totalSd)}\n`;
  }
  text += `Total VAT: ${formatBDT(multiResult.totalVat)}\n`;
  text += `Total Payable (by buyer): ${formatBDT(multiResult.totalPayable)}\n`;
  if (multiResult.totalVds > 0) {
    text += `VAT Withheld at Source (VDS): -${formatBDT(multiResult.totalVds)}\n`;
  }
  text += `Net Receivable (Seller gets): ${formatBDT(multiResult.netReceivable)}\n`;
  text += `===================================\n`;
  text += `Calculated using NBR Mini-VAT Calculator (Unofficial).`;
  return text;
}
