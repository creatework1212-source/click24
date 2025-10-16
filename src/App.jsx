import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Dashboard from './pages/Dashboard'
import Campaigns from './pages/Campaigns'
import Affiliates from './pages/Affiliates'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
// ✅ Ensure yeh dono lines aapke App.jsx mein hain
import OffersLive from './pages/OffersLive'; 
import OffersApprove from './pages/OffersApprove';
import SmartOffers from './pages/SmartOffers';

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/affiliates" element={<Affiliates />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
          {/* ✅ Aapke routes bilkul sahi hain */}
        <Route path="/offers/live" element={<OffersLive />} />
        <Route path="/offers/approve" element={<OffersApprove />} />
        <Route path="/offers/smart_offer" element={<SmartOffers />} />
      </Routes>
    </MainLayout>
  )
}

export default App
