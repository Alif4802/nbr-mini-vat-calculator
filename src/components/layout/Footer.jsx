// src/components/layout/Footer.jsx
import { ShieldCheck, Github } from 'lucide-react';

export default function Footer({ onOpenDisclaimer }) {
  return (
    <footer className="mt-10 border-t border-dashed border-ledger-slate/30 py-6 text-center text-xs text-ledger-slate">
      <div className="max-w-4xl mx-auto px-4 space-y-2">
        <p className="max-w-2xl mx-auto">
          Unofficial tool — not affiliated with any Bangladesh government revenue body. Indicative calculations only; verify against current gazetted SROs or a licensed accountant before filing.
        </p>
        <div className="flex items-center justify-center gap-4 text-xs font-medium pt-1">
          <button
            type="button"
            onClick={onOpenDisclaimer}
            className="text-ledger-green hover:underline flex items-center gap-1 focus:outline-none"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Disclaimer &amp; Legal Notice
          </button>
          <span>&middot;</span>
          <a
            href="https://github.com/Alif4802/nbr-mini-vat-calculator"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 hover:text-slate-900 hover:underline flex items-center gap-1"
          >
            <Github className="w-3.5 h-3.5" />
            Open Source (MIT)
          </a>
        </div>
      </div>
    </footer>
  );
}
