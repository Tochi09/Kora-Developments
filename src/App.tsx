import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CurrencyProvider } from './context/CurrencyContext';
import { BuyerDossierProvider } from './context/BuyerDossierContext';
import { Layout } from './components/Layout';
import { OverviewPage } from './pages/OverviewPage';
import { DevelopmentsPage } from './pages/DevelopmentsPage';
import { DevelopmentDetailPage } from './pages/DevelopmentDetailPage';
import { ConstructionPage } from './pages/ConstructionPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { AdvisoryPage } from './pages/AdvisoryPage';
import { TrackRecordPage } from './pages/TrackRecordPage';
import { InquirePage } from './pages/InquirePage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <CurrencyProvider>
        <BuyerDossierProvider>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/developments" element={<DevelopmentsPage />} />
              <Route
                path="/developments/:slug"
                element={<DevelopmentDetailPage />}
              />
              <Route path="/construction" element={<ConstructionPage />} />
              <Route path="/calculator" element={<CalculatorPage />} />
              <Route path="/advisory" element={<AdvisoryPage />} />
              <Route path="/track-record" element={<TrackRecordPage />} />
              <Route path="/inquire" element={<InquirePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BuyerDossierProvider>
      </CurrencyProvider>
    </BrowserRouter>
  );
}
