// src/hooks/useVatCalculation.js
import { useMemo } from 'react';
import { useCalculatorStore } from '../store/calculatorStore.js';
import { calculateVat } from '../lib/vatEngine.js';

/**
 * Reads the relevant slice of calculator state and returns a memoized breakdown.
 * Recomputes only when an actual input value changes, not on unrelated re-renders.
 */
export function useVatCalculation() {
  const basePrice = useCalculatorStore((s) => s.basePrice);
  const priceType = useCalculatorStore((s) => s.priceType);
  const vatRate = useCalculatorStore((s) => s.vatRate);
  const truncationEnabled = useCalculatorStore((s) => s.truncationEnabled);
  const truncationPercent = useCalculatorStore((s) => s.truncationPercent);
  const sdEnabled = useCalculatorStore((s) => s.sdEnabled);
  const sdRate = useCalculatorStore((s) => s.sdRate);
  const vdsMode = useCalculatorStore((s) => s.vdsMode);
  const vdsCustomPercent = useCalculatorStore((s) => s.vdsCustomPercent);

  return useMemo(
    () =>
      calculateVat({
        basePrice,
        priceType,
        vatRate,
        truncationEnabled,
        truncationPercent,
        sdEnabled,
        sdRate,
        vdsMode,
        vdsCustomPercent,
      }),
    [
      basePrice,
      priceType,
      vatRate,
      truncationEnabled,
      truncationPercent,
      sdEnabled,
      sdRate,
      vdsMode,
      vdsCustomPercent,
    ]
  );
}
