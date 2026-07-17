export default function Input({
  id,
  label,
  value,
  onChange,
  hint,
  type = 'text',
  inputMode,
  min,
  max,
  step,
  placeholder,
  className = '',
  ...props
}) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-ledger-green focus:border-transparent ${className}`}
        {...props}
      />
      {hint && <p className="text-xs text-ledger-slate mt-1">{hint}</p>}
    </div>
  );
}
