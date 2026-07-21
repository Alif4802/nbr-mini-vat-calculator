// src/components/calculator/ResultsPanel.jsx
import { useState } from 'react';
import { useVatCalculation } from '../../hooks/useVatCalculation.js';
import { useCalculatorStore } from '../../store/calculatorStore.js';
import HighlightCard from './HighlightCard.jsx';
import BreakdownTable from './BreakdownTable.jsx';
import { generateCalculationSummary } from '../../lib/clipboard.js';
import { Copy, Check } from 'lucide-react';

export default function ResultsPanel() {
  const result = useVatCalculation();
  const priceType = useCalculatorStore((s) => s.priceType);
  const vatRate = useCalculatorStore((s) => s.vatRate);

  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const summary = generateCalculationSummary(result, priceType, vatRate);
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="space-y-4 md:sticky md:top-6">
      <HighlightCard />
      <BreakdownTable />

      <button
        onClick={handleCopy}
        className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-sm border text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-ledger-green ${
          copied
            ? 'bg-ledger-green/10 border-ledger-green text-ledger-green'
            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
        }`}
      >
        {copied ? (
          <>
            <Check className="w-4 h-4" />
            Copied summary!
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            Copy plain-text summary
          </>
        )}
      </button>
    </div>
  );
}
