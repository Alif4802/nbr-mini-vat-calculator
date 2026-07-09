import Navbar from './components/layout/Navbar.jsx';
import Footer from './components/layout/Footer.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import DisclaimerModal from './components/calculator/DisclaimerModal.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-ledger-paper flex flex-col">
      <Navbar />
      <div className="flex-1 bg-ruled">
        <DashboardPage />
      </div>
      <Footer />
      <DisclaimerModal />
    </div>
  );
}
