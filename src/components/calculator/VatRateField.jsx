import { useCalculatorStore } from '../../store/calculatorStore.js';
import { getSectorById } from '../../config/vatRates.config.js';
import Input from '../ui/Input.jsx';

export default function VatRateField() {
  const vatRate = useCalculatorStore((s) => s.vatRate);
  const sectorId = useCalculatorStore((s) => s.sectorId);
  const setField = useCalculatorStore((s) => s.setField);
  const sector = getSectorById(sectorId);

  return (
    <Input
      id="vatRate"
      label="VAT Rate (%)"
      type="number"
      step="0.1"
      min="0"
      value={vatRate}
      onChange={(e) => setField('vatRate', parseFloat(e.target.value) || 0)}
      hint={sector.sourceRef ? `Source: ${sector.sourceRef}` : undefined}
    />
  );
}
