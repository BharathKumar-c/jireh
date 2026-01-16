import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import HMSProductPage from './pages/HMSProductPage';
import EMRProductPage from './pages/EMRProductPage';
import MiniClinicsPage from './pages/MiniClinicsPage';
import HRMSProductPage from './pages/HRMSProductPage';
import TokenSystemPage from './pages/TokenSystemPage';
import CMSProductPage from './pages/CMSProductPage';
import CRMProductPage from './pages/CRMProductPage';
import SolutionsPage from './pages/SolutionsPage';
import FeaturesPage from './pages/FeaturesPage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import RequestDemoPage from './pages/RequestDemoPage';
import DemoSuccessPage from './pages/DemoSuccessPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/hms" element={<HMSProductPage />} />
        <Route path="/emr" element={<EMRProductPage />} />
        <Route path="/mini-clinics" element={<MiniClinicsPage />} />
        <Route path="/hrms" element={<HRMSProductPage />} />
        <Route path="/token-system" element={<TokenSystemPage />} />
        <Route path="/cms" element={<CMSProductPage />} />
        <Route path="/crm" element={<CRMProductPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/request-demo" element={<RequestDemoPage />} />
        <Route path="/request-demo/success" element={<DemoSuccessPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
