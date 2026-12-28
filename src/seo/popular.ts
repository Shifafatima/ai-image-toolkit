/**
 * Internal links to the pages that already get search impressions (from Search
 * Console, Dec 2026). Linking to them from the homepage, every tool page and
 * every guide tells Google they matter and helps visitors find them.
 *
 * Node-safe: no React / browser imports (used by vite-plugin-seo.ts too).
 */
import { guideBySlug } from './guides';
import { POPULAR_PAGES, type PopularLink } from './popularPages';

export { POPULAR_PAGES, type PopularLink };

/** The guide that explains a landing page's task in depth. */
const GUIDE_SLUG_FOR_PAGE: Record<string, string> = {
  '/passport-photo-2x2': 'us-passport-photo-requirements',
  '/compress-image-to-20kb': 'compress-image-to-specific-file-size',
  '/compress-image-to-50kb': 'compress-image-to-specific-file-size',
  '/compress-image-to-100kb': 'compress-image-to-specific-file-size',
  '/compress-image-to-200kb': 'compress-image-to-specific-file-size',
  '/remove-background-from-logo': 'transparent-background-turns-black',
  '/remove-background-from-signature': 'transparent-background-turns-black',
  '/png-to-jpg': 'transparent-background-turns-black',
  '/jpg-to-png': 'transparent-background-turns-black',
  '/product-photo-white-background': 'white-background-product-photos',
  '/resize-image-for-etsy': 'etsy-listing-photo-size',
};

/** The in-depth guide for a landing page, if there is one. */
export function guideLinkFor(path: string): PopularLink | undefined {
  const g = guideBySlug(GUIDE_SLUG_FOR_PAGE[path] ?? '');
  if (g) return { href: `/guides/${g.slug}`, label: g.h1 };
  return undefined;
}

export const popularExcept = (path: string) => POPULAR_PAGES.filter((l) => l.href !== path);
