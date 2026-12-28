import { useEffect } from 'react';
import { preloadRoute } from '@/routes';

const linkFrom = (e: Event) => {
  const a = (e.target as Element | null)?.closest?.('a');
  return a && a.origin === window.location.origin ? a : null;
};

/**
 * Fetches a page's code when the visitor points at, touches or tabs to its link.
 * If a clicked page is still downloading after a moment, the loader badge shows
 * (html.page-loading, styled in index.html) while the current page stays up.
 */
export function useLinkPreload() {
  useEffect(() => {
    const seen = new Set<string>();
    const onIntent = (e: Event) => {
      const a = linkFrom(e);
      if (!a || seen.has(a.pathname)) return;
      const { pathname } = a;
      seen.add(pathname);
      preloadRoute(pathname).catch(() => seen.delete(pathname));
    };

    const html = document.documentElement;
    let latest = 0;
    let timer = 0;
    const onClick = (e: MouseEvent) => {
      const a = linkFrom(e);
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const click = ++latest;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => html.classList.add('page-loading'), 150);
      const done = () => {
        if (click !== latest) return; // a newer click owns the badge
        window.clearTimeout(timer);
        html.classList.remove('page-loading');
      };
      preloadRoute(a.pathname).then(done, done);
    };

    const events = ['pointerover', 'touchstart', 'focusin'] as const;
    events.forEach((n) => document.addEventListener(n, onIntent, { passive: true }));
    document.addEventListener('click', onClick);
    return () => {
      events.forEach((n) => document.removeEventListener(n, onIntent));
      document.removeEventListener('click', onClick);
      window.clearTimeout(timer);
      html.classList.remove('page-loading');
    };
  }, []);
}
