// src/components/layout/HeroBanner.jsx
import { useState, useEffect } from 'react';
import { Sparkles, ShieldCheck, Zap, X, ChevronDown, Info } from 'lucide-react';

const STORAGE_KEY = 'vat_hero_collapsed';

export default function HeroBanner({ isCollapsed: controlledIsCollapsed, onToggle: controlledOnToggle }) {
  const [internalIsCollapsed, setInternalIsCollapsed] = useState(() => {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  });

  // Listen to custom window event to allow toggling from Navbar
  useEffect(() => {
    function handleToggleEvent() {
      setInternalIsCollapsed((prev) => {
        const next = !prev;
        localStorage.setItem(STORAGE_KEY, String(next));
        return next;
      });
    }
    window.addEventListener('toggle-vat-hero-banner', handleToggleEvent);
    return () => window.removeEventListener('toggle-vat-hero-banner', handleToggleEvent);
  }, []);

  const isCollapsed = typeof controlledIsCollapsed === 'boolean' ? controlledIsCollapsed : internalIsCollapsed;

  function toggleBanner() {
    if (controlledOnToggle) {
      controlledOnToggle();
    } else {
      const next = !isCollapsed;
      setInternalIsCollapsed(next);
      localStorage.setItem(STORAGE_KEY, String(next));
    }
  }

  if (isCollapsed) {
    return (
      <div className="max-w-4xl mx-auto px-4 pt-4">
        <div className="bg-white/80 border border-ledger-slate/20 rounded-sm px-4 py-2 flex items-center justify-between text-xs text-slate-700 shadow-sm">
          <div className="flex items-center gap-2">
            <span role="img" aria-label="lightbulb">💡</span>
            <span className="font-medium">
              SRO-compliant VAT &amp; SD calculator for Bangladeshi SMEs &amp; F-Commerce.
            </span>
          </div>
          <button
            type="button"
            onClick={toggleBanner}
            className="text-ledger-green hover:underline font-semibold flex items-center gap-1 focus:outline-none"
          >
            <Info className="w-3.5 h-3.5" />
            <span>Show Info</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 pt-4">
      <div className="bg-white border-l-4 border-l-ledger-green border border-ledger-slate/25 rounded-sm p-5 sm:p-6 shadow-sm relative space-y-4">
        <button
          type="button"
          onClick={toggleBanner}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded transition-colors"
          title="Got It / Hide Intro"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pr-6 space-y-1">
          <h2 className="font-display text-lg sm:text-xl font-bold text-ink tracking-tight">
            Fast, Accurately Calculated VAT &amp; SD for Bangladeshi SMEs
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Designed for F-Commerce sellers, freelancers, and small businesses to calculate SRO-compliant tax rates, build multi-item customer quotes, and export plain-text invoices for WhatsApp &amp; Messenger.
          </p>
        </div>

        {/* Feature Badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            2026 NBR SRO Logic
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded-full font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-ledger-green" />
            100% Private (No Data Sent to Server)
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-50 border border-amber-200 text-amber-800 rounded-full font-medium">
            <Zap className="w-3.5 h-3.5 text-amber-600" />
            Offline-First PWA
          </span>
        </div>

        {/* Action Controls */}
        <div className="pt-2 flex items-center justify-between border-t border-dashed border-slate-200 text-xs">
          <span className="text-slate-400 font-mono">FY2025-26 Edition</span>
          <button
            type="button"
            onClick={toggleBanner}
            className="bg-ledger-green text-white px-3 py-1.5 rounded-sm hover:bg-ledger-greenDark transition-colors font-medium flex items-center gap-1.5 shadow-sm"
          >
            <span>Got It / Hide Intro</span>
            <ChevronDown className="w-3.5 h-3.5 rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
}
