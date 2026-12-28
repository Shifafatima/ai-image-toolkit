import { Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { ChunkErrorBoundary } from './ChunkErrorBoundary';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

// useLayoutEffect warns when the home page is rendered at build time.
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export function DashboardLayout() {
  const location = useLocation();
  const firstPath = useRef<string | null>(location.pathname);

  // Entrance animations (.fade-up) start with the first navigation, so the
  // landing page is simply there instead of fading in.
  useIsoLayoutEffect(() => {
    if (location.pathname !== firstPath.current) document.documentElement.classList.add('navigated');
  }, [location.pathname]);

  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) {
      // The first page may already have been scrolled while its code loaded.
      if (location.pathname === firstPath.current) return;
      firstPath.current = null;
      window.scrollTo({ top: 0 });
      return;
    }
    // Deep link like /privacy#cookies: the page may still be mounting,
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
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 lg:px-6">
        {/* The boundary stays mounted across pages: during a navigation the old
            page remains visible until the next one is ready. A full screen high,
            so the footer never shows first and then jumps down. */}
        <Suspense fallback={
            <div className="flex min-h-screen justify-center pt-32" role="status" aria-label="Loading">
              <Loader2 className="h-10 w-10 animate-spin text-brand-500" />
            </div>
          }>
          <ChunkErrorBoundary key={location.pathname}>
            <div className="fade-up">
              <Outlet />
            </div>
          </ChunkErrorBoundary>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
