// tests/vatEngine.test.js
import { describe, it, expect } from 'vitest';
import { calculateVat } from '../src/lib/vatEngine.js';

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
