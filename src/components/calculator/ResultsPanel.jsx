// src/components/calculator/ResultsPanel.jsx
import { useState } from 'react';
import { useVatCalculation } from '../../hooks/useVatCalculation.js';
import { useCalculatorStore } from '../../store/calculatorStore.js';
import HighlightCard from './HighlightCard.jsx';
import BreakdownTable from './BreakdownTable.jsx';
import { generateCalculationSummary } from '../../lib/clipboard.js';
import { useUrlSync } from '../../hooks/useUrlSync.js';
import { Copy, Check, Share2 } from 'lucide-react';

export default function ResultsPanel() {
  const result = useVatCalculation();
  const priceType = useCalculatorStore((s) => s.priceType);
  const vatRate = useCalculatorStore((s) => s.vatRate);
  const sectorId = useCalculatorStore((s) => s.sectorId);
  const customSectorLabel = useCalculatorStore((s) => s.customSectorLabel);
  const { copyShareableLink } = useUrlSync();

  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopySummary = async () => {
    const summary = generateCalculationSummary(result, priceType, vatRate, sectorId, customSectorLabel);
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch (err) {
      console.error('Failed to copy summary text: ', err);
    }
  };

  const handleCopyLink = async () => {
    const success = await copyShareableLink();
    if (success) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className="space-y-4 md:sticky md:top-6">
      <HighlightCard />
      <BreakdownTable />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button
          onClick={handleCopySummary}
          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-sm border text-xs font-medium transition-all focus:outline-none focus:ring-2 focus:ring-ledger-green ${
            copiedSummary
              ? 'bg-ledger-green/10 border-ledger-green text-ledger-green'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          {copiedSummary ? (
            <>
              <Check className="w-3.5 h-3.5" />
              Copied for Customer!
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy Summary for Customer
            </>
          )}
        </button>

        <button
          onClick={handleCopyLink}
          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-sm border text-xs font-medium transition-all focus:outline-none focus:ring-2 focus:ring-ledger-green ${
            copiedLink
              ? 'bg-ledger-green/10 border-ledger-green text-ledger-green'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
          }`}
        >
          {copiedLink ? (
            <>
              <Check className="w-3.5 h-3.5" />
              Copied Share Link!
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              Share Link
            </>
          )}
        </button>
      </div>
    </div>
  );
}
