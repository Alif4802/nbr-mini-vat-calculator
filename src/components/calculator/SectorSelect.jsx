import { useCalculatorStore } from '../../store/calculatorStore.js';
import { SECTOR_RATES } from '../../config/vatRates.config.js';

export default function SectorSelect() {
  const sectorId = useCalculatorStore((s) => s.sectorId);
  const applySectorPreset = useCalculatorStore((s) => s.applySectorPreset);

  return (
    <div>
      <label htmlFor="sector" className="block text-sm font-medium text-slate-700 mb-1">
        Sector / Category
      </label>
      <select
        id="sector"
        value={sectorId}
        onChange={(e) => applySectorPreset(e.target.value)}
        className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-slate-500"
      >
        {SECTOR_RATES.map((sector) => (
          <option key={sector.id} value={sector.id}>
            {sector.label}
          </option>
        ))}
      </select>
      <p className="text-xs text-slate-400 mt-1">
        Auto-fills the rate below — you can still edit it manually.
      </p>
    </div>
  );
}
