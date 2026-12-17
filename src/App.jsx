// Founder Command production refresh — force current owner cockpit bundle onto canonical site.
import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import RouteMeta from './components/RouteMeta.jsx';
import Home from './pages/Home.jsx';
import AutoEdge from './pages/AutoEdge.jsx';
import OwnerCommandCenter from './pages/OwnerCommandCenter.jsx';
import FounderPasswordReset from './pages/FounderPasswordReset.jsx';
import CreatorCommerce from './pages/CreatorCommerce.jsx';
import MisfitAIV2 from './pages/MisfitAIV2.jsx';
import SnapSite from './pages/SnapSite.jsx';
import ShopifyAgenticAudit from './pages/ShopifyAgenticAudit.jsx';
import WorldForge from './pages/WorldForge.jsx';
import GTAHub from './pages/GTAHub.jsx';
import GamingHub from './pages/GamingHub.jsx';
import HeirOS from './pages/HeirOS.jsx';
import RoadsGarageOSV2 from './pages/RoadsGarageOSV2.jsx';
import RoadsAdminGate from './pages/RoadsAdminGate.jsx';
import TylerWardLive from './pages/TylerWardLive.jsx';
import BusinessScrub from './pages/BusinessScrub.jsx';
import Agency from './pages/Agency.jsx';
import Products from './pages/Products.jsx';
import Operator from './pages/Operator.jsx';
import CoffeeLaunchConsole from './pages/CoffeeLaunchConsole.jsx';
import GoldenEssence from './pages/GoldenEssence.jsx';
import GoldenEssenceMobile from './pages/GoldenEssenceMobile.jsx';
import LegalOSMigration from './pages/LegalOSMigration.jsx';

const goldenEssenceSections = new Set(['about', 'services', 'policies', 'contact']);

function ResponsiveGoldenEssence() {
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(() => window.matchMedia('(max-width: 767px)').matches);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const sync = (event) => setIsMobile(event.matches);
    setIsMobile(media.matches);
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!isMobile) return;
    const segment = location.pathname.split('/').filter(Boolean).at(-1);
    const section = goldenEssenceSections.has(segment) ? segment : 'home';
    const timer = window.setTimeout(() => {
      document.title = 'Golden Essence Therapeutics';
      document.getElementById(section)?.scrollIntoView({ block: 'start' });
    }, 40);
    return () => window.clearTimeout(timer);
  }, [isMobile, location.pathname]);

  return isMobile ? <GoldenEssenceMobile /> : <GoldenEssence />;
}

export default function App() {
  return (
    <Router>
      <RouteMeta />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auto-edge" element={<AutoEdge />} />
        <Route path="/scrub" element={<BusinessScrub />} />
        <Route path="/agency" element={<Agency />} />
        <Route path="/products" element={<Products />} />
        <Route path="/operator" element={<Operator />} />
        <Route path="/portfolio/golden-essence" element={<ResponsiveGoldenEssence />} />
        <Route path="/portfolio/golden-essence/about" element={<ResponsiveGoldenEssence />} />
        <Route path="/portfolio/golden-essence/services" element={<ResponsiveGoldenEssence />} />
        <Route path="/portfolio/golden-essence/policies" element={<ResponsiveGoldenEssence />} />
        <Route path="/portfolio/golden-essence/contact" element={<ResponsiveGoldenEssence />} />
        <Route path="/portfolio/golden-essence-mobile" element={<GoldenEssenceMobile />} />
        <Route path="/shopify-ai-audit" element={<ShopifyAgenticAudit />} />
        <Route path="/signal" element={<WorldForge />} />
        <Route path="/worldforge" element={<Navigate to="/signal" replace />} />
        <Route path="/gta" element={<GTAHub />} />
        <Route path="/gaming" element={<GamingHub />} />
        <Route path="/command" element={<OwnerCommandCenter />} />
        <Route path="/legal-os" element={<LegalOSMigration />} />
        <Route path="/command-reset" element={<FounderPasswordReset />} />
        <Route path="/heir" element={<HeirOS />} />
        <Route path="/creator-commerce" element={<CreatorCommerce />} />
        <Route path="/misfit-ai-v2" element={<MisfitAIV2 />} />
        <Route path="/rig-radar" element={<RoadsGarageOSV2 />} />
        <Route path="/roads" element={<Navigate to="/rig-radar" replace />} />
        <Route path="/roads/admin" element={<RoadsAdminGate />} />
        <Route path="/coffee/admin" element={<CoffeeLaunchConsole />} />
        <Route path="/roads-garage" element={<Navigate to="/rig-radar" replace />} />
        <Route path="/tyler-ward" element={<TylerWardLive />} />
        <Route path="/tyler" element={<Navigate to="/tyler-ward" replace />} />
        <Route path="/quotelink" element={<SnapSite />} />
        <Route path="/snapsite" element={<Navigate to="/quotelink" replace />} />
        <Route path="/explore" element={<Navigate to="/products" replace />} />
        <Route path="/portfolio" element={<Navigate to="/products" replace />} />
        <Route path="*" element={<Navigate to="/products" replace />} />
      </Routes>
    </Router>
  );
}
