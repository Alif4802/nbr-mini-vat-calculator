// src/components/calculator/VatRateField.jsx
import { useCalculatorStore } from '../../store/calculatorStore.js';
import { getSectorById } from '../../config/vatRates.config.js';
import Input from '../ui/Input.jsx';

const STANDARD_RATES = [5, 7.5, 10, 15];

export default function VatRateField() {
  const vatRate = useCalculatorStore((s) => s.vatRate);
  const sectorId = useCalculatorStore((s) => s.sectorId);
  const setField = useCalculatorStore((s) => s.setField);
  const sector = getSectorById(sectorId);

  return (
    <div>
      <Input
        id="vatRate"
        label="VAT Rate (%)"
        type="number"
        step="0.1"
        min="0"
        value={vatRate}
        onChange={(e) => setField('vatRate', parseFloat(e.target.value) || 0)}
        hint={sector.sourceRef ? `Source: ${sector.sourceRef}` : undefined}
      />
      <div className="mt-1.5 flex items-center gap-1.5 text-[11px]">
        <span className="text-slate-400 shrink-0">Standard rates:</span>
        {STANDARD_RATES.map((rate) => (
          <button
            key={rate}
            type="button"
            onClick={() => setField('vatRate', rate)}
            className={`px-2 py-0.5 rounded border transition-colors font-mono font-medium shrink-0 ${
              vatRate === rate
                ? 'bg-ledger-green text-white border-ledger-green'
                : 'bg-slate-100 hover:bg-ledger-green/10 text-slate-700 hover:text-ledger-green border-slate-200'
            }`}
          >
            {rate}%
          </button>
        ))}
      </div>
    </div>
  );
}
