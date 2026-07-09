import { useVatCalculation } from '../../hooks/useVatCalculation.js';
import { formatBDT } from '../../lib/formatCurrency.js';

function Row({ label, value, emphasis = false }) {
  return (
    <div className={`flex justify-between py-2 ${emphasis ? 'font-semibold text-ink' : 'text-ink/70'}`}>
      <span className="text-sm">{label}</span>
      <span className="font-mono text-sm">{formatBDT(value)}</span>
    </div>
  );
}

export default function BreakdownTable() {
  const result = useVatCalculation();

  return (
    <div className="relative bg-white border border-ledger-slate/25 rounded-sm p-5">
      <h2 className="font-display text-sm font-semibold text-ledger-slate uppercase tracking-wide mb-2">
        Breakdown
      </h2>

      {/* Tear line — the receipt/challan reference point */}
      <div className="border-t border-dashed border-ledger-slate/40 mb-1" />

      <div className="divide-y divide-dashed divide-ledger-slate/20">
        <Row label="Base Price" value={result.basePrice} />
        {result.sdAmount > 0 && <Row label="+ Supplementary Duty" value={result.sdAmount} />}
        <Row label="+ VAT" value={result.vatAmount} />
        <Row label="= Total Payable (by buyer)" value={result.totalPayable} emphasis />
        {result.vdsAmount > 0 && (
          <Row label="\u2212 VAT Withheld at Source (VDS)" value={result.vdsAmount} />
        )}
      </div>

      <div className="mt-4 pt-4 border-t-2 border-ledger-green flex justify-between items-baseline">
        <span className="text-sm font-medium text-ledger-slate">Net Receivable</span>
        <span className="text-2xl font-bold text-ink font-mono">
          {formatBDT(result.netReceivable)}
        </span>
      </div>

      {/* Stamp mark — the one deliberate ornamental flourish, kept singular */}
      <div
        aria-hidden="true"
        className="absolute -right-2 -top-3 rotate-12 border-2 border-stamp text-stamp text-[9px] font-bold uppercase tracking-widest rounded-full w-12 h-12 flex items-center justify-center opacity-60 font-display select-none pointer-events-none"
      >
        Net
      </div>
    </div>
  );
}
