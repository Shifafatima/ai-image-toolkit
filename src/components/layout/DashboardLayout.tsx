import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ChristmasLayer } from '@/seasonal/ChristmasLayer'; // seasonal

export function DashboardLayout() {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) {
      window.scrollTo({ top: 0 });
      return;
    }
    // Deep link like /privacy#cookies: the page mounts after the exit animation,
    // so poll briefly for the target element before scrolling to it.
    let tries = 0;
    const timer = window.setInterval(() => {
      const el = document.getElementById(decodeURIComponent(id));
      if (el || ++tries > 20) {
        window.clearInterval(timer);
        el?.scrollIntoView({ block: 'start' });
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [location.pathname, location.hash]);

  return (
    <div className={`app-bg flex min-h-screen flex-col${location.pathname.startsWith('/guides') ? ' paper' : ''}`}>
      <ChristmasLayer />
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 lg:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
