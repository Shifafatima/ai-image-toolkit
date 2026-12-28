/**
 * Internal links to the pages that already get search impressions (from Search
 * Console, Dec 2026). Separate from popular.ts, which needs the full guides, so
 * the home page can list them without downloading every article. Node-safe.
 */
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
