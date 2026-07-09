// src/lib/vatEngine.js
//
// Pure calculation functions. No React, no store, no side effects — this file should
// be understandable and testable in complete isolation. Every number that flows out of
// this function should be traceable back to a simple, auditable formula.

import { getVdsFraction } from '../config/vds.config.js';

/**
 * @typedef {Object} VatCalculationInput
 * @property {number} basePrice - The price entered by the user (BDT).
 * @property {'exclusive'|'inclusive'} priceType - Whether basePrice already includes VAT.
 * @property {number} vatRate - VAT rate as a percentage, e.g. 15 for 15%.
 * @property {boolean} truncationEnabled - Whether a truncated value base applies.
 * @property {number} truncationPercent - % of basePrice that is the VATable value (100 = no truncation).
 * @property {boolean} sdEnabled - Whether Supplementary Duty applies.
 * @property {number} sdRate - Supplementary Duty rate as a percentage.
 * @property {'none'|'full'|'oneThird'|'custom'} vdsMode - Withholding VAT mode.
 * @property {number} vdsCustomPercent - Used only when vdsMode === 'custom'.
 */

/**
 * @typedef {Object} VatCalculationResult
 * @property {number} basePrice
 * @property {number} vatableValue - basePrice after truncation is applied.
 * @property {number} sdAmount
 * @property {number} sdInclusiveValue
 * @property {number} vatAmount
 * @property {number} totalPayable - What the buyer pays in total.
 * @property {number} vdsAmount - What the buyer withholds and remits directly to govt.
 * @property {number} netReceivable - What the seller actually receives.
 * @property {number} effectiveVatRate - vatAmount / vatableValue, as a % (useful for display/sanity-check).
 */

const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

/**
 * Calculates the full VAT / SD / VDS breakdown for a single line item.
 * @param {VatCalculationInput} input
 * @returns {VatCalculationResult}
 */
export function calculateVat(input) {
  const {
    basePrice = 0,
    priceType = 'exclusive',
    vatRate = 0,
    truncationEnabled = false,
    truncationPercent = 100,
    sdEnabled = false,
    sdRate = 0,
    vdsMode = 'none',
    vdsCustomPercent = 0,
  } = input;

  const safeBasePrice = Number.isFinite(basePrice) && basePrice > 0 ? basePrice : 0;
  const safeVatRate = Number.isFinite(vatRate) && vatRate >= 0 ? vatRate : 0;
  const safeSdRate = sdEnabled && Number.isFinite(sdRate) && sdRate >= 0 ? sdRate : 0;
  const safeTruncationPercent = truncationEnabled
    ? Math.max(0, Math.min(100, truncationPercent))
    : 100;

  // 1. VATable value (accounts for truncated value base)
  const vatableValue = safeBasePrice * (safeTruncationPercent / 100);

  // 2. Supplementary Duty layers on top of the VATable value, before VAT
  const sdAmount = vatableValue * (safeSdRate / 100);
  const sdInclusiveValue = vatableValue + sdAmount;

  // 3. VAT — forward calc if price is exclusive, reverse calc if inclusive
  const vatAmount =
    priceType === 'inclusive'
      ? sdInclusiveValue * (safeVatRate / (100 + safeVatRate))
      : sdInclusiveValue * (safeVatRate / 100);

  // 4. Total payable by the buyer
  const totalPayable =
    priceType === 'inclusive' ? safeBasePrice + sdAmount : safeBasePrice + sdAmount + vatAmount;

  // 5. VAT Deduction at Source — withheld by buyer, remitted directly to the government
  const vdsFraction = getVdsFraction(vdsMode, vdsCustomPercent);
  const vdsAmount = vatAmount * vdsFraction;

  // 6. Net amount the seller actually receives after VDS is withheld
  const netReceivable = totalPayable - vdsAmount;

  const effectiveVatRate = vatableValue > 0 ? (vatAmount / vatableValue) * 100 : 0;

  return {
    basePrice: round2(safeBasePrice),
    vatableValue: round2(vatableValue),
    sdAmount: round2(sdAmount),
    sdInclusiveValue: round2(sdInclusiveValue),
    vatAmount: round2(vatAmount),
    totalPayable: round2(totalPayable),
    vdsAmount: round2(vdsAmount),
    netReceivable: round2(netReceivable),
    effectiveVatRate: round2(effectiveVatRate),
  };
}
