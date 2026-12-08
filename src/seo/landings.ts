/**
 * Intent landing pages — one URL per high-volume search query, each reusing a
 * tool with a preset (target size, output format, background colour) and its
 * own copy + FAQs. Keyword volumes (Google, global, monthly) from KeywordTool.io
 * at time of writing are noted per group.
 *
 * Node-safe: no React / browser imports (imported by vite.config.ts via content.ts).
 */
import type { PageSeo, ToolPreset } from './content';

type Landing = Omit<PageSeo, 'kind' | 'priority' | 'changefreq'> & {
  tool: string;
  preset: ToolPreset;
};

const LOCAL =
  'It runs entirely in your browser, so the image is never uploaded — free, no sign-up, no watermark.';

// ── "compress image to N kb" (50kb ≈ 90K/mo; 20kb, 100kb, 200kb all autocomplete-confirmed)
const kbUse: Record<number, string> = {
  20: 'government and exam application forms (signatures and passport photos are often capped at 20 KB)',
  50: 'online job, visa and exam application forms that cap photo uploads at 50 KB',
  100: 'web forms, email attachments and profile pictures limited to 100 KB',
  200: 'websites, marketplaces and CMS uploads that limit images to 200 KB',
};

function compressLanding(kb: number): Landing {
  return {
    path: `/compress-image-to-${kb}kb`,
    tool: 'compressor',
    preset: { targetKB: kb, format: 'jpeg' },
    title: `Compress Image to ${kb}KB Online Free — JPG, PNG, WEBP`,
    description: `Reduce any photo to under ${kb} KB in seconds. Automatic quality search keeps it as sharp as possible — free, no upload, no sign-up, no watermark.`,
    h1: `Compress Image to ${kb}KB`,
    intro: `This free tool shrinks a JPG, PNG or WEBP photo to under ${kb} KB automatically. It searches for the highest quality that still fits the limit and only reduces the dimensions if quality alone is not enough — ideal for ${kbUse[kb]}. ${LOCAL}`,
    steps: [
      'Drop your photo into the box above (JPG, PNG or WEBP).',
      `The target is already set to ${kb} KB — the tool finds the best quality that fits.`,
      'Check the preview and the new file size, then download the compressed image.',
    ],
    faqs: [
      {
        q: `How do I compress an image to exactly ${kb} KB?`,
        a: `Upload it above with the ${kb} KB target selected. The compressor tries quality levels until the file is as close as possible to ${kb} KB without going over, and shrinks the pixel size only if needed.`,
      },
      {
        q: 'Will the photo lose quality?',
        a: `Some compression is unavoidable to hit ${kb} KB, but the tool keeps the highest quality that fits. Starting from a cropped photo (just the face for ID photos) gives the sharpest result.`,
      },
      {
        q: `Why is my PNG still bigger than ${kb} KB?`,
        a: 'PNG is lossless, so only resizing makes it smaller. Choose JPG or WEBP output for much smaller files at the same dimensions.',
      },
      {
        q: 'Is it safe for ID or document photos?',
        a: 'Yes. The image is processed on your own device and never uploaded, so sensitive documents stay private.',
      },
    ],
  };
}

// ── format conversions ("convert to jpg" ≈ 246K/mo; png/webp/jpeg → jpg autocomplete-confirmed)
type Fmt = 'png' | 'jpeg' | 'webp';
const NAME: Record<Fmt, string> = { png: 'PNG', jpeg: 'JPG', webp: 'WEBP' };
const WHY: Record<string, string> = {
  'png>jpeg': 'JPG files are much smaller than PNG and open everywhere, which makes them ideal for email, web forms and sharing. Transparent areas are filled with white.',
  'jpeg>png': 'PNG is lossless, so the converted image will not lose any more quality when edited and saved again. It is also the format to use before removing a background.',
  'webp>jpeg': 'WEBP images saved from websites often will not open in older apps, Office or upload forms. Converting to JPG makes them universally compatible.',
  'jpeg>webp': 'WEBP is typically 25–35% smaller than JPG at the same visual quality, so pages load faster and score better on Core Web Vitals.',
  'webp>png': 'PNG keeps WEBP transparency and is supported by every editor, so it is the safest way to edit a WEBP downloaded from the web.',
};

function convertLanding(from: Fmt, to: Fmt): Landing {
  const F = NAME[from];
  const T = NAME[to];
  const slug = `${F.toLowerCase()}-to-${T.toLowerCase()}`;
  return {
    path: `/${slug}`,
    tool: 'converter',
    preset: { format: to },
    title: `${F} to ${T} Converter — Free, Batch, No Upload`,
    description: `Convert ${F} to ${T} online for free. Batch-convert many images at once and download them as a ZIP — runs in your browser, nothing is uploaded.`,
    h1: `${F} to ${T} Converter`,
    intro: `Convert ${F} images to ${T} in one click, one file or hundreds at a time. ${WHY[`${from}>${to}`]} ${LOCAL}`,
    steps: [
      `Drop one or more ${F} files into the box above.`,
      `${T} is already selected as the output format — press Convert.`,
      'Download each image individually or everything as a single ZIP.',
    ],
    faqs: [
      {
        q: `How do I convert ${F} to ${T} for free?`,
        a: `Add your ${F} files above and press Convert. There is no limit on the number of files, no account and no watermark.`,
      },
      {
        q: 'Can I convert many files at once?',
        a: 'Yes. Select or drop as many images as you like; they are converted together and can be downloaded as one ZIP.',
      },
      {
        q: 'Are my images uploaded to a server?',
        a: 'No. Conversion uses your browser’s built-in image encoder, so files never leave your device.',
      },
    ],
  };
}

// ── background removal intents ("remove background" ≈ 20.4M/mo)
const LANDINGS_RAW: Landing[] = [
  ...[20, 50, 100, 200].map(compressLanding),
  convertLanding('png', 'jpeg'),
  convertLanding('jpeg', 'png'),
  convertLanding('webp', 'jpeg'),
  convertLanding('jpeg', 'webp'),
  convertLanding('webp', 'png'),
  {
    path: '/remove-background-from-logo',
    tool: 'background-remover',
    preset: {},
    title: 'Remove Background from Logo — Transparent PNG Free',
    description: 'Make a logo background transparent in seconds with AI. Get a clean transparent PNG for websites, slides and merch — free, no upload, no watermark.',
    h1: 'Remove Background from Logo',
    intro: `Turn a logo on a white or coloured background into a transparent PNG you can place on any website, slide deck, video or T-shirt mock-up. The AI detects the logo shape, including text and thin lines. ${LOCAL}`,
    steps: [
      'Drop your logo (JPG, PNG or WEBP) into the box above — use the largest version you have.',
      'The AI removes the background automatically in a few seconds.',
      'Touch up any edges with the brush if needed, then download a transparent PNG.',
    ],
    faqs: [
      { q: 'How do I make my logo background transparent?', a: 'Upload the logo above. The background is removed automatically and you can download a transparent PNG immediately.' },
      { q: 'What resolution should the logo be?', a: 'Use the largest file you have — at least 1000 px wide. Small, blurry logos give soft edges; run them through the Upscaler first.' },
      { q: 'Which format keeps transparency?', a: 'PNG or WEBP. JPG does not support transparency and will fill the background with white.' },
    ],
  },
  {
    path: '/remove-background-from-signature',
    tool: 'background-remover',
    preset: {},
    title: 'Remove Background from Signature — Transparent PNG',
    description: 'Photograph your handwritten signature and get a transparent PNG to paste into PDFs, Word and contracts. Free and private — the image never leaves your device.',
    h1: 'Remove Background from Signature',
    intro: `Sign a sheet of white paper, take a photo, and this tool turns it into a transparent PNG signature you can insert into PDFs, Word documents, emails and contracts. Because a signature is sensitive, processing happens only on your device. ${LOCAL}`,
    steps: [
      'Sign on plain white paper with a dark pen and photograph it in good light.',
      'Drop the photo above — the paper background is removed automatically.',
      'Download the transparent PNG and insert it into your document.',
    ],
    faqs: [
      { q: 'Is it safe to upload my signature?', a: 'Nothing is uploaded. The signature is processed inside your browser and never sent to any server.' },
      { q: 'How do I get the cleanest result?', a: 'Use a thick black or blue pen, even lighting and no shadows. Crop close to the signature before or after removal.' },
      { q: 'My form needs the signature under 20 KB.', a: 'After removing the background, open “Compress image to 20KB” and pick PNG or WEBP to keep it small.' },
    ],
  },
  {
    path: '/product-photo-white-background',
    tool: 'background-editor',
    preset: { color: '#ffffff' },
    title: 'Product Photo White Background — Amazon & Shopify Ready',
    description: 'Put any product photo on a pure white background (#FFFFFF) for Amazon, eBay, Etsy and Shopify listings. AI cut-out in seconds — free, no upload.',
    h1: 'Product Photo White Background',
    intro: `Marketplaces such as Amazon require the main product image on a pure white background (RGB 255,255,255). This tool cuts the product out with AI and places it on clean white automatically — no studio or Photoshop needed. ${LOCAL}`,
    steps: [
      'Drop your product photo above — any background works.',
      'The AI cuts out the product and places it on pure white (#FFFFFF).',
      'Download as JPG for marketplace listings, or pick another colour or gradient.',
    ],
    faqs: [
      { q: 'What background does Amazon require?', a: 'Amazon’s main image must have a pure white background (RGB 255,255,255) with the product filling about 85% of the frame.' },
      { q: 'Can I use a different colour?', a: 'Yes. White is pre-selected, but you can pick any colour, a gradient, a blurred version of the original or your own background image.' },
      { q: 'Do I need a lightbox or studio?', a: 'No. Shoot the product on any reasonably plain surface in good light; the AI handles the cut-out.' },
    ],
  },
];

export const LANDINGS: (Landing & PageSeo)[] = LANDINGS_RAW.map((l) => ({
  ...l,
  kind: 'tool',
  priority: 0.8,
  changefreq: 'monthly',
}));
