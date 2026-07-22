// src/components/calculator/WithholdingVatGroup.jsx
import { useState } from 'react';
import { useCalculatorStore } from '../../store/calculatorStore.js';
import { VDS_MODES } from '../../config/vds.config.js';
import Input from '../ui/Input.jsx';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function WithholdingVatGroup() {
  const vdsMode = useCalculatorStore((s) => s.vdsMode);
  const vdsCustomPercent = useCalculatorStore((s) => s.vdsCustomPercent);
  const setField = useCalculatorStore((s) => s.setField);
  const [isOpen, setIsOpen] = useState(false);

  const getVdsLabel = () => {
    if (vdsMode === 'none') return null;
    const mode = VDS_MODES.find((m) => m.id === vdsMode);
    if (vdsMode === 'custom') return `VDS: ${vdsCustomPercent}%`;
    return `VDS: ${mode ? mode.label.split(' ')[0] : 'Active'}`;
  };

  return (
    <div className="border-t border-ledger-slate/20 pt-3">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-2 hover:bg-slate-50 rounded transition-all focus:outline-none focus:ring-1 focus:ring-ledger-green"
      >
        <span className="text-xs font-bold font-display uppercase tracking-wider text-ledger-slate flex items-center gap-2">
          VAT Deduction at Source (VDS)
          {vdsMode !== 'none' && (
            <span className="text-[10px] font-bold bg-ledger-green/10 text-ledger-green border border-ledger-green/20 px-2 py-0.5 rounded font-mono">
              {getVdsLabel()}
            </span>
          )}
        </span>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-ledger-slate" />
        ) : (
          <ChevronDown className="w-4 h-4 text-ledger-slate" />
        )}
      </button>

      {isOpen && (
        <div className="mt-3 space-y-3 pl-2 border-l-2 border-ledger-slate/30 ml-2">
          <span className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1 font-display">
            Withholding Mode
          </span>
          <div className="space-y-1.5">
            {VDS_MODES.map((mode) => (
              <label key={mode.id} className="flex items-center gap-2 cursor-pointer text-xs font-medium text-slate-700 hover:text-ink">
                <input
                  type="radio"
                  name="vdsMode"
                  value={mode.id}
                  checked={vdsMode === mode.id}
                  onChange={() => setField('vdsMode', mode.id)}
                  className="border-slate-300 focus:ring-2 focus:ring-ledger-green text-ledger-green"
                />
                {mode.label}
              </label>
            ))}
          </div>

          {vdsMode === 'custom' && (
            <div className="mt-2">
              <Input
                id="vdsCustomPercent"
                label="Custom withholding (% of VAT amount)"
                type="number"
                step="1"
                min="0"
                max="100"
                value={vdsCustomPercent}
                onChange={(e) => setField('vdsCustomPercent', parseFloat(e.target.value) || 0)}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
