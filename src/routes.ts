import { TOOL_LOADERS } from '@/modules/toolLoaders';

/**
 * Code for every page except the home page, one chunk each. The home page is in
 * the main bundle because it is prerendered and must work right away.
 */
export const load = {
  tools: () => import('./modules/Tools'),
  tool: () => import('./modules/ToolRouter'),
  guides: () => import('./pages/Guides'),
  about: () => import('./pages/About'),
  contact: () => import('./pages/Contact'),
  faq: () => import('./pages/Faq'),
  howItWorks: () => import('./pages/HowItWorks'),
  privacy: () => import('./pages/Privacy'),
  terms: () => import('./pages/Terms'),
  whatsNew: () => import('./pages/WhatsNew'),
  landing: () => import('./pages/LandingPage'),
};

const BY_PATH: Record<string, () => Promise<unknown>> = {
  '/tools': load.tools,
  '/guides': load.guides,
  '/about': load.about,
  '/contact': load.contact,
  '/faq': load.faq,
  '/how-it-works': load.howItWorks,
  '/privacy': load.privacy,
  '/terms': load.terms,
  '/whats-new': load.whatsNew,
};

/** Downloads the code a page needs, so it can appear without a loading state. */
export async function preloadRoute(pathname: string): Promise<void> {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return;
  if (BY_PATH[path]) await BY_PATH[path]();
  else if (path.startsWith('/guides/')) await load.guides();
  else if (path.startsWith('/tool/')) await Promise.all([load.tool(), TOOL_LOADERS[path.slice(6)]?.()]);
  else await load.landing().then((m) => m.preloadLanding(path));
}
