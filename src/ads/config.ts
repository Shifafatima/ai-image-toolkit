/**
 * Advertising + analytics configuration — everything is driven by env vars so
 * nothing changes in code when you get approved. See .env.example.
 *
 * Until VITE_ADSENSE_CLIENT is set:
 *  - dev  → slots render a dashed "Ad slot" placeholder (so you can see layout)
 *  - prod → slots render nothing at all (no empty boxes for reviewers/users)
 */
const env = import.meta.env;

/** e.g. "ca-pub-1234567890123456" */
export const ADSENSE_CLIENT: string = (env.VITE_ADSENSE_CLIENT || '').trim();

export const ADS_ENABLED = /^ca-pub-\d{10,}$/.test(ADSENSE_CLIENT);
export const SHOW_AD_PLACEHOLDERS = !ADS_ENABLED && env.DEV;

/** Named placements → AdSense ad-unit slot IDs (create one "Display ad" unit per name). */
export const AD_SLOTS = {
  /** Below a tool's workspace / result — highest-intent moment. */
  afterTool: (env.VITE_AD_SLOT_AFTER_TOOL || '').trim(),
  /** Inside the long-form SEO/FAQ content below a tool or landing page. */
  inContent: (env.VITE_AD_SLOT_IN_CONTENT || '').trim(),
  /** Home page, between sections. */
  home: (env.VITE_AD_SLOT_HOME || '').trim(),
  /** Guide articles (3–4 per article). Falls back to the in-content unit. */
  article: (env.VITE_AD_SLOT_ARTICLE || env.VITE_AD_SLOT_IN_CONTENT || '').trim(),
} as const;

export type AdPlacement = keyof typeof AD_SLOTS;

/** Contact email shown on Contact/Privacy/Terms. Cloudflare Email Routing forwards it; VITE_CONTACT_EMAIL overrides. */
export const CONTACT_EMAIL: string = (env.VITE_CONTACT_EMAIL || 'support@lumacuttools.com').trim();
