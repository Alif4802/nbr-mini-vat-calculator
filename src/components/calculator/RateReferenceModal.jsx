// src/components/calculator/RateReferenceModal.jsx
import { useState } from 'react';
import Modal from '../ui/Modal.jsx';
import { SECTOR_RATES, VAT_RATES_VERSION } from '../../config/vatRates.config.js';
import { Search } from 'lucide-react';

export default function RateReferenceModal({ isOpen, onClose }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSectors = SECTOR_RATES.filter((s) => {
    if (s.rate === null) return false; // Exclude custom entry from reference list
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      s.label.toLowerCase().includes(term) ||
      (s.sourceRef && s.sourceRef.toLowerCase().includes(term))
    );
  });

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Rate Reference & SRO Lookup">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-ledger-slate font-mono">Config Version: {VAT_RATES_VERSION}</span>
          <span className="text-xs text-slate-500">VAT & SD Act 2012</span>
        </div>

        {/* Search input for rates and SRO references */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search sector or SRO reference..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded focus:outline-none focus:ring-1 focus:ring-ledger-green"
          />
        </div>

        <div className="overflow-x-auto max-h-[60vh]">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-ledger-slate border-b border-ledger-slate/30 bg-slate-50">
                <th className="py-2 px-2 font-medium">Category / Sector</th>
                <th className="py-2 px-2 font-medium text-right">VAT Rate</th>
                <th className="py-2 px-2 font-medium text-right">Truncated Base</th>
                <th className="py-2 px-2 font-medium">SRO / Legal Source</th>
              </tr>
            </thead>
            <tbody>
              {filteredSectors.length === 0 ? (
                <tr>
                  <td colSpan="4" className="py-4 text-center text-slate-400 text-xs">
                    No matching rates or SRO references found.
                  </td>
                </tr>
              ) : (
                filteredSectors.map((s) => (
                  <tr key={s.id} className="border-b border-dashed border-ledger-slate/20 hover:bg-slate-50/80">
                    <td className="py-2 px-2 font-medium text-slate-800">{s.label}</td>
                    <td className="py-2 px-2 text-right font-mono font-bold text-ledger-green">{s.rate}%</td>
                    <td className="py-2 px-2 text-right text-slate-600 font-mono">
                      {s.truncated ? `${s.truncationPercent}%` : '100% (Full)'}
                    </td>
                    <td className="py-2 px-2 text-slate-500 italic text-[11px]">
                      {s.sourceRef || 'General Third Schedule'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] text-ledger-slate mt-2 leading-relaxed">
          Sourced directly from <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">src/config/vatRates.config.js</code>.
          Rates are updated when new SROs are gazetted by the National Board of Revenue / Finance Division.
        </p>
      </div>
    </Modal>
  );
}
