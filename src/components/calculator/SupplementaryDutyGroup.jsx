import { useCalculatorStore } from '../../store/calculatorStore.js';
import Toggle from '../ui/Toggle.jsx';
import Input from '../ui/Input.jsx';

export default function SupplementaryDutyGroup() {
  const sdEnabled = useCalculatorStore((s) => s.sdEnabled);
  const sdRate = useCalculatorStore((s) => s.sdRate);
  const setField = useCalculatorStore((s) => s.setField);

  return (
    <div className="border-t border-slate-100 pt-4">
      <Toggle
        id="sdEnabled"
        label="Apply Supplementary Duty (SD)"
        checked={sdEnabled}
        onChange={(e) => setField('sdEnabled', e.target.checked)}
      />

      {sdEnabled && (
        <div className="mt-2">
          <Input
            id="sdRate"
            label="SD Rate (%)"
            type="number"
            step="0.1"
            min="0"
            value={sdRate}
            onChange={(e) => setField('sdRate', parseFloat(e.target.value) || 0)}
            hint="SD applies to excise-type/discouraged goods and is layered on top of the value before VAT is calculated."
          />
        </div>
      )}
    </div>
  );
}
