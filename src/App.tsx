import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { SakinaProvider, useSakina } from './context/SakinaContext';
import { LoadingScreen } from './components/LoadingScreen';
import { ToastContainer } from './components/ui/SakinaPrimitives';
import { LandingPage } from './pages/LandingPage';

const OnboardingPage = lazy(() => import('./pages/OnboardingPage').then((m) => ({ default: m.OnboardingPage })));
const AppLayout = lazy(() => import('./components/layout/AppLayout').then((m) => ({ default: m.AppLayout })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const ProtectionPage = lazy(() => import('./pages/ProtectionPage').then((m) => ({ default: m.ProtectionPage })));
const DistractionControlPage = lazy(() =>
  import('./pages/DistractionControlPage').then((m) => ({ default: m.DistractionControlPage }))
);
const FocusModePage = lazy(() => import('./pages/FocusModePage').then((m) => ({ default: m.FocusModePage })));
const FamilyPage = lazy(() => import('./pages/FamilyPage').then((m) => ({ default: m.FamilyPage })));
const AccountabilityPage = lazy(() =>
  import('./pages/AccountabilityPage').then((m) => ({ default: m.AccountabilityPage }))
);
const ReportsPage = lazy(() => import('./pages/ReportsPage').then((m) => ({ default: m.ReportsPage })));
const CompanionPage = lazy(() => import('./pages/CompanionPage').then((m) => ({ default: m.CompanionPage })));
const IntegrityPage = lazy(() => import('./pages/IntegrityPage').then((m) => ({ default: m.IntegrityPage })));
const NotificationsPage = lazy(() =>
  import('./pages/NotificationsPage').then((m) => ({ default: m.NotificationsPage }))
);
const SettingsPage = lazy(() => import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })));

const RouteFallback: React.FC = () => (
  <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-app-muted">
    <div className="w-8 h-8 rounded-full border-2 border-[#244C3C]/20 border-t-[#244C3C] animate-spin" />
  </div>
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const AppEntryRedirect: React.FC = () => {
  const { state } = useSakina();
  return <Navigate to={state.onboardingCompleted ? '/app/dashboard' : '/app/onboarding'} replace />;
};

const SakinaRoutes: React.FC = () => {
  const [showInitialLoader, setShowInitialLoader] = useState(() => {
    try {
      return !sessionStorage.getItem('sakina_intro_seen');
    } catch {
      return true;
    }
  });

  const handleLoaderDone = () => {
    try {
      sessionStorage.setItem('sakina_intro_seen', '1');
    } catch {
      // Ignore storage error
    }
    setShowInitialLoader(false);
  };

  return (
    <>
      {showInitialLoader && <LoadingScreen onComplete={handleLoaderDone} />}
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/app" element={<AppEntryRedirect />} />
          <Route path="/app/onboarding" element={<OnboardingPage />} />
          <Route path="/app" element={<AppLayout />}>
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="protection" element={<ProtectionPage />} />
            <Route path="distraction-control" element={<DistractionControlPage />} />
            <Route path="focus" element={<FocusModePage />} />
            <Route path="family" element={<FamilyPage />} />
            <Route path="accountability" element={<AccountabilityPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="companion" element={<CompanionPage />} />
            <Route path="integrity" element={<IntegrityPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <ToastContainer />
    </>
  );
};

export function App() {
  return (
    <SakinaProvider>
      <BrowserRouter>
        <SakinaRoutes />
      </BrowserRouter>
    </SakinaProvider>
  );
}

export default App;
