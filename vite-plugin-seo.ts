/**
 * Build-time SEO/GEO for a client-rendered SPA — no SSR needed.
 *
 * After `vite build` it writes, from src/seo/content.ts:
 *  - dist/<route>/index.html for every route, each with its own <title>,
 *    description, canonical, Open Graph/Twitter tags, JSON-LD, and a static
 *    text snapshot inside #root (React replaces it on load). The home page is
 *    the exception: it is rendered in full and hydrated. Search engines and
 *    AI crawlers that do not execute JavaScript read this snapshot.
 *  - dist/404.html (noindex)
 *  - dist/sitemap.xml, dist/robots.txt, dist/llms.txt, dist/_redirects
 *
 * The text pages (About, Privacy…) are rendered from their React components, so
 * their full text is in the HTML (see src/seo/staticPages.tsx).
 */
import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { createServer, type Plugin } from 'vite';
import type { Block } from './src/seo/guides';
import { authorOf } from './src/seo/authors';
import { CHANGELOG } from './src/seo/changelog';
import {
  GUIDES,
  NOT_FOUND,
  PAGES,
  REDIRECTS,
  SITE,
  TOOL_SEO,
  absUrl,
  fullTitle,
  jsonLd,
  type PageSeo,
} from './src/seo/content';
import { guideLinkFor, popularExcept } from './src/seo/popular';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function headTags(p: PageSeo, siteUrl: string): string {
  const url = absUrl(siteUrl, p.path);
  const title = esc(fullTitle(p));
  const desc = esc(p.description);
  // A guide with a cover photo shares that photo; everything else shares the site card.
  const cover = p.guide?.cover;
  const img = absUrl(siteUrl, cover?.src ?? SITE.ogImage);
  return [
    p.path !== '/404' ? `<link rel="canonical" href="${url}" />` : '',
    `<meta name="robots" content="${p.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:width" content="${cover?.width ?? 1200}" />`,
    `<meta property="og:image:height" content="${cover?.height ?? 630}" />`,
    cover ? `<meta property="og:image:alt" content="${esc(cover.alt)}" />` : '',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${desc}" />`,
    `<meta name="twitter:image" content="${img}" />`,
    `<script type="application/ld+json" id="ld-json">${JSON.stringify(jsonLd(p, siteUrl)).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

function blockHtml(b: Block): string {
  switch (b.type) {
    case 'h2':
      return `<h2>${esc(b.text)}</h2>`;
    case 'p':
      return `<p>${esc(b.text)}</p>`;
    case 'cta':
      return `<p>${esc(b.text)} <a href="${esc(b.href)}"><strong>${esc(b.label)}</strong></a></p>`;
    case 'tip':
      return `<p><strong>Tip:</strong> ${esc(b.text)}</p>`;
    case 'ul':
      return `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
    case 'ol':
      return `<ol>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ol>`;
    case 'figure':
      return `<figure><img src="${esc(b.src)}" alt="${esc(b.alt)}" width="${b.width}" height="${b.height}" loading="lazy" /><figcaption>${esc(b.caption)}</figcaption></figure>`;
    case 'table':
      return `<table><caption>${esc(b.caption)}</caption><thead><tr>${b.head.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`).join('')}</tbody></table>`;
  }
}

/** Plain semantic HTML that mirrors the page's key content. */
function snapshot(p: PageSeo, body?: string): string {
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
        ${
          p.guide
            ? `<article><h1>${esc(p.h1)}</h1><p><small>By ${esc(authorOf(p.guide.author).name)} · Published <time datetime="${p.guide.published}">${p.guide.published}</time> · Updated <time datetime="${p.guide.updated}">${p.guide.updated}</time></small></p>${p.guide.cover ? `<figure><img src="${esc(p.guide.cover.src)}" alt="${esc(p.guide.cover.alt)}" width="${p.guide.cover.width}" height="${p.guide.cover.height}" />${p.guide.cover.credit ? `<figcaption>Photo: ${esc(p.guide.cover.credit)}</figcaption>` : ''}</figure>` : ''}<p>${esc(p.intro)}</p>${p.guide.body.map(blockHtml).join('')}${p.guide.sources?.length ? `<h2>Sources</h2><ol>${p.guide.sources.map((s) => `<li><a href="${esc(s.url)}" rel="noopener">${esc(s.title)}</a></li>`).join('')}</ol>` : ''}<p><a href="${esc(p.guide.toolHref ?? `/tool/${p.guide.tool}`)}">${esc(p.guide.toolLabel)}</a></p><h2>Written by ${esc(authorOf(p.guide.author).name)}</h2><p>${esc(authorOf(p.guide.author).bio)}${authorOf(p.guide.author).linkedin ? ` <a href="${esc(authorOf(p.guide.author).linkedin!)}" rel="noopener">LinkedIn</a>` : ''}</p></article>`
            : body ?? `<h1>${esc(p.h1)}</h1><p>${esc(p.intro)}</p>${p.checked ? `<p><small>Sizes last checked <time datetime="${p.checked}">${p.checked}</time></small></p>` : ''}`
        }
        ${p.path === '/guides' ? `<ul>${GUIDES.map((g) => `<li><a href="/guides/${g.slug}">${esc(g.h1)}</a>: ${esc(g.description)}</li>`).join('')}</ul>` : ''}
        ${p.path === '/whats-new' ? CHANGELOG.map((e) => `<h2><time datetime="${e.date}">${e.date}</time></h2><ul>${e.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`).join('') : ''}
        ${steps}
        ${p.details?.map(blockHtml).join('') ?? ''}
        ${faqs}
        ${(() => { const g = guideLinkFor(p.path); return g ? `<p>Read the guide: <a href="${esc(g.href)}">${esc(g.label)}</a></p>` : ''; })()}
        <nav aria-label="Popular guides and tools"><h2>Popular guides and tools</h2><ul>${popularExcept(p.path).map((l) => `<li><a href="${esc(l.href)}">${esc(l.label)}</a></li>`).join('')}</ul></nav>
        <nav aria-label="Image tools"><h2>Free image tools</h2><ul>${toolLinks}</ul></nav>
      </main>
      <footer><a href="/guides">Guides</a> · <a href="/about">About</a> · <a href="/faq">FAQ</a> · <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a> · <a href="/contact">Contact</a></footer>
    </div>`;
}

interface RenderOptions {
  /** Main content of a text page. */
  body?: string;
  /** The complete home page, to be hydrated. */
  home?: string;
  /** <link rel="modulepreload"> tags for the page's own code. */
  preload?: string;
}

function render(
  template: string,
  p: PageSeo,
  siteUrl: string,
  { body, home, preload = '' }: RenderOptions = {},
): string {
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(fullTitle(p))}</title>`)
    .replace(
      /<meta name="description"[^>]*>/,
      `<meta name="description" content="${esc(p.description)}" />`,
    )
    .replace('</head>', `    ${headTags(p, siteUrl)}${preload}\n  </head>`)
    .replace('<div id="root"></div>', () =>
      home
        ? `<div id="root" data-prerendered>${home}</div>`
        : `<div id="root">${snapshot(p, body)}</div>`,
    );
}

function sitemap(siteUrl: string): string {
  // Only emit <lastmod> where we know the real date (guides). Stamping every
  // page with the build date teaches Google to ignore lastmod altogether.
  const urls = PAGES.filter((p) => !p.noindex)
    .map(
      (p) =>
        `  <url><loc>${absUrl(siteUrl, p.path)}</loc>${p.guide ? `<lastmod>${p.guide.updated}</lastmod>` : ''}<changefreq>${p.changefreq}</changefreq><priority>${p.priority.toFixed(1)}</priority></url>`,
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
  const guides = PAGES.filter((p) => p.kind === 'article')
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

## Guides
${guides}

## Pages
${pages}

## FAQ
${faqs}
`;
}

/** HTML of the text pages, rendered from the real React components (path → HTML). */
async function staticPages(
  root: string,
  mode: string,
): Promise<{ home: string; bodies: Record<string, string> }> {
  const server = await createServer({
    configFile: false,
    root,
    mode,
    appType: 'custom',
    logLevel: 'error',
    plugins: [react()],
    resolve: { alias: { '@': path.resolve(root, 'src') } },
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, watch: null },
  });
  try {
    const mod = await server.ssrLoadModule('/src/seo/staticPages.tsx');
    return { home: mod.renderHome(), bodies: mod.renderStaticPages() };
  } finally {
    await server.close();
  }
}

const TOOL_FILES: Record<string, string> = {
  'background-remover': 'BackgroundRemover',
  'crop-resize': 'CropResize',
  compressor: 'Compressor',
  converter: 'Converter',
  upscaler: 'Upscaler',
  'background-editor': 'BackgroundEditor',
  watermark: 'Watermark',
  batch: 'BatchProcessing',
  social: 'SocialMedia',
};
const PAGE_FILES: Record<string, string> = {
  '/tools': 'src/modules/Tools.tsx',
  '/guides': 'src/pages/Guides.tsx',
  '/about': 'src/pages/About.tsx',
  '/contact': 'src/pages/Contact.tsx',
  '/faq': 'src/pages/Faq.tsx',
  '/how-it-works': 'src/pages/HowItWorks.tsx',
  '/privacy': 'src/pages/Privacy.tsx',
  '/terms': 'src/pages/Terms.tsx',
  '/whats-new': 'src/pages/WhatsNew.tsx',
};

/** Source files whose code a page needs (mirrors src/routes.ts). */
function sourcesOf(p: PageSeo): string[] {
  const tool = (slug: string) => `src/modules/${TOOL_FILES[slug]}.tsx`;
  if (PAGE_FILES[p.path]) return [PAGE_FILES[p.path]];
  if (p.guide) return [PAGE_FILES['/guides']];
  if (p.path.startsWith('/tool/')) return ['src/modules/ToolRouter.tsx', tool(p.path.slice(6))];
  return ['src/pages/LandingPage.tsx', ...(p.tool ? [tool(p.tool)] : [])];
}

/** dist/_redirects (read by Cloudflare): permanent redirects for pages that were merged into a tool. */
function redirects(): string {
  return `${Object.entries(REDIRECTS).map(([from, to]) => `${from} ${to} 301`).join('\n')}\n`;
}

export function seoPrerender(siteUrl: string): Plugin {
  let outDir = 'dist';
  let root = process.cwd();
  let mode = 'production';
  /** Source file → the built files it needs (its chunk plus everything that imports). */
  const filesFor = new Map<string, string[]>();
  let entryFiles = new Set<string>();

  /** The page's own code, fetched alongside the main bundle instead of after it. */
  const preloadTags = (p: PageSeo) => {
    const files = sourcesOf(p).flatMap((src) => {
      const found = filesFor.get(src);
      if (!found) throw new Error(`[seo] no built chunk for ${src} (needed by ${p.path})`);
      return found;
    });
    return Array.from(new Set(files))
      .filter((f) => !entryFiles.has(f))
      .map((f) => `\n    <link rel="modulepreload" crossorigin href="/${f}" />`)
      .join('');
  };
  return {
    name: 'seo-prerender',
    apply: 'build',
    configResolved(c) {
      root = c.root;
      mode = c.mode;
      outDir = path.resolve(c.root, c.build.outDir);
    },
    generateBundle(_, bundle) {
      const closure = (file: string, seen = new Set<string>()): Set<string> => {
        const chunk = bundle[file];
        if (seen.has(file) || chunk?.type !== 'chunk') return seen;
        seen.add(file);
        chunk.imports.forEach((f) => closure(f, seen));
        return seen;
      };
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'chunk') continue;
        const files = closure(chunk.fileName);
        if (chunk.isEntry) entryFiles = files;
        for (const id of chunk.moduleIds) {
          filesFor.set(path.relative(root, id).replace(/\\/g, '/'), Array.from(files));
        }
      }
    },
    async closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      const template = fs.readFileSync(indexPath, 'utf8');
      const { home, bodies } = await staticPages(root, mode);
      for (const p of PAGES) {
        const file =
          p.path === '/' ? indexPath : path.join(outDir, p.path.slice(1), 'index.html');
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(
          file,
          render(template, p, siteUrl, {
            body: bodies[p.path],
            home: p.path === '/' ? home : undefined,
            preload: p.path === '/' ? '' : preloadTags(p),
          }),
        );
      }
      fs.writeFileSync(path.join(outDir, '404.html'), render(template, NOT_FOUND, siteUrl));
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap(siteUrl));
      fs.writeFileSync(path.join(outDir, '_redirects'), redirects());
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
