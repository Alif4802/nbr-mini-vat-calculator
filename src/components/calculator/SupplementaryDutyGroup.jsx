// src/components/calculator/SupplementaryDutyGroup.jsx
import { useState } from 'react';
import { useCalculatorStore } from '../../store/calculatorStore.js';
import Toggle from '../ui/Toggle.jsx';
import Input from '../ui/Input.jsx';
import { ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';

export default function SupplementaryDutyGroup() {
  const sdEnabled = useCalculatorStore((s) => s.sdEnabled);
  const sdRate = useCalculatorStore((s) => s.sdRate);
  const setField = useCalculatorStore((s) => s.setField);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-ledger-slate/20 pt-3">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-2 hover:bg-slate-50 rounded transition-all focus:outline-none focus:ring-1 focus:ring-ledger-green"
      >
        <span className="text-xs font-bold font-display uppercase tracking-wider text-ledger-slate flex items-center gap-2">
          Supplementary Duty (SD)
          {sdEnabled && sdRate > 0 && (
            <span className="text-[10px] font-bold bg-stamp/10 text-stamp border border-stamp/20 px-2 py-0.5 rounded font-mono">
              Active: {sdRate}%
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
          <Toggle
            id="sdEnabled"
            label="Enable SD calculation"
            checked={sdEnabled}
            onChange={(e) => setField('sdEnabled', e.target.checked)}
          />

          {sdEnabled && (
            <Input
              id="sdRate"
              label="SD Rate (%)"
              type="number"
              step="0.1"
              min="0"
              value={sdRate}
              onChange={(e) => setField('sdRate', parseFloat(e.target.value) || 0)}
              hint="SD applies to excise-type or discouraged goods and is layered on top of the value before VAT is calculated."
            />
          )}
        </div>
      )}
    </div>
  );
}
