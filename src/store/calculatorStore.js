// src/store/calculatorStore.js
import { create } from 'zustand';
import { SECTOR_RATES, getSectorById } from '../config/vatRates.config.js';

export const useCalculatorStore = create((set) => ({
  basePrice: 0,
  priceType: 'exclusive', // 'exclusive' | 'inclusive'
  sectorId: 'standard',
  customSectorLabel: 'Custom Category',
  vatRate: SECTOR_RATES[0].rate,
  truncationEnabled: SECTOR_RATES[0].truncated,
  truncationPercent: SECTOR_RATES[0].truncationPercent,
  sdEnabled: false,
  sdRate: 0,
  vdsMode: 'none', // 'none' | 'full' | 'oneThird' | 'custom'
  vdsCustomPercent: 0,

  setField: (key, value) => set({ [key]: value }),

  applySectorPreset: (sectorId) => {
    const sector = getSectorById(sectorId);
    set({
      sectorId: sector.id,
      vatRate: sector.rate ?? 0,
      truncationEnabled: sector.truncated,
      truncationPercent: sector.truncationPercent ?? 100,
      sdEnabled: sector.sdApplicableByDefault ?? false,
    });
  },

  reset: () =>
    set({
      basePrice: 0,
      customSectorLabel: 'Custom Category',
      sdEnabled: false,
      sdRate: 0,
      vdsMode: 'none',
      vdsCustomPercent: 0,
    }),
}));
