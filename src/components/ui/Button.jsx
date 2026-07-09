export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base =
    'inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ledger-green';

  const variants = {
    primary: 'bg-ledger-green text-white hover:bg-ledger-greenDark',
    outline: 'border border-ledger-slate/40 text-ink hover:bg-ledger-paper',
  };

  return (
    <button className={`${base} ${variants[variant] ?? variants.primary} ${className}`} {...props}>
      {children}
    </button>
  );
}
