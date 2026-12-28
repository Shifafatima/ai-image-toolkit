/**
 * Renders the text pages (About, Privacy, Terms…) to HTML at build time, so the
 * served file carries the same words a visitor sees instead of a one-line
 * summary. Loaded only by vite-plugin-seo.ts; never part of the browser bundle.
 */
import type { ComponentType } from 'react';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import App from '@/App';
import { About } from '@/pages/About';
import { Tools } from '@/modules/Tools';
import { Contact } from '@/pages/Contact';
import { HowItWorks } from '@/pages/HowItWorks';
import { Privacy } from '@/pages/Privacy';
import { Terms } from '@/pages/Terms';

const STATIC_PAGES: Record<string, ComponentType> = {
  '/tools': Tools,
  '/about': About,
  '/contact': Contact,
  '/how-it-works': HowItWorks,
  '/privacy': Privacy,
  '/terms': Terms,
};

export function renderStaticPages(): Record<string, string> {
  return Object.fromEntries(
    Object.entries(STATIC_PAGES).map(([path, Page]) => [
      path,
      renderToStaticMarkup(
        <StaticRouter location={path}>
          <Page />
        </StaticRouter>,
      )
        // Inline styles only drive animations; crawlers need just the text.
        .replace(/ style="[^"]*"/g, '')
        // The form needs JavaScript. Without it, submitting would put the message in the URL.
        .replace(/<form[\s\S]*?<\/form>/g, ''),
    ]),
  );
}

/** The whole home page, ready for hydrateRoot in main.tsx: visible before any script runs. */
export function renderHome(): string {
  return renderToString(
    <StaticRouter location="/">
      <App />
    </StaticRouter>,
  );
}
