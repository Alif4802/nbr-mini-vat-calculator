export default function Toggle({
  id,
  label,
  checked,
  onChange,
  description,
  className = '',
  ...props
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-center gap-2 cursor-pointer">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="rounded border-slate-300 focus:ring-2 focus:ring-ledger-green"
          {...props}
        />
        <span className="text-sm font-medium text-slate-700">{label}</span>
      </label>
      {description && (
        <p className="text-xs text-ledger-slate mt-1 ml-6">{description}</p>
      )}
    </div>
  );
}
