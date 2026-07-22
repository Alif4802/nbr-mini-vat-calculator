// src/components/calculator/BreakdownTable.jsx
import { useVatCalculation } from '../../hooks/useVatCalculation.js';
import { formatBDT } from '../../lib/formatCurrency.js';
import { Receipt } from 'lucide-react';

function Row({ label, value, emphasis = false, sub = false }) {
  return (
    <div
      className={`flex justify-between items-center py-2 px-1 transition-colors hover:bg-slate-50/80 rounded ${
        emphasis ? 'font-semibold text-ink bg-slate-50' : sub ? 'text-xs text-slate-500 pl-4 font-mono' : 'text-ink/85'
      }`}
    >
      <span className={emphasis ? 'text-sm font-bold font-display' : 'text-xs sm:text-sm'}>{label}</span>
      <span className={`font-mono ${emphasis ? 'text-base font-bold text-ledger-green' : 'text-sm font-medium'}`}>
        {formatBDT(value)}
      </span>
    </div>
  );
}

export default function BreakdownTable() {
  const result = useVatCalculation();

  return (
    <div className="relative bg-white border border-ledger-slate/30 rounded-sm p-5 shadow-xs">
      <div className="flex items-center justify-between mb-2">
        <h2 className="font-display text-xs sm:text-sm font-semibold text-ledger-slate uppercase tracking-wider flex items-center gap-1.5">
          <Receipt className="w-4 h-4 text-ledger-green" />
          Mushak Tax Breakdown
        </h2>
        {result.basePrice > 0 && result.vatAmount > 0 && (
          <span className="text-[10px] font-bold font-mono bg-emerald-50 text-ledger-green border border-emerald-200 px-2 py-0.5 rounded">
            Effective VAT: {result.effectiveVatRate}%
          </span>
        )}
      </div>

      {/* Tear line — receipt/challan reference point */}
      <div className="border-t-2 border-dashed border-ledger-slate/30 mb-2" />

      <div className="divide-y divide-dashed divide-ledger-slate/20">
        <Row label="Base Price" value={result.basePrice} />
        {result.vatableValue !== result.basePrice && (
          <Row label="↳ Truncated VATable Base" value={result.vatableValue} sub />
        )}
        {result.sdAmount > 0 && <Row label="+ Supplementary Duty (SD)" value={result.sdAmount} />}
        <Row label="+ VAT Amount" value={result.vatAmount} />
        <Row label="= Total Payable (by buyer)" value={result.totalPayable} emphasis />
        {result.vdsAmount > 0 && (
          <Row label="\u2212 VAT Withheld at Source (VDS)" value={result.vdsAmount} />
        )}
      </div>

      <div className="mt-4 pt-3 border-t-2 border-ledger-green flex justify-between items-baseline">
        <span className="text-xs font-bold uppercase tracking-wider text-ledger-slate font-display">
          Net Receivable
        </span>
        <span className="text-2xl font-bold text-ink font-mono tracking-tight">
          {formatBDT(result.netReceivable)}
        </span>
      </div>

      {/* Stamp mark */}
      <div
        aria-hidden="true"
        className="absolute -right-2 -top-3 rotate-12 border-2 border-stamp text-stamp text-[9px] font-bold uppercase tracking-widest rounded-full w-12 h-12 flex items-center justify-center opacity-60 font-display select-none pointer-events-none"
      >
        Mushak
      </div>
    </div>
  );
}
