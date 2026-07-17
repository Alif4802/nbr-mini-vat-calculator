import { useCalculatorStore } from '../../store/calculatorStore.js';
import { SECTOR_RATES } from '../../config/vatRates.config.js';
import Select from '../ui/Select.jsx';

export default function SectorSelect() {
  const sectorId = useCalculatorStore((s) => s.sectorId);
  const applySectorPreset = useCalculatorStore((s) => s.applySectorPreset);

  const options = SECTOR_RATES.map((sector) => ({
    value: sector.id,
    label: sector.label,
  }));

  return (
    <Select
      id="sector"
      label="Sector / Category"
      value={sectorId}
      onChange={(e) => applySectorPreset(e.target.value)}
      options={options}
      hint="Auto-fills the rate below — you can still edit it manually."
    />
  );
}
