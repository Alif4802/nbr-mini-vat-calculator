import { useCalculatorStore } from '../../store/calculatorStore.js';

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
      <div className="inline-flex rounded-md border border-slate-300 overflow-hidden">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => setField('priceType', opt.id)}
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              priceType === opt.id
                ? 'bg-slate-800 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
