// src/App.jsx
import { useState } from 'react';
import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import HeroBanner from './components/layout/HeroBanner.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import DisclaimerModal from './components/calculator/DisclaimerModal.jsx';
import { useUrlSync } from './hooks/useUrlSync.js';

export default function App() {
  // Sync URL query parameters bidirectionally with Zustand store
  useUrlSync();

  const [isDisclaimerOpen, setIsDisclaimerOpen] = useState(undefined);

  return (
    <div className="min-h-screen bg-ledger-paper flex flex-col font-sans">
      <Navbar />
      <div className="flex-1 bg-ruled">
        <HeroBanner />
        <DashboardPage />
      </div>
      <Footer onOpenDisclaimer={() => setIsDisclaimerOpen(true)} />
      <DisclaimerModal
        isOpen={isDisclaimerOpen}
        onClose={() => setIsDisclaimerOpen(false)}
      />
    </div>
  );
}
