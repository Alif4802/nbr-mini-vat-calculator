import { useState, useEffect, useRef } from 'react';
import { useCalculatorStore } from '../../store/calculatorStore.js';

const DEBOUNCE_MS = 150;

export default function PriceInputField() {
  const storeValue = useCalculatorStore((s) => s.basePrice);
  const setField = useCalculatorStore((s) => s.setField);

  // Local state gives instant visual feedback; the store (and therefore the
  // calculation) updates on a short debounce so fast typing doesn't trigger
  // a recalculation on every single keystroke.
  const [localValue, setLocalValue] = useState(storeValue === 0 ? '' : String(storeValue));
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  // Sync local input with store changes (e.g. on reset),
  // but only when the parsed local value is different from the store value.
  useEffect(() => {
    const parsedLocal = parseFloat(localValue) || 0;
    if (storeValue !== parsedLocal) {
      setLocalValue(storeValue === 0 ? '' : String(storeValue));
    }
  }, [storeValue]);

  function handleChange(e) {
    const raw = e.target.value;
    // Allow only digits and a single decimal point while typing.
    const cleaned = raw.replace(/[^\d.]/g, '');
    setLocalValue(cleaned);

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      const parsed = parseFloat(cleaned);
      setField('basePrice', Number.isFinite(parsed) ? parsed : 0);
    }, DEBOUNCE_MS);
  }

  return (
    <div>
      <label htmlFor="basePrice" className="block text-sm font-medium text-slate-700 mb-1">
        Base Price (BDT)
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">৳</span>
        <input
          id="basePrice"
          type="text"
          inputMode="decimal"
          placeholder="0.00"
          value={localValue}
          onChange={handleChange}
          className="w-full pl-7 pr-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ledger-green focus:border-transparent"
        />
      </div>
    </div>
  );
}
