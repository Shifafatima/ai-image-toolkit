import { Routes, Route, Navigate } from 'react-router-dom';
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
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme } = useTheme();
  return (
    <>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/tool/:slug" element={<ToolRouter />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>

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
