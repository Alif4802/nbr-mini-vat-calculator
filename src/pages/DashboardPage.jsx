// src/pages/DashboardPage.jsx
import InputPanel from '../components/calculator/InputPanel.jsx';
import ResultsPanel from '../components/calculator/ResultsPanel.jsx';
import { useCalculatorStore } from '../store/calculatorStore.js';

export default function DashboardPage() {
  const basePrice = useCalculatorStore((s) => s.basePrice);
  const hasCalculation = basePrice > 0;

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-6 items-start">
        {/* Results reflows above inputs on mobile if user has typed a price */}
        <div className={hasCalculation ? 'order-2 md:order-1' : 'order-1'}>
          <InputPanel />
        </div>
        <div className={hasCalculation ? 'order-1 md:order-2' : 'order-2'}>
          <ResultsPanel />
        </div>
      </div>
    </main>
  );
}
