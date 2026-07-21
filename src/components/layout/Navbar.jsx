// src/components/layout/Navbar.jsx
import { useState } from 'react';
import RateReferenceModal from '../calculator/RateReferenceModal.jsx';
import { BookOpen, Info } from 'lucide-react';

export default function Navbar() {
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);

  function handleToggleHero() {
    window.dispatchEvent(new CustomEvent('toggle-vat-hero-banner'));
  }

  return (
    <header className="bg-ledger-green text-white shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between gap-2">
        <div>
          <h1 className="font-display text-xl font-semibold tracking-tight flex items-center gap-2">
            NBR Mini-VAT Calculator
          </h1>
          <p className="text-xs text-white/70">Unofficial &middot; VAT &amp; SD Act 2012 (SME &amp; F-Commerce Tooling)</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleHero}
            className="text-xs sm:text-sm font-medium border border-white/30 rounded-sm px-2.5 py-1.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors flex items-center gap-1.5"
            title="Toggle Hero Info Banner"
          >
            <Info className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">About / Info</span>
          </button>

          <button
            type="button"
            onClick={() => setIsRateModalOpen(true)}
            className="text-xs sm:text-sm font-medium border border-white/30 rounded-sm px-3 py-1.5 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Rate Reference &amp; SRO</span>
          </button>
        </div>
      </div>
      <RateReferenceModal isOpen={isRateModalOpen} onClose={() => setIsRateModalOpen(false)} />
    </header>
  );
}
