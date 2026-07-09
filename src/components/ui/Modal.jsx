import { useEffect } from 'react';

export default function Modal({ isOpen, onClose, title, children }) {
  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-ink/50 motion-reduce:transition-none cursor-default"
      />
      <div className="relative bg-white w-full max-w-md rounded-sm border border-ledger-slate/30 shadow-lg max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between px-5 py-4 border-b border-dashed border-ledger-slate/40">
          <h2 className="font-display text-lg font-semibold text-ink">{title}</h2>
          <button
            onClick={onClose}
            className="text-ledger-slate hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ledger-green rounded-sm px-2 py-1"
            aria-label="Close dialog"
          >
            &#x2715;
          </button>
        </div>
        <div className="p-5 font-body">{children}</div>
      </div>
    </div>
  );
}
