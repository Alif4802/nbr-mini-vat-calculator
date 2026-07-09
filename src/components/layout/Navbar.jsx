import { useState } from 'react';
import RateReferenceModal from '../calculator/RateReferenceModal.jsx';

export default function Navbar() {
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);

  return (
    <header className="bg-ledger-green text-white">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-display text-xl font-semibold tracking-tight">
            NBR Mini-VAT Calculator
          </h1>
          <p className="text-xs text-white/70">Unofficial &middot; VAT &amp; SD Act 2012</p>
        </div>
        <button
          onClick={() => setIsRateModalOpen(true)}
          className="text-sm font-medium border border-white/30 rounded-sm px-3 py-1.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
        >
          Rate reference
        </button>
      </div>
      <RateReferenceModal isOpen={isRateModalOpen} onClose={() => setIsRateModalOpen(false)} />
    </header>
  );
}
