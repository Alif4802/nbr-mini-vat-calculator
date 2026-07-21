// src/components/calculator/TruncatedBaseToggle.jsx
import { useCalculatorStore } from '../../store/calculatorStore.js';
import { getSectorById } from '../../config/vatRates.config.js';
import Toggle from '../ui/Toggle.jsx';

export default function TruncatedBaseToggle() {
  const sectorId = useCalculatorStore((s) => s.sectorId);
  const truncationEnabled = useCalculatorStore((s) => s.truncationEnabled);
  const truncationPercent = useCalculatorStore((s) => s.truncationPercent);
  const setField = useCalculatorStore((s) => s.setField);

  const sector = getSectorById(sectorId);

  // Render only if the sector supports truncation
  if (!sector.truncated) return null;

  return (
    <div className="border-t border-slate-100 pt-4">
      <Toggle
        id="truncationEnabled"
        label={`Apply Truncated Base (${truncationPercent}%)`}
        checked={truncationEnabled}
        onChange={(e) => setField('truncationEnabled', e.target.checked)}
        description={
          truncationEnabled
            ? `VAT will be calculated on ${truncationPercent}% of the base price.`
            : 'Toggle to apply VAT on a reduced base percentage.'
        }
      />
    </div>
  );
}
