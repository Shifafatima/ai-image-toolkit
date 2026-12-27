/**
 * Renders the text pages (About, Privacy, Terms…) to HTML at build time, so the
 * served file carries the same words a visitor sees instead of a one-line
 * summary. Loaded only by vite-plugin-seo.ts; never part of the browser bundle.
 */
import type { ComponentType } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server';
import { About } from '@/pages/About';
import { STEPS, FEATURES, USE_CASES } from '@/lib/homeContent';
import { Tools } from '@/modules/Tools';
import { Contact } from '@/pages/Contact';
import { HowItWorks } from '@/pages/HowItWorks';
import { Privacy } from '@/pages/Privacy';
import { Terms } from '@/pages/Terms';

/** The home page's text without its live tool, which cannot run at build time. */
function HomeText() {
  return (
    <>
      <h1>Remove image backgrounds 100% automatically</h1>
      <p>
        Drop in a photo and get a clean, transparent cutout. The AI runs on your own device, so the
        image never leaves this browser tab. No upload, no sign-up, no watermark.
      </p>
      {[
        { heading: 'Three steps, start to finish', items: STEPS },
        { heading: 'See it on every kind of subject', items: USE_CASES },
        { heading: 'Why Lumacut', items: FEATURES },
      ].map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.items.map((i) => (
            <div key={i.title}>
              <h3>{i.title}</h3>
              <p>{i.body}</p>
            </div>
          ))}
        </section>
      ))}
    </>
  );
}

const STATIC_PAGES: Record<string, ComponentType> = {
  '/': HomeText,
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
        // framer-motion renders its starting state (opacity: 0); show the text instead.
        .replace(/ style="[^"]*"/g, '')
        // The form needs JavaScript. Without it, submitting would put the message in the URL.
        .replace(/<form[\s\S]*?<\/form>/g, ''),
    ]),
  );
}
