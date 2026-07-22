// src/components/layout/Navbar.jsx
import { useState } from 'react';
import RateReferenceModal from '../calculator/RateReferenceModal.jsx';
import { BookOpen, Info, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const [isRateModalOpen, setIsRateModalOpen] = useState(false);

  function handleToggleHero() {
    window.dispatchEvent(new CustomEvent('toggle-vat-hero-banner'));
  }

  return (
    <header className="bg-gradient-to-r from-ledger-greenDark via-ledger-green to-ledger-greenDark text-white shadow-md border-b border-emerald-950/40">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-sm bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5 text-emerald-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white">
                NBR Mini-VAT Calculator
              </h1>
              <span className="text-[10px] uppercase font-mono font-semibold bg-emerald-400/20 border border-emerald-300/30 text-emerald-200 px-1.5 py-0.5 rounded">
                2026 SRO
              </span>
            </div>
            <p className="text-xs text-emerald-100/75">
              Unofficial &middot; VAT &amp; SD Act 2012 (SME &amp; F-Commerce Tooling)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleHero}
            className="text-xs font-medium border border-white/30 rounded-sm px-2.5 py-1.5 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-all flex items-center gap-1.5"
            title="Toggle Hero Info Banner"
          >
            <Info className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">About / Info</span>
          </button>

          <button
            type="button"
            onClick={() => setIsRateModalOpen(true)}
            className="text-xs font-semibold bg-white/10 hover:bg-white/20 border border-white/30 rounded-sm px-3 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition-all flex items-center gap-1.5 shadow-xs"
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-300" />
            <span>Rate Reference &amp; SRO</span>
          </button>
        </div>
      </div>
      <RateReferenceModal isOpen={isRateModalOpen} onClose={() => setIsRateModalOpen(false)} />
    </header>
  );
}
