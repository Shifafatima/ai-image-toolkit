/**
 * Internal links to the pages that already get search impressions (from Search
 * Console, Dec 2026). Linking to them from the homepage, every tool page and
 * every guide tells Google they matter and helps visitors find them.
 *
 * Node-safe: no React / browser imports (used by vite-plugin-seo.ts too).
 */
import { guideBySlug } from './guides';

export interface PopularLink {
  href: string;
  label: string;
}

export const POPULAR_PAGES: PopularLink[] = [
  { href: '/guides/us-passport-photo-requirements', label: 'US passport photo size & rules' },
  { href: '/passport-photo-2x2', label: '2x2 passport photo maker' },
  { href: '/guides/sublimation-image-size-and-dpi', label: 'Sublimation mug size chart' },
  { href: '/compress-image-to-50kb', label: 'Compress image to 50KB' },
  { href: '/compress-image-to-100kb', label: 'Compress image to 100KB' },
  { href: '/compress-image-to-200kb', label: 'Compress image to 200KB' },
  { href: '/compress-image-to-20kb', label: 'Compress image to 20KB' },
  { href: '/remove-background-from-signature', label: 'Remove background from signature' },
  { href: '/remove-background-from-logo', label: 'Remove background from logo' },
];

/** The guide that explains a landing page's task in depth. */
const GUIDE_SLUG_FOR_PAGE: Record<string, string> = {
  '/passport-photo-2x2': 'us-passport-photo-requirements',
  '/compress-image-to-20kb': 'compress-image-to-specific-file-size',
  '/compress-image-to-30kb': 'compress-image-to-specific-file-size',
  '/compress-image-to-50kb': 'compress-image-to-specific-file-size',
  '/compress-image-to-100kb': 'compress-image-to-specific-file-size',
  '/compress-image-to-200kb': 'compress-image-to-specific-file-size',
  '/compress-image-to-500kb': 'compress-image-to-specific-file-size',
  '/compress-image-to-1mb': 'compress-image-to-specific-file-size',
  '/remove-background-from-logo': 'jpg-vs-png-vs-webp',
  '/remove-background-from-signature': 'jpg-vs-png-vs-webp',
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
