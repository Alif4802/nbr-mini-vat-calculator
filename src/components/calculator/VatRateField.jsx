import { useCalculatorStore } from '../../store/calculatorStore.js';
import { getSectorById } from '../../config/vatRates.config.js';

export default function VatRateField() {
  const vatRate = useCalculatorStore((s) => s.vatRate);
  const sectorId = useCalculatorStore((s) => s.sectorId);
  const setField = useCalculatorStore((s) => s.setField);
  const sector = getSectorById(sectorId);

  return (
    <div>
      <label htmlFor="vatRate" className="block text-sm font-medium text-slate-700 mb-1">
        VAT Rate (%)
      </label>
      <input
        id="vatRate"
        type="number"
        step="0.1"
        min="0"
        value={vatRate}
        onChange={(e) => setField('vatRate', parseFloat(e.target.value) || 0)}
        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500"
      />
      {sector.sourceRef && (
        <p className="text-xs text-slate-400 mt-1">Source: {sector.sourceRef}</p>
      )}
    </div>
  );
}
