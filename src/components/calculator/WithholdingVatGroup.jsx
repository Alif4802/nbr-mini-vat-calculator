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
    <div className="border-t border-slate-100 pt-4">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-1 text-slate-700 hover:text-slate-900 transition-colors focus:outline-none"
      >
        <span className="text-sm font-medium flex items-center gap-2">
          VAT Deduction at Source (VDS)
          {vdsMode !== 'none' && (
            <span className="text-[10px] font-bold bg-ledger-green/10 text-ledger-green px-1.5 py-0.5 rounded-full font-mono">
              {getVdsLabel()}
            </span>
          )}
        </span>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-slate-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-400" />
        )}
      </button>

      {isOpen && (
        <div className="mt-3 space-y-3 pl-1 border-l border-slate-100 ml-1">
          <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
            Withholding Mode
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
