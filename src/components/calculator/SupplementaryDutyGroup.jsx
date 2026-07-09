import { useCalculatorStore } from '../../store/calculatorStore.js';

export default function SupplementaryDutyGroup() {
  const sdEnabled = useCalculatorStore((s) => s.sdEnabled);
  const sdRate = useCalculatorStore((s) => s.sdRate);
  const setField = useCalculatorStore((s) => s.setField);

  return (
    <div className="border-t border-slate-100 pt-4">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={sdEnabled}
          onChange={(e) => setField('sdEnabled', e.target.checked)}
          className="rounded border-slate-300"
        />
        <span className="text-sm font-medium text-slate-700">
          Apply Supplementary Duty (SD)
        </span>
      </label>

      {sdEnabled && (
        <div className="mt-2">
          <label htmlFor="sdRate" className="block text-xs text-slate-500 mb-1">
            SD Rate (%)
          </label>
          <input
            id="sdRate"
            type="number"
            step="0.1"
            min="0"
            value={sdRate}
            onChange={(e) => setField('sdRate', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500"
          />
          <p className="text-xs text-slate-400 mt-1">
            SD applies to excise-type/discouraged goods and is layered on top of the value before VAT is calculated.
          </p>
        </div>
      )}
    </div>
  );
}
