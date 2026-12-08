/**
 * Injects advertising, analytics and webmaster-verification tags into
 * index.html (dev + build) — only for the env vars that are set — and writes
 * dist/ads.txt. Because the SEO prerender reads the built index.html, every
 * prerendered route inherits these tags.
 *
 *   VITE_ADSENSE_CLIENT    ca-pub-XXXXXXXXXXXXXXXX → AdSense script + account meta + ads.txt
 *   VITE_GA_ID             G-XXXXXXX → GA4 with Consent Mode v2 (denied by default in EEA/UK/CH)
 *   VITE_CF_BEACON_TOKEN   Cloudflare Web Analytics (cookieless, no consent needed)
 *   VITE_GSC_VERIFICATION  Google Search Console HTML-tag token
 *   VITE_BING_VERIFICATION Bing Webmaster Tools msvalidate.01 token
 *
 * EEA/UK/CH consent: AdSense → Privacy & messaging → create a "European
 * regulations" message (Google-certified CMP). It is served by the same
 * AdSense script, so no extra code is needed here.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { HtmlTagDescriptor, Plugin } from 'vite';

// EEA + UK + Switzerland — where consent is required before ad/analytics storage.
const CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT',
  'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO',
  'GB', 'CH',
];

const clean = (v?: string) => (v || '').trim();

export function marketingTags(env: Record<string, string>): Plugin {
  const adsClient = clean(env.VITE_ADSENSE_CLIENT);
  const adsOk = /^ca-pub-\d{10,}$/.test(adsClient);
  const gaId = clean(env.VITE_GA_ID);
  const cfToken = clean(env.VITE_CF_BEACON_TOKEN);
  const gsc = clean(env.VITE_GSC_VERIFICATION);
  const bing = clean(env.VITE_BING_VERIFICATION);
  let outDir = 'dist';

  return {
    name: 'marketing-tags',
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir);
    },
    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = [];
      const meta = (name: string, content: string) =>
        tags.push({ tag: 'meta', attrs: { name, content }, injectTo: 'head' });

      if (gsc) meta('google-site-verification', gsc);
      if (bing) meta('msvalidate.01', bing);

      if (adsOk || gaId) {
        // Consent Mode v2 defaults must run before any Google tag.
        tags.push({
          tag: 'script',
          injectTo: 'head-prepend',
          children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500,region:${JSON.stringify(CONSENT_REGIONS)}});
gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});`,
        });
      }

      if (adsOk) {
        meta('google-adsense-account', adsClient);
        tags.push({
          tag: 'script',
          attrs: {
            async: true,
            src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsClient}`,
            crossorigin: 'anonymous',
          },
          injectTo: 'head',
        });
      }

      if (gaId) {
        tags.push({
          tag: 'script',
          attrs: { async: true, src: `https://www.googletagmanager.com/gtag/js?id=${gaId}` },
          injectTo: 'head',
        });
        tags.push({
          tag: 'script',
          children: `gtag('js',new Date());gtag('config',${JSON.stringify(gaId)});`,
          injectTo: 'head',
        });
      }

      if (cfToken) {
        tags.push({
          tag: 'script',
          attrs: {
            defer: true,
            src: 'https://static.cloudflareinsights.com/beacon.min.js',
            'data-cf-beacon': JSON.stringify({ token: cfToken }),
          },
          injectTo: 'body',
        });
      }
      return tags;
    },
    closeBundle() {
      if (!fs.existsSync(outDir)) return;
      const pub = adsClient.replace(/^ca-/, '');
      const body = adsOk
        ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`
        : '# ads.txt — set VITE_ADSENSE_CLIENT to generate your AdSense line.\n';
      fs.writeFileSync(path.join(outDir, 'ads.txt'), body);
    },
  };
}
