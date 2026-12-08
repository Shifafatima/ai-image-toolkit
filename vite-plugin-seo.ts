/**
 * Build-time SEO/GEO for a client-rendered SPA — no SSR needed.
 *
 * After `vite build` it writes, from src/seo/content.ts:
 *  - dist/<route>/index.html for every route, each with its own <title>,
 *    description, canonical, Open Graph/Twitter tags, JSON-LD, and a static
 *    text snapshot inside #root (React replaces it on load). Search engines and
 *    AI crawlers that do not execute JavaScript read this snapshot.
 *  - dist/404.html (noindex)
 *  - dist/sitemap.xml, dist/robots.txt, dist/llms.txt
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import {
  NOT_FOUND,
  PAGES,
  SITE,
  TOOL_SEO,
  absUrl,
  fullTitle,
  jsonLd,
  type PageSeo,
} from './src/seo/content';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function headTags(p: PageSeo, siteUrl: string): string {
  const url = absUrl(siteUrl, p.path);
  const title = esc(fullTitle(p));
  const desc = esc(p.description);
  const img = absUrl(siteUrl, SITE.ogImage);
  return [
    p.path !== '/404' ? `<link rel="canonical" href="${url}" />` : '',
    `<meta name="robots" content="${p.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    `<script type="application/ld+json" id="ld-json">${JSON.stringify(jsonLd(p, siteUrl)).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

/** Plain semantic HTML that mirrors the page's key content. */
function snapshot(p: PageSeo): string {
  const toolLinks = Object.entries(TOOL_SEO)
    .map(([slug, t]) => `<li><a href="/tool/${slug}">${esc(t.h1)}</a></li>`)
    .join('');
  const steps = p.steps?.length
    ? `<h2>How to use the ${esc(p.h1)}</h2><ol>${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>`
    : '';
  const faqs = p.faqs?.length
    ? `<h2>Frequently asked questions</h2><dl>${p.faqs
        .map((f) => `<dt><strong>${esc(f.q)}</strong></dt><dd>${esc(f.a)}</dd>`)
        .join('')}</dl>`
    : '';
  return `<div class="mx-auto max-w-3xl px-4 py-16 text-slate-600" data-seo-snapshot>
      <header><a href="/"><strong>${esc(SITE.name)}</strong></a></header>
      <main>
        <h1>${esc(p.h1)}</h1>
        <p>${esc(p.intro)}</p>
        ${steps}
        ${faqs}
        <nav aria-label="Image tools"><h2>Free image tools</h2><ul>${toolLinks}</ul></nav>
      </main>
      <footer><a href="/about">About</a> · <a href="/faq">FAQ</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/contact">Contact</a></footer>
    </div>`;
}

function render(template: string, p: PageSeo, siteUrl: string): string {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(fullTitle(p))}</title>`)
    .replace(
      /<meta name="description"[^>]*>/,
      `<meta name="description" content="${esc(p.description)}" />`,
    )
    .replace('</head>', `    ${headTags(p, siteUrl)}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${snapshot(p)}</div>`);
}

function sitemap(siteUrl: string): string {
  const today = new Date().toISOString().slice(0, 10);
  const urls = PAGES.filter((p) => !p.noindex)
    .map(
      (p) =>
        `  <url><loc>${absUrl(siteUrl, p.path)}</loc><lastmod>${today}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority.toFixed(1)}</priority></url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function robots(siteUrl: string): string {
  // Explicitly welcome search + AI answer-engine crawlers (GEO): being quoted
  // by ChatGPT / Claude / Perplexity / Google AI Overviews drives traffic.
  const aiBots = [
    'Googlebot',
    'Bingbot',
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-SearchBot',
    'Claude-User',
    'PerplexityBot',
    'Perplexity-User',
    'Google-Extended',
    'Applebot-Extended',
    'CCBot',
  ];
  return [
    ...aiBots.map((b) => `User-agent: ${b}\nAllow: /\n`),
    'User-agent: *\nAllow: /\n',
    `Sitemap: ${absUrl(siteUrl, '/sitemap.xml')}`,
    '',
  ].join('\n');
}

/** llms.txt — a concise, Markdown map of the site for LLMs (llmstxt.org). */
function llmsTxt(siteUrl: string): string {
  const home = PAGES.find((p) => p.path === '/')!;
  const tools = PAGES.filter((p) => p.kind === 'tool')
    .map((p) => `- [${p.h1}](${absUrl(siteUrl, p.path)}): ${p.description}`)
    .join('\n');
  const pages = PAGES.filter((p) => p.kind === 'page')
    .map((p) => `- [${p.h1}](${absUrl(siteUrl, p.path)}): ${p.description}`)
    .join('\n');
  const faqs = home.faqs!.map((f) => `- **${f.q}** ${f.a}`).join('\n');
  return `# ${SITE.name}

> ${home.intro}

Key facts:
- Price: free, no account, no watermark, no usage limits.
- Privacy: images are processed locally in the browser (WebGPU / WebAssembly) and never uploaded.
- Formats: JPG, PNG, WEBP in; PNG, JPG, WEBP out (PNG/WEBP keep transparency).
- Works on desktop and mobile browsers; works offline once cached.

## Tools
${tools}

## Pages
${pages}

## FAQ
${faqs}
`;
}

export function seoPrerender(siteUrl: string): Plugin {
  let outDir = 'dist';
  return {
    name: 'seo-prerender',
    apply: 'build',
    configResolved(c) {
      outDir = path.resolve(c.root, c.build.outDir);
    },
    closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      const template = fs.readFileSync(indexPath, 'utf8');
      for (const p of PAGES) {
        const file =
          p.path === '/' ? indexPath : path.join(outDir, p.path.slice(1), 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, render(template, p, siteUrl));
      }
      fs.writeFileSync(path.join(outDir, '404.html'), render(template, NOT_FOUND, siteUrl));
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap(siteUrl));
      fs.writeFileSync(path.join(outDir, 'robots.txt'), robots(siteUrl));
      fs.writeFileSync(path.join(outDir, 'llms.txt'), llmsTxt(siteUrl));
      if (siteUrl.includes('example.com')) {
        this.warn(
          `VITE_SITE_URL is not set — canonical URLs and sitemap use ${siteUrl}. Set it to your real domain before deploying.`,
        );
      }
      console.log(`\n[seo] prerendered ${PAGES.length} routes + 404, sitemap.xml, robots.txt, llms.txt`);
    },
  };
}
