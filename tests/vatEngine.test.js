// tests/vatEngine.test.js
import { describe, it, expect } from 'vitest';
import { calculateVat, calculateMultiItemInvoice } from '../src/lib/vatEngine.js';
import { searchProducts, matchProductToSector } from '../src/config/products.config.js';
import { generateCalculationSummary } from '../src/lib/clipboard.js';

describe('calculateVat', () => {
  it('calculates a simple 15% VAT-exclusive price with no SD/VDS', () => {
    const result = calculateVat({ basePrice: 1000, priceType: 'exclusive', vatRate: 15 });
    expect(result.vatAmount).toBe(150);
    expect(result.totalPayable).toBe(1150);
    expect(result.netReceivable).toBe(1150);
  });

  it('reverse-calculates VAT from a VAT-inclusive price', () => {
    const result = calculateVat({ basePrice: 1150, priceType: 'inclusive', vatRate: 15 });
    expect(result.vatAmount).toBe(150);
    expect(result.totalPayable).toBe(1150);
  });

  it('applies a truncated value base correctly', () => {
    const result = calculateVat({
      basePrice: 1000,
      priceType: 'exclusive',
      vatRate: 15,
      truncationEnabled: true,
      truncationPercent: 33,
    });
    expect(result.vatableValue).toBe(330);
    expect(result.vatAmount).toBe(49.5);
    expect(result.totalPayable).toBe(1049.5);
  });

  it('layers Supplementary Duty before VAT', () => {
    const result = calculateVat({
      basePrice: 1000,
      priceType: 'exclusive',
      vatRate: 15,
      sdEnabled: true,
      sdRate: 20,
    });
    expect(result.sdAmount).toBe(200);
    expect(result.sdInclusiveValue).toBe(1200);
    expect(result.vatAmount).toBe(180);
    expect(result.totalPayable).toBe(1380);
  });

  it('withholds full VAT under VDS mode "full"', () => {
    const result = calculateVat({
      basePrice: 1000,
      priceType: 'exclusive',
      vatRate: 15,
      vdsMode: 'full',
    });
    expect(result.vdsAmount).toBe(150);
    expect(result.netReceivable).toBe(1000);
  });

  it('withholds one-third of VAT under VDS mode "oneThird"', () => {
    const result = calculateVat({
      basePrice: 1000,
      priceType: 'exclusive',
      vatRate: 15,
      vdsMode: 'oneThird',
    });
    expect(result.vdsAmount).toBe(50);
    expect(result.netReceivable).toBe(1100);
  });

  it('withholds a custom VDS percentage', () => {
    const result = calculateVat({
      basePrice: 1000,
      priceType: 'exclusive',
      vatRate: 15,
      vdsMode: 'custom',
      vdsCustomPercent: 50,
    });
    expect(result.vdsAmount).toBe(75);
  });

  it('never returns negative values for a zero or blank price', () => {
    const result = calculateVat({ basePrice: 0, priceType: 'exclusive', vatRate: 15 });
    expect(result.totalPayable).toBe(0);
    expect(result.vatAmount).toBe(0);
  });
});

describe('calculateMultiItemInvoice', () => {
  it('correctly aggregates multiple line items across different sectors and rates', () => {
    const items = [
      {
        name: 'IT Service',
        unitPrice: 1000,
        quantity: 2,
        vatRate: 15,
        truncationEnabled: true,
        truncationPercent: 33,
        priceType: 'exclusive',
      },
      {
        name: 'Kacchi Biryani',
        unitPrice: 350,
        quantity: 5,
        vatRate: 7.5,
        truncationEnabled: false,
        priceType: 'exclusive',
      },
    ];

    const result = calculateMultiItemInvoice(items, 'none');

    // Item 1: 2000 base, 33% truncation = 660 vatable * 15% = 99 VAT. Total 2099.
    // Item 2: 1750 base, 7.5% VAT = 131.25 VAT. Total 1881.25.
    expect(result.subtotal).toBe(3750);
    expect(result.totalVat).toBe(230.25);
    expect(result.totalPayable).toBe(3980.25);
    expect(result.netReceivable).toBe(3980.25);
  });

  it('applies global VDS withholding to multi-item totals', () => {
    const items = [
      { unitPrice: 1000, quantity: 1, vatRate: 15 },
    ];
    const result = calculateMultiItemInvoice(items, 'full');

    expect(result.totalVat).toBe(150);
    expect(result.totalVds).toBe(150);
    expect(result.netReceivable).toBe(1000);
  });
});

describe('Product Keyword Mapping', () => {
  it('correctly matches "Kacchi" to the Restaurant sector', () => {
    const sectorId = matchProductToSector('Kacchi');
    expect(sectorId).toBe('restaurant');
  });

  it('searches product keywords like "Software" to IT/ITES', () => {
    const matches = searchProducts('Software');
    expect(matches.length).toBeGreaterThan(0);
    expect(matches[0].sectorId).toBe('it_ites');
  });
});

describe('generateCalculationSummary', () => {
  it('formats custom sector label and rate percentage in summary text', () => {
    const result = calculateVat({ basePrice: 1000, priceType: 'exclusive', vatRate: 10 });
    const text = generateCalculationSummary(result, 'exclusive', 10, 'custom', 'Handcrafted Pottery');
    expect(text).toContain('VAT (Handcrafted Pottery - 10%): ৳100.00');
  });
});
