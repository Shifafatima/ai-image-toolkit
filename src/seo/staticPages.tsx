/**
 * Renders the text pages (About, Privacy, Terms…) to HTML at build time, so the
 * served file carries the same words a visitor sees instead of a one-line
 * summary. Loaded only by vite-plugin-seo.ts; never part of the browser bundle.
 */
import type { ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { About } from '@/pages/About';
import { Contact } from '@/pages/Contact';
import { HowItWorks } from '@/pages/HowItWorks';
import { Privacy } from '@/pages/Privacy';
import { Terms } from '@/pages/Terms';

const STATIC_PAGES: Record<string, ComponentType> = {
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
        // framer-motion renders its starting state (opacity: 0); show the text instead.
        .replace(/ style="[^"]*"/g, '')
        // The form needs JavaScript. Without it, submitting would put the message in the URL.
        .replace(/<form[\s\S]*?<\/form>/g, ''),
    ]),
  );
}
