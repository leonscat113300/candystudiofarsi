import React, { Suspense, lazy, useEffect } from 'react';
import {
  HashRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router-dom';
import { PublicLayout } from './layouts/PublicLayout';
import { AboutUs } from '../pages/public/AboutUs';
import { BrainChallenge } from '../pages/public/BrainChallenge';
import { ColorWorld } from '../pages/public/ColorWorld';
import { Contact } from '../pages/public/Contact';
import { GameDetailView } from '../pages/public/GameDetailView';
import { Games } from '../pages/public/Games';
import { Home } from '../pages/public/Home';
import { TeamMemberDetail } from '../pages/public/TeamMemberDetail';

const AdminLayout = lazy(() =>
  import('./layouts/AdminLayout').then((m) => ({ default: m.AdminLayout }))
);
const Dashboard = lazy(() =>
  import('../pages/admin/Dashboard').then((m) => ({ default: m.Dashboard }))
);
const GamesManagement = lazy(() =>
  import('../pages/admin/GamesManagement').then((m) => ({
    default: m.GamesManagement,
  }))
);
const GameEditor = lazy(() =>
  import('../pages/admin/GameEditor').then((m) => ({ default: m.GameEditor }))
);
const CategoriesManagement = lazy(() =>
  import('../pages/admin/CategoriesManagement').then((m) => ({
    default: m.CategoriesManagement,
  }))
);
const DownloadsManagement = lazy(() =>
  import('../pages/admin/DownloadsManagement').then((m) => ({
    default: m.DownloadsManagement,
  }))
);
const WebsiteContent = lazy(() =>
  import('../pages/admin/WebsiteContent').then((m) => ({
    default: m.WebsiteContent,
  }))
);
const StudioContact = lazy(() =>
  import('../pages/admin/StudioContact').then((m) => ({
    default: m.StudioContact,
  }))
);
const SEOSettings = lazy(() =>
  import('../pages/admin/SEOSettings').then((m) => ({ default: m.SEOSettings }))
);
const GeneralSettings = lazy(() =>
  import('../pages/admin/GeneralSettings').then((m) => ({
    default: m.GeneralSettings,
  }))
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const DynamicGameRoute: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  return <GameDetailView slug={slug || ''} />;
};

const RouteFallback: React.FC = () => (
  <div className="min-h-screen bg-[#151123] flex items-center justify-center text-[#cbc3d6] text-sm">
    یه لحظه، داره باز می‌شه...
  </div>
);

export const AppRouter: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Public Website Routes (6 approved screens + dynamic game slug support) */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/games" element={<Games />} />
            <Route path="/games/brain-challenge" element={<BrainChallenge />} />
            <Route path="/games/color-world" element={<ColorWorld />} />
            <Route path="/games/:slug" element={<DynamicGameRoute />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/about/team/:slug" element={<TeamMemberDetail />} />
            <Route path="/contact" element={<Contact />} />
          </Route>

          {/* Admin Panel Routes (9 approved screens) */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="games" element={<GamesManagement />} />
            <Route path="games/new" element={<GameEditor />} />
            <Route path="games/:id/edit" element={<GameEditor />} />
            <Route path="categories" element={<CategoriesManagement />} />
            <Route path="downloads" element={<DownloadsManagement />} />
            <Route path="content" element={<WebsiteContent />} />
            <Route path="studio-contact" element={<StudioContact />} />
            <Route path="seo" element={<SEOSettings />} />
            <Route path="settings" element={<GeneralSettings />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
};
