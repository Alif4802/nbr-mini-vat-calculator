// src/components/calculator/PriceInputField.jsx
import { useState, useEffect, useRef } from 'react';
import { useCalculatorStore } from '../../store/calculatorStore.js';
import { X } from 'lucide-react';

const DEBOUNCE_MS = 150;
const PRESET_AMOUNTS = [500, 1000, 5000, 10000];

export default function PriceInputField() {
  const storeValue = useCalculatorStore((s) => s.basePrice);
  const setField = useCalculatorStore((s) => s.setField);

  const [localValue, setLocalValue] = useState(storeValue === 0 ? '' : String(storeValue));
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  useEffect(() => {
    const parsedLocal = parseFloat(localValue) || 0;
    if (storeValue !== parsedLocal) {
      setLocalValue(storeValue === 0 ? '' : String(storeValue));
    }
  }, [storeValue]);

  function handleChange(e) {
    const raw = e.target.value;
    const cleaned = raw.replace(/[^\d.]/g, '');
    setLocalValue(cleaned);

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      const parsed = parseFloat(cleaned);
      setField('basePrice', Number.isFinite(parsed) ? parsed : 0);
    }, DEBOUNCE_MS);
  }

  function handleClear() {
    setLocalValue('');
    setField('basePrice', 0);
  }

  function applyPresetAmount(amount) {
    const current = parseFloat(localValue) || 0;
    const next = current + amount;
    setLocalValue(String(next));
    setField('basePrice', next);
  }

  return (
    <div>
      <label htmlFor="basePrice" className="block text-sm font-medium text-slate-700 mb-1">
        Base Price (BDT)
      </label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-mono text-base pointer-events-none">
          ৳
        </span>
        <input
          id="basePrice"
          type="text"
          inputMode="decimal"
          placeholder="0.00"
          value={localValue}
          onChange={handleChange}
          className="w-full pl-7 pr-8 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ledger-green focus:border-transparent font-mono text-base"
        />
        {localValue && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
            aria-label="Clear input"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Quick Amount Presets */}
      <div className="mt-1.5 flex items-center gap-1.5 overflow-x-auto text-[11px]">
        <span className="text-slate-400 shrink-0">Quick add:</span>
        {PRESET_AMOUNTS.map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => applyPresetAmount(amount)}
            className="px-2 py-0.5 bg-slate-100 hover:bg-ledger-green/10 text-slate-700 hover:text-ledger-green rounded border border-slate-200 transition-colors font-mono font-medium shrink-0"
          >
            +৳{amount.toLocaleString()}
          </button>
        ))}
      </div>
    </div>
  );
}
