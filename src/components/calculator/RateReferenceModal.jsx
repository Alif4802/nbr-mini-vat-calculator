import Modal from '../ui/Modal.jsx';
import { SECTOR_RATES, VAT_RATES_VERSION } from '../../config/vatRates.config.js';

export default function RateReferenceModal({ isOpen, onClose }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Rate reference">
      <p className="text-xs text-ledger-slate font-mono mb-3">{VAT_RATES_VERSION}</p>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-ledger-slate border-b border-ledger-slate/30">
            <th className="py-1.5 pr-2 font-medium">Sector</th>
            <th className="py-1.5 pr-2 font-medium text-right">Rate</th>
            <th className="py-1.5 font-medium text-right">Truncated base?</th>
          </tr>
        </thead>
        <tbody>
          {SECTOR_RATES.filter((s) => s.rate !== null).map((s) => (
            <tr key={s.id} className="border-b border-dashed border-ledger-slate/20">
              <td className="py-1.5 pr-2">{s.label}</td>
              <td className="py-1.5 pr-2 text-right font-mono">{s.rate}%</td>
              <td className="py-1.5 text-right text-xs text-ink/70">
                {s.truncated ? `${s.truncationPercent}% of base` : '\u2014'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-ledger-slate/90 mt-3">
        Pulled directly from this app's rate config, so it always matches what the calculator
        actually uses. Version tagged "UNVERIFIED" until independently checked against the
        current SRO — see CONTRIBUTING.md.
      </p>
    </Modal>
  );
}
