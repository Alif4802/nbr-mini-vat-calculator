// src/components/calculator/HighlightCard.jsx
import { useState } from 'react';
import { useVatCalculation } from '../../hooks/useVatCalculation.js';
import { formatBDT } from '../../lib/formatCurrency.js';
import { Copy, Check } from 'lucide-react';

export default function HighlightCard() {
  const { netReceivable } = useVatCalculation();
  const [copied, setCopied] = useState(false);

  const handleCopyAmount = async () => {
    try {
      await navigator.clipboard.writeText(formatBDT(netReceivable));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy amount: ', err);
    }
  };

  return (
    <div className="bg-ledger-green text-white rounded-sm p-6 shadow-sm border border-ledger-greenDark/20 relative overflow-hidden">
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-ledger-paper/85 block mb-1">
            Net Receivable (Seller gets)
          </span>
          <div className="text-3xl font-bold font-mono tracking-tight">
            {formatBDT(netReceivable)}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyAmount}
          className="bg-white/10 hover:bg-white/20 text-white p-2 rounded transition-colors"
          title="Copy Net BDT Amount"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      {/* Decorative ambient background element */}
      <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 text-ledger-greenDark/15 font-mono text-7xl font-bold select-none pointer-events-none">
        BDT
      </div>
    </div>
  );
}
