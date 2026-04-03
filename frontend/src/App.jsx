import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { LangProvider, useLang } from './i18n';
import './styles/global.css';

// Pages
import LanguageSelectPage from './pages/LanguageSelectPage';
import LandingPage from './pages/LandingPage';
import BuilderPage from './pages/BuilderPage';
import DashboardPage from './pages/DashboardPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';
import CVPreviewPage from './pages/CVPreviewPage';

// Layout
import Navbar from './components/layout/Navbar';

// ─── Protected route for admin ─────────────────────────────────────────────────
function RequireAdmin({ children }) {
  const token = localStorage.getItem('adminToken');
  if (!token) return <Navigate to="/admin/login" replace />;
  return children;
}

// ─── App shell (inside LangProvider so useLang works) ─────────────────────────
function AppShell() {
  const { lang, setLang } = useLang();
  const navigate = useNavigate();
  const location = useLocation();

  // If no language chosen yet → show language picker
  if (!lang) {
    return (
      <LanguageSelectPage
        onSelect={(l) => {
          setLang(l);
          // Don't navigate — React re-render will drop this branch
        }}
      />
    );
  }

  // Pages that should NOT show the navbar
  const noNavRoutes = ['/admin/login'];
  const showNav = !noNavRoutes.includes(location.pathname);

  return (
    <>
      {showNav && <Navbar />}
      <Routes>
        <Route path="/"             element={<LandingPage />} />
        <Route path="/builder"      element={<BuilderPage />} />
        <Route path="/dashboard"    element={<DashboardPage />} />
        <Route path="/cv/:id"       element={<CVPreviewPage />} />
        <Route path="/admin/login"  element={<AdminLoginPage />} />
        <Route path="/admin"        element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
        {/* Fallback */}
        <Route path="*"             element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

// ─── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <LangProvider>
        <AppShell />
      </LangProvider>
    </BrowserRouter>
  );
}
