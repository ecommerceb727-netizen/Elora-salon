import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import {BrandIntroOverlay} from './components/BrandIntroOverlay';
import {Layout} from './components/Layout';
import {SalonProvider} from './context/SalonContext';
import {BookPage} from './pages/BookPage';
import {CheckoutPage} from './pages/CheckoutPage';
import {ContactPage} from './pages/ContactPage';
import {FaqPage} from './pages/FaqPage';
import {FirstVisitPage} from './pages/FirstVisitPage';
import {HomePage} from './pages/HomePage';
import {JournalPage} from './pages/JournalPage';
import {LocationPage} from './pages/LocationPage';
import {ServicesPage} from './pages/ServicesPage';
import {ShopPage} from './pages/ShopPage';
import {TeamPage} from './pages/TeamPage';

export default function App() {
  return (
    <BrowserRouter>
      <SalonProvider>
        <BrandIntroOverlay />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/book" element={<BookPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/journal/:slug" element={<JournalPage />} />
            <Route path="/first-visit" element={<FirstVisitPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/location" element={<LocationPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </SalonProvider>
    </BrowserRouter>
  );
}
