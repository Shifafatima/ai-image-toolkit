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
import { GUIDES, guideText, type Block, type Guide } from './guides';
import { PAGE_DETAILS } from './toolDetails';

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
  /** Tool and size pages: the longer hand-written part (see toolDetails.ts). */
  details?: Block[];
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
        a: 'The first run downloads the AI model, about 87 MB, and prepares it for your device. The browser keeps a copy, so later runs skip the download.',
      },
    ],
  },
  'crop-resize': {
    title: 'Crop & Resize Image Online Free: Custom Size & Aspect Ratio',
    description:
      'Crop and resize images online for free. Free-form crop, preset aspect ratios (1:1, 16:9, 2:3), social media sizes and exact pixel dimensions. No upload.',
    h1: 'Crop & Resize Image',
    intro: `The Lumacut Crop & Resize Studio crops images freely or to a fixed aspect ratio and resizes them to exact pixel dimensions or social-media presets. ${PRIVACY_LINE}`,
    steps: [
      'Upload a JPG, PNG or WEBP image.',
      'Pick a shape such as 1:1 or 16:9, or drag the crop box freely. If you need an exact size, type the output width and height.',
      'Export the cropped, resized image as PNG, JPG or WEBP.',
    ],
    faqs: [
      {
        q: 'Can I resize to an exact pixel size?',
        a: 'Yes. Type the output width and height, up to 10,000 pixels a side, or press a preset for Instagram, YouTube, LinkedIn and other platforms.',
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
        a: 'Yes, up to 50 at a time. They are all converted to the format you picked, and you can save them as one ZIP.',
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
        a: 'Up to 4× the original width and height. Very large outputs depend on your device’s memory, and phones reach their limit sooner than computers.',
      },
      {
        q: 'Does the upscaler use AI?',
        a: 'No. It uses high-quality resampling and sharpening, so it does not add detail that was not in your photo. The Background Remover and Background Editor are the tools here that run an AI model.',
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
      {
        q: 'Can I keep my own background and only blur it?',
        a: 'Yes. Choose Blur and set the strength from 2 to 40 pixels. The subject stays sharp and the original scene behind it goes soft.',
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
    intro: `Lumacut Batch Processing resizes, watermarks, compresses and converts up to 50 images with one set of settings and returns a single ZIP file. ${PRIVACY_LINE}`,
    steps: [
      'Drop a set of images.',
      'Choose the output format and quality, and switch on a maximum width or a text watermark if you want one.',
      'Run the batch and download everything as one ZIP.',
    ],
    faqs: [
      {
        q: 'How many images can I process at once?',
        a: 'Up to 50. On a phone or an older computer, smaller sets of about ten are safer, because all the results are held in memory until the ZIP is ready.',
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
      'All eight sizes are made for you. Check each preview, because every one is cropped from the centre.',
      'Download the sizes you need one by one, or all of them as a ZIP.',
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
    a: 'Yes. There is no account, no credit system and no watermark on the output. The work is done by your own device, so there is no per-image cost to pass on. Advertising pays for the site.',
  },
  {
    q: 'Do my images get uploaded anywhere?',
    a: 'No. The browser reads the file and works on it in this tab. The AI model travels the other way: it is downloaded to you once, and then kept by your browser.',
  },
  {
    q: 'What image formats are supported?',
    a: 'JPG, PNG and WEBP input; PNG, JPG and WEBP output, with real alpha transparency for PNG and WEBP.',
  },
  {
    q: 'Why is the first run slower than the rest?',
    a: 'The first run downloads the AI model, about 87 MB, and prepares it for your device. After that the browser reuses its copy.',
  },
  {
    q: 'The edge is not perfect on hair or fur. What can I do?',
    a: 'Use the Clean edge setting, then open Refine cutout and paint the missing strands back with the Restore brush. Fine strands are the hardest case for any automatic tool.',
  },
  {
    q: 'Can I replace the background instead of deleting it?',
    a: 'Yes. The Background Editor puts a solid colour, a gradient, a blur or your own image behind the cutout.',
  },
  {
    q: 'Can I process many images at once?',
    a: 'Batch Processing resizes, watermarks, compresses and converts up to 50 images and hands back one ZIP. Background removal works on one image at a time.',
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
      details: PAGE_DETAILS[`/tool/${slug}`],
      kind: 'tool',
      priority: slug === 'background-remover' ? 0.95 : 0.8,
      changefreq: 'monthly',
    }),
  ),
  ...LANDINGS.map((l): PageSeo => ({ ...l, details: PAGE_DETAILS[l.path] })),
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
      'Answers about Lumacut: privacy, which tools use AI, file formats, HEIC photos, limits, offline use and commercial use.',
    h1: 'Frequently asked questions',
    intro: 'Quick answers to the most common questions about Lumacut.',
    faqs: [
      { q: 'Are my images uploaded anywhere?', a: 'No. Every tool runs in your browser. Your files stay on your device from open to export.' },
      { q: 'Do I need an account?', a: 'No. There is no sign-up and no daily limit. Open a tool and start.' },
      { q: 'Is there a file size limit?', a: 'We do not set one. The limit is the memory of your device, so a very large photo that opens on a computer may fail on a phone. If that happens, make it smaller in Crop & Resize first.' },
      { q: 'Why is the first AI run slow?', a: 'Background removal needs an AI model of about 87 MB. It downloads on first use, and your browser keeps a copy for next time. Clearing your browsing data removes it.' },
      { q: 'Which formats can I export?', a: 'PNG, JPG and WEBP. A cutout with a clear background can be saved as PNG or WEBP, because JPG cannot store transparency.' },
      { q: 'Can I process many images at once?', a: 'Yes, up to 50 in Batch Processing or the Converter, saved as one ZIP. Background removal is one image at a time.' },
      { q: 'Does it work offline?', a: 'Not fully. You need a connection to open a page. Once a tool is open and its AI model has loaded, the work itself is done on your device.' },
      { q: 'Which tools use AI?', a: 'The Background Remover and the Background Editor. Both use a model called ISNet to find the subject. Cropping, compressing, converting, enlarging and watermarking are ordinary image processing.' },
      { q: 'Can I open iPhone HEIC photos?', a: 'Only if your browser can read HEIC, which Safari usually can and Chrome usually cannot. Otherwise, set the iPhone camera to “Most Compatible” in Settings, Camera, Formats, or share the photo as a JPG first.' },
      { q: 'Does it remove the location from my photos?', a: 'Yes. Pictures saved here are newly encoded, and the hidden camera details, such as the date and the GPS position, are not copied to the new file. Your original is not changed.' },
      { q: 'May I use the results commercially?', a: 'Yes, as far as we are concerned. We claim no rights over your pictures. You still need the right to use the photo you started from.' },
      { q: 'A tool failed or gave a poor result. What now?', a: 'Reload the page and try a smaller version of the photo. If it still fails, write to us from the Contact page and say which tool, browser and device you used.' },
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
