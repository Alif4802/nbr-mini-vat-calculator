import { useCalculatorStore } from '../../store/calculatorStore.js';
import { VDS_MODES } from '../../config/vds.config.js';

export default function WithholdingVatGroup() {
  const vdsMode = useCalculatorStore((s) => s.vdsMode);
  const vdsCustomPercent = useCalculatorStore((s) => s.vdsCustomPercent);
  const setField = useCalculatorStore((s) => s.setField);

  return (
    <div className="border-t border-slate-100 pt-4">
      <span className="block text-sm font-medium text-slate-700 mb-2">
        VAT Deduction at Source (VDS)
      </span>
      <div className="space-y-1.5">
        {VDS_MODES.map((mode) => (
          <label key={mode.id} className="flex items-center gap-2 cursor-pointer text-sm text-slate-600">
            <input
              type="radio"
              name="vdsMode"
              value={mode.id}
              checked={vdsMode === mode.id}
              onChange={() => setField('vdsMode', mode.id)}
              className="border-slate-300"
            />
            {mode.label}
          </label>
        ))}
      </div>

      {vdsMode === 'custom' && (
        <div className="mt-2">
          <label htmlFor="vdsCustomPercent" className="block text-xs text-slate-500 mb-1">
            Custom withholding (% of VAT amount)
          </label>
          <input
            id="vdsCustomPercent"
            type="number"
            step="1"
            min="0"
            max="100"
            value={vdsCustomPercent}
            onChange={(e) => setField('vdsCustomPercent', parseFloat(e.target.value) || 0)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-500"
          />
        </div>
      )}
    </div>
  );
}
