import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Dashboard } from './modules/Dashboard';
import { useTheme } from './hooks/useTheme';
import { useLinkPreload } from './hooks/useLinkPreload';
import { lazyWithRetry } from './lib/lazyWithRetry';
import { load } from './routes';
import { Seo } from './seo/Seo';

const Tools = lazyWithRetry(() => load.tools().then((m) => ({ default: m.Tools })));
const ToolRouter = lazyWithRetry(() => load.tool().then((m) => ({ default: m.ToolRouter })));
const Guides = lazyWithRetry(() => load.guides().then((m) => ({ default: m.Guides })));
const GuidePage = lazyWithRetry(() => load.guides().then((m) => ({ default: m.GuidePage })));
const About = lazyWithRetry(() => load.about().then((m) => ({ default: m.About })));
const Contact = lazyWithRetry(() => load.contact().then((m) => ({ default: m.Contact })));
const Faq = lazyWithRetry(() => load.faq().then((m) => ({ default: m.Faq })));
const HowItWorks = lazyWithRetry(() => load.howItWorks().then((m) => ({ default: m.HowItWorks })));
const Privacy = lazyWithRetry(() => load.privacy().then((m) => ({ default: m.Privacy })));
const Terms = lazyWithRetry(() => load.terms().then((m) => ({ default: m.Terms })));
const WhatsNew = lazyWithRetry(() => load.whatsNew().then((m) => ({ default: m.WhatsNew })));
const LandingRoute = lazyWithRetry(() => load.landing().then((m) => ({ default: m.LandingRoute })));

export default function App() {
  const { theme } = useTheme();
  useLinkPreload();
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
          {/* Landing pages, redirects from old links, and the not-found page. */}
          <Route path="*" element={<LandingRoute />} />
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
