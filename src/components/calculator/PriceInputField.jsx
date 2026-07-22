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
      <label htmlFor="basePrice" className="block text-xs font-bold text-ledger-slate uppercase tracking-wider mb-1.5 font-display">
        Base Price (BDT)
      </label>
      <div className="relative flex items-center bg-white border-2 border-ledger-slate/30 rounded-sm focus-within:border-ledger-green shadow-inner px-3 py-2 transition-all">
        <span className="text-ledger-slate font-mono text-lg font-bold mr-2 select-none">
          ৳
        </span>
        <input
          id="basePrice"
          type="text"
          inputMode="decimal"
          placeholder="0.00"
          value={localValue}
          onChange={handleChange}
          className="w-full text-xl font-bold font-mono text-ink placeholder:text-slate-300 focus:outline-none bg-transparent tracking-tight"
        />
        {localValue && (
          <button
            type="button"
            onClick={handleClear}
            className="text-slate-400 hover:text-stamp p-1 rounded transition-colors ml-1"
            aria-label="Clear price input"
            title="Clear"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Quick Amount Presets Control Ribbon */}
      <div className="mt-2 flex items-center gap-1.5 overflow-x-auto text-[11px] pb-0.5">
        <span className="text-slate-400 font-medium shrink-0">Quick Add:</span>
        {PRESET_AMOUNTS.map((amount) => (
          <button
            key={amount}
            type="button"
            onClick={() => applyPresetAmount(amount)}
            className="px-2.5 py-1 bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-ledger-green rounded-sm border border-slate-200 hover:border-emerald-300 transition-all font-mono font-semibold shrink-0 shadow-2xs"
          >
            +৳{amount.toLocaleString()}
          </button>
        ))}
      </div>
    </div>
  );
}
