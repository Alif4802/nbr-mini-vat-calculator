// src/components/calculator/HighlightCard.jsx
import { useVatCalculation } from '../../hooks/useVatCalculation.js';
import { formatBDT } from '../../lib/formatCurrency.js';

export default function HighlightCard() {
  const { netReceivable } = useVatCalculation();

  return (
    <div className="bg-ledger-green text-white rounded-sm p-6 shadow-sm border border-ledger-greenDark/20 relative overflow-hidden">
      <div className="relative z-10">
        <span className="text-xs font-semibold uppercase tracking-wider text-ledger-paper/85 block mb-1">
          Net Receivable (Seller gets)
        </span>
        <div className="text-3xl font-bold font-mono tracking-tight">
          {formatBDT(netReceivable)}
        </div>
      </div>

      {/* Decorative ambient background element */}
      <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 text-ledger-greenDark/15 font-mono text-7xl font-bold select-none pointer-events-none">
        BDT
      </div>
    </div>
  );
}
