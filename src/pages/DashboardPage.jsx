// src/pages/DashboardPage.jsx
import { useState } from 'react';
import InputPanel from '../components/calculator/InputPanel.jsx';
import ResultsPanel from '../components/calculator/ResultsPanel.jsx';
import MultiItemInvoice from '../components/calculator/MultiItemInvoice.jsx';
import { useCalculatorStore } from '../store/calculatorStore.js';
import { Calculator, Receipt } from 'lucide-react';

export default function DashboardPage() {
  const [activeMode, setActiveMode] = useState('single'); // 'single' | 'multi'
  const basePrice = useCalculatorStore((s) => s.basePrice);
  const hasCalculation = basePrice > 0;

  return (
    <main className="max-w-4xl mx-auto px-4 py-6 font-sans">
      {/* Tactile Ledger Segment Control Tabs */}
      <div className="flex items-center justify-center mb-6">
        <div className="bg-white border border-ledger-slate/30 p-1 rounded-sm inline-flex gap-1 shadow-xs">
          <button
            type="button"
            onClick={() => setActiveMode('single')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-sm text-xs font-semibold tracking-tight transition-all ${
              activeMode === 'single'
                ? 'bg-ledger-green text-white shadow-xs'
                : 'text-ink/70 hover:text-ink hover:bg-ledger-paper/60'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>Single Item Calculator</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveMode('multi')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-sm text-xs font-semibold tracking-tight transition-all ${
              activeMode === 'multi'
                ? 'bg-ledger-green text-white shadow-xs'
                : 'text-ink/70 hover:text-ink hover:bg-ledger-paper/60'
            }`}
          >
            <Receipt className="w-3.5 h-3.5" />
            <span>Multi-Item Quick Quote</span>
          </button>
        </div>
      </div>

      {activeMode === 'single' ? (
        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Results reflows above inputs on mobile when a calculation exists */}
          <div className={hasCalculation ? 'order-2 md:order-1' : 'order-1'}>
            <InputPanel />
          </div>
          <div className={hasCalculation ? 'order-1 md:order-2' : 'order-2'}>
            <ResultsPanel />
          </div>
        </div>
      ) : (
        <MultiItemInvoice />
      )}
    </main>
  );
}
