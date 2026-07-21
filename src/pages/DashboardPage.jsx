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
    <main className="max-w-4xl mx-auto px-4 py-6">
      {/* Mode Switcher Tabs */}
      <div className="flex items-center justify-center mb-6">
        <div className="bg-slate-200/80 p-1 rounded-md inline-flex gap-1 border border-slate-300/50 shadow-inner">
          <button
            type="button"
            onClick={() => setActiveMode('single')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-sm text-xs font-semibold transition-all ${
              activeMode === 'single'
                ? 'bg-white text-ledger-green shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            Single Item Calculator
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('multi')}
            className={`flex items-center gap-1.5 px-4 py-1.5 rounded-sm text-xs font-semibold transition-all ${
              activeMode === 'multi'
                ? 'bg-white text-ledger-green shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Receipt className="w-3.5 h-3.5" />
            Multi-Item Invoice Builder
          </button>
        </div>
      </div>

      {activeMode === 'single' ? (
        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* Results reflows above inputs on mobile if user has typed a price */}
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
