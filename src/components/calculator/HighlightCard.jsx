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
    <div className="bg-gradient-to-br from-ledger-green via-ledger-greenDark to-[#062c1d] text-white rounded-sm p-6 shadow-md border border-emerald-950/50 relative overflow-hidden">
      <div className="relative z-10 flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1.5 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
              Net Receivable (Seller gets)
            </span>
            <span className="text-[9px] font-mono font-bold bg-white/10 text-emerald-300 px-1.5 py-0.2 rounded border border-white/10">
              FINAL
            </span>
          </div>
          <div className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-white drop-shadow-xs">
            {formatBDT(netReceivable)}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopyAmount}
          className="bg-white/10 hover:bg-white/20 border border-white/20 text-white p-2.5 rounded-sm transition-all focus:outline-none focus:ring-2 focus:ring-emerald-300"
          title="Copy Net BDT Amount"
        >
          {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>

      {/* Official Mushak Stamp Watermark */}
      <div
        aria-hidden="true"
        className="absolute -right-3 -bottom-3 rotate-12 border-2 border-emerald-400/20 text-emerald-400/20 text-[10px] font-bold uppercase tracking-widest rounded-full w-24 h-24 flex items-center justify-center font-display select-none pointer-events-none"
      >
        MUSHAK 6.3
      </div>
    </div>
  );
}
