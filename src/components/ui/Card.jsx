// src/components/ui/Card.jsx
export default function Card({ children, className = '' }) {
  return (
    <div
      className={`bg-white border border-ledger-slate/30 border-l-4 border-l-ledger-green rounded-sm p-5 sm:p-6 shadow-xs transition-shadow hover:shadow-sm ${className}`}
    >
      {children}
    </div>
  );
}
