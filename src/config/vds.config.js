// src/config/vds.config.js
//
// VAT Deduction at Source (VDS) modes. Under Sections 49-50 of the VAT & SD Act 2012,
// certain classes of buyers (government bodies, banks, NGOs, large companies, etc.)
// must withhold VAT at source and remit it directly to the government, rather than
// paying the full VAT-inclusive amount to the seller.
//
// The exact percentage withheld (full vs. one-third vs. a specific service-category
// rate) is set by SRO and varies by service type. This config intentionally exposes
// only the common modes for MVP scope — a full per-service-category VDS matrix is a
// Phase 2+ feature. "custom" always lets a user override with a specific percentage
// when their transaction falls outside these presets.

export const VDS_MODES = [
  { id: 'none', label: 'No withholding (standard B2C sale)' },
  { id: 'full', label: 'Full VAT withheld by buyer' },
  { id: 'oneThird', label: 'One-third of VAT withheld by buyer' },
  { id: 'custom', label: 'Custom percentage' },
];

export function getVdsFraction(vdsMode, customPercent = 0) {
  switch (vdsMode) {
    case 'full':
      return 1;
    case 'oneThird':
      return 1 / 3;
    case 'custom':
      return Math.max(0, Math.min(100, customPercent)) / 100;
    case 'none':
    default:
      return 0;
  }
}
