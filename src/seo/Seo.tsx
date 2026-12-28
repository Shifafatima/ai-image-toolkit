import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Keeps <head> in sync with the current route on client-side navigation.
 * The build-time prerender writes the same tags into each route's HTML, so the
 * first page needs nothing. The page texts (head.ts → content.ts) are only
 * downloaded once the visitor moves to another page.
 */
export function Seo() {
  const { pathname } = useLocation();
  const first = useRef(pathname);

  useEffect(() => {
    // The dev server has no prerendered tags, so it always sets them.
    if (first.current === pathname && !import.meta.env.DEV) return;
    first.current = '';
    let current = true;
    import('./head').then((m) => current && m.applyHead(pathname)).catch(() => {});
    return () => {
      current = false;
    };
  }, [pathname]);

  return null;
}
