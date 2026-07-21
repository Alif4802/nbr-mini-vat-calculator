// src/components/calculator/PriceTypeToggle.jsx
import { useCalculatorStore } from '../../store/calculatorStore.js';
import { Info } from 'lucide-react';

export default function PriceTypeToggle() {
  const priceType = useCalculatorStore((s) => s.priceType);
  const setField = useCalculatorStore((s) => s.setField);

  const options = [
    { id: 'exclusive', label: 'VAT-Exclusive' },
    { id: 'inclusive', label: 'VAT-Inclusive' },
  ];

  return (
    <div>
      <span className="block text-sm font-medium text-slate-700 mb-1">Price Type</span>
      <div className="inline-flex rounded-md border border-slate-300 overflow-hidden shadow-xs">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setField('priceType', opt.id)}
            className={`px-3 py-1.5 text-xs font-semibold transition-all ${
              priceType === opt.id
                ? 'bg-ledger-green text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
      <p className="text-[11px] text-ledger-slate mt-1 flex items-center gap-1">
        <Info className="w-3 h-3 text-slate-400 shrink-0" />
        <span>
          {priceType === 'exclusive'
            ? 'VAT is layered on top (Buyer pays Base + SD + VAT).'
            : 'VAT is already embedded inside price (Reverse-calculated).'
          }
        </span>
      </p>
    </div>
  );
}
