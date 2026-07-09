export default function Card({ children, className = '' }) {
  return (
    <div
      className={`bg-white border border-ledger-slate/25 border-l-4 border-l-ledger-green rounded-sm p-5 ${className}`}
    >
      {children}
    </div>
  );
}
