// src/config/vatRates.config.js
//
// ⚠️ SOURCE OF TRUTH FOR ALL TAX RATES — do not hardcode rates anywhere else in the app.
// ⚠️ VERIFY BEFORE PRODUCTION USE: the rate/truncation values below are illustrative
//    placeholders for the architecture, sourced loosely from the VAT & SD Act 2012,
//    Third Schedule. Bangladesh's VAT rates and truncated-value bases are updated via
//    SRO (Statutory Regulatory Order) almost every fiscal year. Before shipping to real
//    users, cross-check every `rate` and `truncationPercent` below against the current
//    gazetted SRO, and update `sourceRef` to cite it precisely.
//
// Bump VAT_RATES_VERSION every time this file changes due to a new Finance Ordinance /
// SRO cycle, so the UI and any support requests can reference exactly which rate set
// was in effect.

export const VAT_RATES_VERSION = 'UNVERIFIED-DRAFT-v0';

export const STANDARD_VAT_RATE = 15;

export const SECTOR_RATES = [
  {
    id: 'standard',
    label: 'Standard Goods & Services',
    rate: 15,
    truncated: false,
    truncationPercent: 100,
    sdApplicableByDefault: false,
    sourceRef: 'VAT & SD Act 2012 — general/standard rate (VERIFY)',
  },
  {
    id: 'it_ites',
    label: 'IT / ITES / Freelance Services',
    rate: 15,
    truncated: true,
    truncationPercent: 33,
    sdApplicableByDefault: false,
    sourceRef: 'Third Schedule — truncated value base, IT-enabled services (VERIFY — placeholder %)',
  },
  {
    id: 'restaurant',
    label: 'Restaurant',
    rate: 7.5,
    truncated: false,
    truncationPercent: 100,
    sdApplicableByDefault: false,
    sourceRef: 'Third Schedule — restaurant services (VERIFY)',
  },
  {
    id: 'trading_wholesale',
    label: 'Wholesale / General Trading',
    rate: 5,
    truncated: false,
    truncationPercent: 100,
    sdApplicableByDefault: false,
    sourceRef: 'Third Schedule — local trading stage (VERIFY)',
  },
  {
    id: 'ecommerce_fcommerce',
    label: 'E-Commerce / F-Commerce Retail',
    rate: 5,
    truncated: false,
    truncationPercent: 100,
    sdApplicableByDefault: false,
    sourceRef: 'Third Schedule — e-commerce marketplace services (VERIFY)',
  },
  {
    id: 'custom',
    label: 'Custom / Other (enter manually)',
    rate: null,
    truncated: false,
    truncationPercent: 100,
    sdApplicableByDefault: false,
    sourceRef: null,
  },
];

export function getSectorById(sectorId) {
  return SECTOR_RATES.find((s) => s.id === sectorId) ?? SECTOR_RATES[0];
}
