import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE, absUrl, fullTitle, jsonLd, pageByPath } from './content';

export const SITE_URL: string = import.meta.env.VITE_SITE_URL || SITE.defaultUrl;

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = value;
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Keeps <head> in sync with the current route on client-side navigation.
 * The build-time prerender writes the same tags into each route's HTML, so
 * crawlers see them without running JS; this keeps them right after SPA nav.
 */
export function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    const p = pageByPath(pathname);
    const url = absUrl(SITE_URL, p.path === '/404' ? pathname : p.path);
    const title = fullTitle(p);
    const image = absUrl(SITE_URL, p.guide?.cover?.src ?? SITE.ogImage);

    document.title = title;
    setMeta('name', 'description', p.description);
    setMeta('name', 'robots', p.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    setLink('canonical', url);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', p.description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', p.description);
    setMeta('name', 'twitter:image', image);

    let script = document.getElementById('ld-json') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'ld-json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd(p, SITE_URL));
  }, [pathname]);

  return null;
}
