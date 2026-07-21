// src/components/calculator/InputPanel.jsx
import Card from '../ui/Card.jsx';
import PriceInputField from './PriceInputField.jsx';
import PriceTypeToggle from './PriceTypeToggle.jsx';
import SectorSelect from './SectorSelect.jsx';
import VatRateField from './VatRateField.jsx';
import TruncatedBaseToggle from './TruncatedBaseToggle.jsx';
import SupplementaryDutyGroup from './SupplementaryDutyGroup.jsx';
import WithholdingVatGroup from './WithholdingVatGroup.jsx';
import { useCalculatorStore } from '../../store/calculatorStore.js';
import { RotateCcw } from 'lucide-react';

export default function InputPanel() {
  const reset = useCalculatorStore((s) => s.reset);

  return (
    <Card className="space-y-5">
      <div className="flex justify-between items-center pb-2 border-b border-dashed border-ledger-slate/30">
        <h2 className="font-display text-sm font-semibold text-ledger-slate uppercase tracking-wide">
          Calculation Parameters
        </h2>
        <button
          onClick={reset}
          title="Reset Calculator"
          className="flex items-center gap-1.5 text-xs text-stamp hover:text-stamp/80 hover:bg-stamp/5 rounded px-2 py-1 transition-all focus:outline-none focus:ring-1 focus:ring-stamp"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="space-y-4">
        <PriceInputField />
        <PriceTypeToggle />
        <SectorSelect />
        <VatRateField />
        <TruncatedBaseToggle />
        <SupplementaryDutyGroup />
        <WithholdingVatGroup />
      </div>
    </Card>
  );
}
