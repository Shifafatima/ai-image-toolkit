import { Navigate, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Dashboard } from './modules/Dashboard';
import { Tools } from './modules/Tools';
import { ToolRouter } from './modules/ToolRouter';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Faq } from './pages/Faq';
import { HowItWorks } from './pages/HowItWorks';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { WhatsNew } from './pages/WhatsNew';
import { NotFound } from './pages/NotFound';
import { useTheme } from './hooks/useTheme';
import { Seo } from './seo/Seo';
import { LANDINGS, REDIRECTS } from './seo/content';
import { LandingPage } from './pages/LandingPage';
import { GuidePage, Guides } from './pages/Guides';

export default function App() {
  const { theme } = useTheme();
  return (
    <>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/tool/:slug" element={<ToolRouter />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/guides/:slug" element={<GuidePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/whats-new" element={<WhatsNew />} />
          {LANDINGS.map((p) => (
            <Route key={p.path} path={p.path} element={<LandingPage page={p} />} />
          ))}
          {Object.entries(REDIRECTS).map(([from, to]) => (
            <Route key={from} path={from} element={<Navigate to={to} replace />} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <Seo />

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            borderRadius: '12px',
            background: theme === 'dark' ? 'rgba(20,22,34,0.9)' : 'rgba(255,255,255,0.9)',
            color: theme === 'dark' ? '#f1f5f9' : '#1e293b',
            backdropFilter: 'blur(12px)',
            border:
              theme === 'dark'
                ? '1px solid rgba(255,255,255,0.1)'
                : '1px solid rgba(0,0,0,0.06)',
          },
        }}
      />
    </>
  );
}
