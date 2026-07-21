// src/components/calculator/SupplementaryDutyGroup.jsx
import { useState } from 'react';
import { useCalculatorStore } from '../../store/calculatorStore.js';
import Toggle from '../ui/Toggle.jsx';
import Input from '../ui/Input.jsx';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function SupplementaryDutyGroup() {
  const sdEnabled = useCalculatorStore((s) => s.sdEnabled);
  const sdRate = useCalculatorStore((s) => s.sdRate);
  const setField = useCalculatorStore((s) => s.setField);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-slate-100 pt-4">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-1 text-slate-700 hover:text-slate-900 transition-colors focus:outline-none"
      >
        <span className="text-sm font-medium flex items-center gap-2">
          Supplementary Duty (SD)
          {sdEnabled && sdRate > 0 && (
            <span className="text-[10px] font-bold bg-stamp/10 text-stamp px-1.5 py-0.5 rounded-full font-mono">
              Active: {sdRate}%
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
