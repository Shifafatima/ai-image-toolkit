/**
 * Single source of truth for SEO + GEO (generative-engine optimisation).
 *
 * Used in two places:
 *  - at runtime by <Seo> (title, meta, canonical, JSON-LD on every route change)
 *    and by <ToolSeoContent> (visible how-to + FAQ under each tool);
 *  - at build time by the `seoPrerender` Vite plugin, which writes a static
 *    index.html per route with the right <head> and a crawlable text snapshot,
 *    plus sitemap.xml and llms.txt. AI crawlers (GPTBot, ClaudeBot,
 *    PerplexityBot…) do not run JavaScript, so this snapshot is what they read.
 *
 * Keep this file free of React / browser imports — vite.config.ts imports it.
 */

import { LANDINGS, REDIRECTS } from './landings';
import { authorOf } from './authors';
import { GUIDES, guideText, type Guide } from './guides';

export { LANDINGS, REDIRECTS, GUIDES };

export const SITE = {
  name: 'Lumacut',
  tagline: 'Free AI Image Toolkit: runs 100% in your browser',
  /** Production domain; VITE_SITE_URL overrides it (e.g. for a staging deploy). */
  defaultUrl: 'https://lumacuttools.com',
  ogImage: '/og-image.png',
  locale: 'en_US',
  twitter: '',
} as const;

export interface Faq {
  q: string;
  a: string;
}

export interface PageSeo {
  path: string;
  /** <title>, ideally ≤ 60 chars. Brand is appended automatically. */
  title: string;
  /** Meta description, ideally 140–160 chars. */
  description: string;
  h1: string;
  /** One-paragraph, self-contained answer — the bit LLMs quote. */
  intro: string;
  steps?: string[];
  faqs?: Faq[];
  priority: number;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  /** 'tool' pages get SoftwareApplication + HowTo schema; 'article' pages get Article schema. */
  kind: 'home' | 'tool' | 'page' | 'article';
  /** Articles: the guide this page renders. */
  guide?: Guide;
  noindex?: boolean;
  /** Intent landing pages: which tool to embed and its preset. */
  tool?: string;
  preset?: ToolPreset;
  /** Size pages: the day the sizes were last checked against the platform's help pages (YYYY-MM-DD). */
  checked?: string;
}

/** Initial settings a landing page passes to a tool. */
export interface ToolPreset {
  /** Compressor: target file size in KB. */
  targetKB?: number;
  /** Compressor / Converter: output format. */
  format?: 'png' | 'jpeg' | 'webp';
  /** Background editor: solid background colour. */
  color?: string;
  /** Crop & resize: exact output size in pixels (locks the crop to this ratio). */
  width?: number;
  height?: number;
}

const PRIVACY_LINE =
  'Everything runs locally in your browser. Images are never uploaded to a server, there is no sign-up and no watermark.';

export const TOOL_SEO: Record<string, Omit<PageSeo, 'path' | 'priority' | 'changefreq' | 'kind'>> = {
  'background-remover': {
    title: 'Remove Background from Image Free: AI Background Remover',
    description:
      'Remove the background from any photo with AI that runs on your own device. Free, no sign-up, no watermark, no upload. Download a transparent PNG or WEBP.',
    h1: 'AI Background Remover',
    intro: `Lumacut's background remover is a free online tool that automatically erases the background from a photo and exports a transparent PNG or WEBP. A segmentation model runs on your own CPU or GPU (WebGPU when available). ${PRIVACY_LINE}`,
    steps: [
      'Open the Background Remover and drop in a JPG, PNG or WEBP image.',
      'Wait a few seconds while the AI model separates the subject from the background.',
      'Optionally refine the mask with the brush, then download a transparent PNG or WEBP.',
    ],
    faqs: [
      {
        q: 'Is the background remover free?',
        a: 'Yes. There is no account, credit system or watermark. All processing happens on your device, so there is no per-image cost.',
      },
      {
        q: 'Are my photos uploaded?',
        a: 'No. The image is read locally and processed in the browser tab. Only the AI model is downloaded once and cached.',
      },
      {
        q: 'Why is the first run slower?',
        a: 'The first run downloads the segmentation model (about 44–176 MB depending on quality). Later runs reuse the cached model and start immediately.',
      },
    ],
  },
  'crop-resize': {
    title: 'Crop & Resize Image Online Free: Custom Size & Aspect Ratio',
    description:
      'Crop and resize images online for free. Free-form crop, preset aspect ratios (1:1, 16:9, 4:5), social media sizes and exact pixel dimensions. No upload.',
    h1: 'Crop & Resize Image',
    intro: `The Lumacut Crop & Resize Studio crops images freely or to a fixed aspect ratio and resizes them to exact pixel dimensions or social-media presets. ${PRIVACY_LINE}`,
    steps: [
      'Upload a JPG, PNG or WEBP image.',
      'Pick a ratio preset (1:1, 4:5, 16:9…) or drag the crop box freely, and set a target width and height.',
      'Export the cropped, resized image as PNG, JPG or WEBP.',
    ],
    faqs: [
      {
        q: 'Can I resize to an exact pixel size?',
        a: 'Yes. Enter a custom width and height, or choose a preset size for Instagram, YouTube, LinkedIn and other platforms.',
      },
      {
        q: 'Does cropping reduce image quality?',
        a: 'Cropping keeps the original pixels. Scaling down keeps quality; scaling far above the original size can soften detail.',
      },
    ],
  },
  compressor: {
    title: 'Compress Image Online Free: Reduce JPG, PNG & WEBP Size',
    description:
      'Compress JPG, PNG and WEBP images in your browser. Adjust quality with a slider and see file-size savings live. Free, private, no upload, no limits.',
    h1: 'Image Compressor',
    intro: `The Lumacut Image Compressor reduces the file size of JPG, PNG and WEBP images. Pick a target from 20 KB to 1 MB and it finds the best quality that fits, or turn the target off and set the quality yourself. The before and after sizes are shown side by side. ${PRIVACY_LINE}`,
    steps: [
      'Drop in an image.',
      'Pick a target file size (20, 30, 50, 100, 200 or 500 KB, or 1 MB), or drag the quality slider yourself.',
      'Choose an output format: JPG, WEBP or PNG.',
      'Compare the original and compressed size, then download.',
    ],
    faqs: [
      {
        q: 'Which format gives the smallest file?',
        a: 'WEBP is usually 25–35% smaller than JPG at the same visual quality and supports transparency. JPG is the most widely compatible.',
      },
      {
        q: 'Which target size should I pick?',
        a: 'Use the limit your form states. Without one, 20 to 50 KB suits signatures and ID photos, 100 to 200 KB suits web pages, and 500 KB to 1 MB suits large photos for email, shops and newsletters.',
      },
      {
        q: 'Is there a file size or count limit?',
        a: 'No hard limit. The only constraint is your device’s memory, since compression runs locally.',
      },
    ],
  },
  converter: {
    title: 'Image Converter: PNG to JPG, JPG to WEBP, WEBP to PNG Free',
    description:
      'Convert images between PNG, JPG and WEBP online for free. Single files or batches, converted instantly in your browser with no upload and no watermark.',
    h1: 'Image Converter (PNG, JPG, WEBP)',
    intro: `The Lumacut Image Converter converts images between PNG, JPG (JPEG) and WEBP, one at a time or in batches. ${PRIVACY_LINE}`,
    steps: [
      'Upload the images you want to convert.',
      'Choose the target format: PNG, JPG or WEBP.',
      'Download each converted file individually or all at once.',
    ],
    faqs: [
      {
        q: 'Can I convert PNG to JPG without losing transparency?',
        a: 'JPG does not support transparency, so transparent areas are filled. Convert to WEBP or keep PNG to preserve the alpha channel.',
      },
      {
        q: 'Should I convert JPG or PNG to WEBP for my website?',
        a: 'Usually yes. WEBP files are often 25–35% smaller than JPG at similar quality, and unlike JPG they keep transparency, so logos and cut-outs load faster without losing their clear background.',
      },
      {
        q: 'Why convert WEBP to PNG?',
        a: 'To edit the picture in a program that does not open WEBP. PNG keeps the transparency and does not compress the picture a second time.',
      },
      {
        q: 'Can I convert many images at once?',
        a: 'Yes. Drop multiple files and they are all converted to the selected format.',
      },
    ],
  },
  upscaler: {
    title: 'Image Upscaler Online Free: Enlarge Photos 2x & 4x',
    description:
      'Upscale images 2x or 4x online with adjustable sharpening. Enlarge small photos for print or web for free, processed in your browser, no upload.',
    h1: 'Image Upscaler (2x / 4x)',
    intro: `The Lumacut Upscaler enlarges images to 2× or 4× their original resolution with high-quality resampling and an adjustable sharpness control. ${PRIVACY_LINE}`,
    steps: [
      'Upload a JPG, PNG or WEBP image.',
      'Pick 2× or 4× and adjust the sharpness slider.',
      'Click Enhance and download the larger image.',
    ],
    faqs: [
      {
        q: 'How large can the output be?',
        a: 'Up to 4× the original width and height. Very large outputs depend on your device’s memory.',
      },
    ],
  },
  'background-editor': {
    title: 'Change Photo Background Online: Color, Gradient, Blur or Image',
    description:
      'Replace a photo background with a solid colour, gradient, blur or your own image. Free online background changer that runs privately in your browser.',
    h1: 'Background Editor',
    intro: `The Lumacut Background Editor removes a photo's background and replaces it with a solid colour, a gradient, a blurred version of the original, or a custom image. ${PRIVACY_LINE}`,
    steps: [
      'Upload a photo with a clear subject.',
      'Choose a new background: colour, gradient, blur or your own image.',
      'Download the composited image.',
    ],
    faqs: [
      {
        q: 'Can I add a white background for product photos?',
        a: 'Yes. Pick a solid white colour, useful for marketplace listings such as Amazon, Etsy or Shopify.',
      },
    ],
  },
  watermark: {
    title: 'Add Watermark to Photo Online Free: Text or Logo',
    description:
      'Add a text or logo watermark to photos online. Control position, size and opacity, then download. Free, private and no upload required.',
    h1: 'Watermark Tool',
    intro: `The Lumacut Watermark Tool adds a text or logo watermark to images with control over position, scale and opacity. ${PRIVACY_LINE}`,
    steps: [
      'Upload the photo you want to protect.',
      'Type watermark text or upload a logo, then set position, size and opacity.',
      'Download the watermarked image.',
    ],
    faqs: [
      {
        q: 'Can I use my logo as a watermark?',
        a: 'Yes. Upload a PNG logo (transparent works best) and adjust its scale and opacity.',
      },
    ],
  },
  batch: {
    title: 'Batch Image Processing: Bulk Resize, Compress & Convert to ZIP',
    description:
      'Bulk resize, compress and convert many images at once, then download a single ZIP. Free batch image processor that runs entirely in your browser.',
    h1: 'Batch Image Processing',
    intro: `Lumacut Batch Processing applies the same operation (resize, compress or convert) to many images at once and returns a single ZIP file. ${PRIVACY_LINE}`,
    steps: [
      'Drop a set of images.',
      'Choose the operation and output format (JPG, WEBP or PNG).',
      'Run the batch and download everything as one ZIP.',
    ],
    faqs: [
      {
        q: 'How many images can I process at once?',
        a: 'There is no fixed limit; it depends on your device’s memory and speed.',
      },
    ],
  },
  social: {
    title: 'Social Media Image Resizer: Instagram, Facebook, YouTube Sizes',
    description:
      'Resize one image to every social media size in one click: Instagram post & story, Facebook, X/Twitter, LinkedIn, YouTube thumbnail and more. Free.',
    h1: 'Social Media Image Toolkit',
    intro: `The Lumacut Social Media Toolkit exports one image at the correct dimensions for each major platform, including Instagram posts and stories, Facebook, X (Twitter), LinkedIn and YouTube thumbnails. ${PRIVACY_LINE}`,
    steps: [
      'Upload one image.',
      'Select the platforms and formats you need.',
      'Download every size individually or as a ZIP.',
    ],
    faqs: [
      {
        q: 'What size is an Instagram post?',
        a: 'A square Instagram post is 1080×1080 px; a portrait post is 1080×1350 px (4:5); a story or reel cover is 1080×1920 px (9:16).',
      },
      {
        q: 'What size is a YouTube thumbnail?',
        a: '1280×720 px (16:9), under 2 MB.',
      },
    ],
  },
};

export const HOME_FAQS: Faq[] = [
  {
    q: 'Is Lumacut really free?',
    a: 'Yes. There is no account, credit system or watermark. All computation happens on your own device, so there is no per-image cost.',
  },
  {
    q: 'Do my images get uploaded anywhere?',
    a: 'No. Files are read locally with the browser File API and processed in the tab. Only the AI model is downloaded once and cached.',
  },
  {
    q: 'What image formats are supported?',
    a: 'JPG, PNG and WEBP input; PNG, JPG and WEBP output, with real alpha transparency for PNG and WEBP.',
  },
  {
    q: 'Does it work offline?',
    a: 'Once the page and any model you need are cached, the tools keep working without an internet connection.',
  },
];

export const PAGES: PageSeo[] = [
  {
    path: '/',
    kind: 'home',
    priority: 1.0,
    changefreq: 'weekly',
    title: 'Remove Background from Image Free: AI Image Toolkit',
    description:
      'Free AI image tools that run in your browser: background remover, compressor, converter, upscaler, crop & resize, watermark and batch. No upload, no sign-up.',
    h1: 'Remove image backgrounds 100% automatically',
    intro: `Lumacut is a free, browser-based AI image toolkit. It removes image backgrounds automatically and also compresses, converts (PNG/JPG/WEBP), upscales, crops, resizes, watermarks and batch-processes images. ${PRIVACY_LINE}`,
    faqs: HOME_FAQS,
  },
  {
    path: '/tools',
    kind: 'page',
    priority: 0.9,
    changefreq: 'weekly',
    title: 'All Free Online Image Tools',
    description:
      'Every Lumacut tool in one place: remove backgrounds, compress, convert, upscale, crop, resize, watermark and batch-process images, free and private.',
    h1: 'All image tools',
    intro: `A directory of every free Lumacut image tool. ${PRIVACY_LINE}`,
  },
  ...Object.entries(TOOL_SEO).map(
    ([slug, t]): PageSeo => ({
      ...t,
      path: `/tool/${slug}`,
      kind: 'tool',
      priority: slug === 'background-remover' ? 0.95 : 0.8,
      changefreq: 'monthly',
    }),
  ),
  ...LANDINGS,
  {
    path: '/guides',
    kind: 'page',
    priority: 0.8,
    changefreq: 'weekly',
    title: 'Image Guides: Compression, Formats, Backgrounds & More',
    description:
      'Practical, in-depth guides to working with images: hitting file size limits, choosing JPG/PNG/WEBP, product photos, resizing, upscaling, watermarks and web speed.',
    h1: 'Image guides',
    intro:
      'Practical, in-depth guides on getting images right: file sizes, formats, product photos, resizing, upscaling, watermarks and website speed.',
  },
  ...GUIDES.map(
    (g): PageSeo => ({
      path: `/guides/${g.slug}`,
      kind: 'article',
      priority: 0.7,
      changefreq: 'monthly',
      title: g.title,
      description: g.description,
      h1: g.h1,
      intro: g.intro,
      faqs: g.faqs,
      guide: g,
    }),
  ),
  {
    path: '/how-it-works',
    kind: 'page',
    priority: 0.6,
    changefreq: 'monthly',
    title: 'How It Works: In-Browser AI Image Processing',
    description:
      'How Lumacut removes backgrounds and edits images entirely in your browser with WebGPU and WebAssembly, no servers, no uploads.',
    h1: 'How it works',
    intro: `Lumacut runs AI models and image processing directly in the browser using WebGPU and WebAssembly. ${PRIVACY_LINE}`,
  },
  {
    path: '/faq',
    kind: 'page',
    priority: 0.6,
    changefreq: 'monthly',
    title: 'FAQ: Free Online Image Tools',
    description:
      'Answers about Lumacut: privacy, file formats, limits, offline use, batch processing and why the first AI run is slower.',
    h1: 'Frequently asked questions',
    intro: 'Quick answers to the most common questions about Lumacut.',
    faqs: [
      { q: 'Are my images uploaded anywhere?', a: 'No. Every tool runs in your browser. Your files stay on your device from open to export.' },
      { q: 'Do I need an account?', a: 'No sign-up, no email, no limits on how many images you process.' },
      { q: 'Is there a file size limit?', a: 'Only whatever your device can hold in memory. Very large images may be slower on phones.' },
      { q: 'Why is the first AI run slow?', a: 'The model file downloads once on first use, then stays cached. Later runs start instantly.' },
      { q: 'Which formats can I export?', a: 'PNG, JPG and WEBP. Background removal exports transparent PNG by default.' },
      { q: 'Can I process many images at once?', a: 'Yes. The Batch tool applies an operation across a whole set and gives you one ZIP back.' },
      { q: 'Does it work offline?', a: 'Once the page and any model you need are cached, the tools keep working without a connection.' },
    ],
  },
  {
    path: '/about',
    kind: 'page',
    priority: 0.5,
    changefreq: 'yearly',
    title: 'About',
    description: 'About Lumacut: free, private image tools that run entirely in your browser.',
    h1: 'About Lumacut',
    intro: `Lumacut builds free image tools that respect privacy. ${PRIVACY_LINE}`,
  },
  {
    path: '/whats-new',
    kind: 'page',
    priority: 0.3,
    changefreq: 'monthly',
    title: "What's New",
    description: 'A dated list of changes to Lumacut: new tools, new guides, new size pages and fixes.',
    h1: "What's new",
    intro: 'Changes to Lumacut, newest first. Small fixes are left out.',
  },
  {
    path: '/contact',
    kind: 'page',
    priority: 0.4,
    changefreq: 'yearly',
    title: 'Contact',
    description: 'Contact the Lumacut team with feedback, bug reports or partnership enquiries.',
    h1: 'Contact',
    intro: 'Send feedback, bug reports or partnership enquiries to the Lumacut team.',
  },
  {
    path: '/privacy',
    kind: 'page',
    priority: 0.3,
    changefreq: 'yearly',
    title: 'Privacy Policy',
    description: 'Lumacut privacy policy: images never leave your device. Details on cookies, analytics and advertising.',
    h1: 'Privacy Policy',
    intro: 'How Lumacut handles your data.',
  },
  {
    path: '/terms',
    kind: 'page',
    priority: 0.3,
    changefreq: 'yearly',
    title: 'Terms of Service',
    description: 'Terms of service for using Lumacut image tools.',
    h1: 'Terms of Service',
    intro: 'The terms that apply when you use Lumacut.',
  },
];

export const NOT_FOUND: PageSeo = {
  path: '/404',
  kind: 'page',
  priority: 0,
  changefreq: 'yearly',
  noindex: true,
  title: 'Page not found',
  description: 'This page does not exist.',
  h1: 'Page not found',
  intro: 'The page you are looking for does not exist.',
};

export const pageByPath = (path: string): PageSeo => {
  const clean = path.replace(/\/+$/, '') || '/';
  return PAGES.find((p) => p.path === clean) ?? NOT_FOUND;
};

export const fullTitle = (p: PageSeo) => `${p.title} | ${SITE.name}`;

export const absUrl = (siteUrl: string, path: string) =>
  siteUrl.replace(/\/+$/, '') + (path === '/' ? '/' : path);

/** schema.org JSON-LD graph for a page. */
export function jsonLd(p: PageSeo, siteUrl: string): Record<string, unknown> {
  const url = absUrl(siteUrl, p.path);
  const org = {
    '@type': 'Organization',
    '@id': absUrl(siteUrl, '/#org'),
    name: SITE.name,
    url: absUrl(siteUrl, '/'),
    logo: absUrl(siteUrl, '/favicon.svg'),
  };
  const website = {
    '@type': 'WebSite',
    '@id': absUrl(siteUrl, '/#website'),
    name: SITE.name,
    url: absUrl(siteUrl, '/'),
    description: SITE.tagline,
    publisher: { '@id': org['@id'] },
    inLanguage: 'en',
  };
  const graph: Record<string, unknown>[] = [org, website];

  graph.push({
    '@type': p.path === '/tools' ? 'CollectionPage' : 'WebPage',
    '@id': url + '#webpage',
    url,
    name: p.title,
    description: p.description,
    isPartOf: { '@id': website['@id'] },
  });

  if (p.kind === 'home' || p.kind === 'tool') {
    graph.push({
      '@type': 'WebApplication',
      name: p.kind === 'home' ? SITE.name : `${p.h1}: ${SITE.name}`,
      url,
      description: p.description,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any (web browser)',
      browserRequirements: 'Requires JavaScript. WebGPU recommended for AI tools.',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': org['@id'] },
    });
  }

  if (p.guide) {
    graph.push({
      '@type': 'Article',
      '@id': url + '#article',
      headline: p.h1,
      description: p.description,
      datePublished: p.guide.published,
      dateModified: p.guide.updated,
      author: {
        '@type': 'Person',
        name: authorOf(p.guide.author).name,
        ...(authorOf(p.guide.author).linkedin
          ? { url: authorOf(p.guide.author).linkedin, sameAs: [authorOf(p.guide.author).linkedin] }
          : {}),
      },
      publisher: { '@id': org['@id'] },
      // Lead photo first, then the guide's own raster figures. Google ignores SVG
      // here, so diagrams drawn as SVG are left out and the share image stands in.
      image: [
        ...(p.guide.cover ? [p.guide.cover.src] : []),
        ...p.guide.body.flatMap((b) =>
          b.type === 'figure' && !b.src.endsWith('.svg') ? [b.src] : [],
        ),
        ...(p.guide.cover ? [] : [SITE.ogImage]),
      ].map((src) => absUrl(siteUrl, src)),
      mainEntityOfPage: { '@id': url + '#webpage' },
      articleSection: p.guide.category,
      ...(p.guide.sources?.length
        ? { citation: p.guide.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })) }
        : {}),
      wordCount: guideText(p.guide).split(/\s+/).length + p.intro.split(/\s+/).length,
      inLanguage: 'en-US',
    });
  }

  if (p.steps?.length) {
    graph.push({
      '@type': 'HowTo',
      name: `How to use the ${p.h1}`,
      tool: { '@type': 'HowToTool', name: SITE.name },
      step: p.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, text: s })),
    });
  }

  if (p.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: p.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  if (p.path !== '/') {
    const crumbs = [{ name: 'Home', path: '/' }];
    if (p.kind === 'tool') crumbs.push({ name: 'Tools', path: '/tools' });
    if (p.kind === 'article') crumbs.push({ name: 'Guides', path: '/guides' });
    crumbs.push({ name: p.h1, path: p.path });
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: absUrl(siteUrl, c.path),
      })),
    });
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
