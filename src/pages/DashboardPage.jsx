import Card from '../components/ui/Card.jsx';
import PriceInputField from '../components/calculator/PriceInputField.jsx';
import PriceTypeToggle from '../components/calculator/PriceTypeToggle.jsx';
import SectorSelect from '../components/calculator/SectorSelect.jsx';
import VatRateField from '../components/calculator/VatRateField.jsx';
import SupplementaryDutyGroup from '../components/calculator/SupplementaryDutyGroup.jsx';
import WithholdingVatGroup from '../components/calculator/WithholdingVatGroup.jsx';
import BreakdownTable from '../components/calculator/BreakdownTable.jsx';

export default function DashboardPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="space-y-4">
          <PriceInputField />
          <PriceTypeToggle />
          <SectorSelect />
          <VatRateField />
          <SupplementaryDutyGroup />
          <WithholdingVatGroup />
        </Card>

        <div>
          <BreakdownTable />
        </div>
      </div>
    </main>
  );
}
