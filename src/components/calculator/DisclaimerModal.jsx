// src/components/calculator/DisclaimerModal.jsx
import { useState, useEffect } from 'react';
import Modal from '../ui/Modal.jsx';
import Button from '../ui/Button.jsx';
import { ExternalLink, ShieldAlert } from 'lucide-react';

const STORAGE_KEY = 'nbr_vat_disclaimer_dismissed';

export default function DisclaimerModal({ isOpen: controlledIsOpen, onClose: controlledOnClose }) {
  const [internalIsOpen, setInternalIsOpen] = useState(false);
  const [dontShowAgain, setDontShowAgain] = useState(false);

  useEffect(() => {
    // If controlled from outside (e.g. footer trigger link), respect props
    if (typeof controlledIsOpen === 'boolean') {
      setInternalIsOpen(controlledIsOpen);
      return;
    }

    // Otherwise auto-open unless user opted out in this browser session
    const isDismissed = sessionStorage.getItem(STORAGE_KEY) === 'true';
    if (!isDismissed) {
      setInternalIsOpen(true);
    }
  }, [controlledIsOpen]);

  function handleClose() {
    if (dontShowAgain) {
      sessionStorage.setItem(STORAGE_KEY, 'true');
    }
    if (controlledOnClose) {
      controlledOnClose();
    } else {
      setInternalIsOpen(false);
    }
  }

  const effectiveIsOpen = typeof controlledIsOpen === 'boolean' ? controlledIsOpen : internalIsOpen;

  return (
    <Modal isOpen={effectiveIsOpen} onClose={handleClose} title="Disclaimer & Indicative Use Notice">
      <div className="space-y-3 text-sm text-ink/80">
        <div className="flex items-start gap-2.5 bg-stamp/5 border border-stamp/20 p-3 rounded-sm text-stamp font-medium text-xs">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Unofficial SME/F-Commerce Utility — Not affiliated with NBR or any Government of Bangladesh revenue division.
          </span>
        </div>

        <p>
          This calculator is an independent, open-source tool designed for quick price checks. Figures shown are for <strong>indicative guidance only</strong>.
        </p>

        <p>
          VAT rates, Supplementary Duty (SD), and withholding rules (VDS) are amended by gazetted Statutory Regulatory Orders (SROs). Always verify final figures against official gazettes or consult a licensed VAT consultant before issuing tax invoices (Mushak 6.3) or filing returns (Mushak 9.1).
        </p>

        <div className="pt-2 border-t border-dashed border-slate-200">
          <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
            Official Verification Portals
          </span>
          <ul className="space-y-1 text-xs">
            <li>
              <a
                href="https://nbr.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ledger-green hover:underline flex items-center gap-1 font-medium"
              >
                National Board of Revenue (NBR) Official Website
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a
                href="http://www.bgpress.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-ledger-green hover:underline flex items-center gap-1 font-medium"
              >
                Bangladesh Government Press (Official Gazette SROs)
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>

        <div className="pt-3 flex items-center gap-2">
          <input
            id="dontShowAgain"
            type="checkbox"
            checked={dontShowAgain}
            onChange={(e) => setDontShowAgain(e.target.checked)}
            className="rounded border-slate-300 focus:ring-ledger-green text-ledger-green"
          />
          <label htmlFor="dontShowAgain" className="text-xs text-slate-600 cursor-pointer select-none">
            Don&apos;t show again this session
          </label>
        </div>
      </div>

      <div className="mt-5 flex justify-end">
        <Button onClick={handleClose}>I Understand</Button>
      </div>
    </Modal>
  );
}
