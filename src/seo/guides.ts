/**
 * Long-form guides (articles). Rendered by src/pages/GuidePage.tsx at runtime and
 * prerendered in full by vite-plugin-seo.ts, so crawlers and reviewers read the
 * whole article without JavaScript.
 *
 * Writing rules: original, practical, accurate; no keyword stuffing. Use real
 * publish/update dates (YYYY-MM-DD) — bump `updated` when you revise a guide.
 *
 * Node-safe: no React / browser imports (imported by vite.config.ts via content.ts).
 */

import type { AuthorId } from './authors';

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'tip'; text: string }
  /** Data table — answer engines lift specs straight from these. */
  | { type: 'table'; caption: string; head: string[]; rows: string[][] }
  /**
   * Image with a caption. Original diagrams live in public/guides/ (drawn as SVG);
   * width/height are the intrinsic size, so the page reserves space and never jumps.
   */
  | { type: 'figure'; src: string; alt: string; caption: string; width: number; height: number }
  /** Call-to-action box: a short line and a button to a tool or landing page (internal path). */
  | { type: 'cta'; text: string; href: string; label: string };

/** Lead photo shown under the headline and used as the share image. */
export interface GuideCover {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Photographer credit, shown under the photo (stock photos). */
  credit?: string;
  creditUrl?: string;
}

/** Question/answer pair, emitted as FAQPage schema and shown at the end of the guide. */
export interface GuideFaq {
  q: string;
  a: string;
}

export interface Guide {
  slug: string;
  /** <title>, brand appended automatically. */
  title: string;
  description: string;
  h1: string;
  /** Standfirst: a self-contained summary of the answer. */
  intro: string;
  category:
    | 'Compression'
    | 'Formats'
    | 'Background removal'
    | 'Resizing'
    | 'Upscaling'
    | 'Watermarks'
    | 'Web performance'
    | 'Selling online'
    | 'Printing & crafts'
    | 'ID photos'
    | 'Privacy';
  /** Who wrote it (key in authors.ts). One person per guide. */
  author: AuthorId;
  published: string;
  updated: string;
  /** Tool the guide puts into practice (slug under /tool/). */
  tool: string;
  toolLabel: string;
  /** Optional page the main button links to instead of /tool/<tool> (e.g. a preset landing page). */
  toolHref?: string;
  body: Block[];
  /** Short, self-contained answers to the questions people actually search. */
  faqs?: GuideFaq[];
  cover?: GuideCover;
  /** Official or primary references the guide's facts were checked against. Only real, verified URLs. */
  sources?: GuideSource[];
}

export interface GuideSource {
  title: string;
  url: string;
}

export const GUIDES: Guide[] = [
  {
    slug: 'compress-image-to-specific-file-size',
    author: 'ehtisham',
    title: 'How to Compress an Image to a Specific File Size (KB)',
    description:
      'Why upload forms cap photos at 20, 50 or 100 KB, what actually makes a file small, and a step-by-step method to hit a size limit while keeping the photo sharp.',
    h1: 'How to compress an image to a specific file size without ruining it',
    intro:
      'To get a photo under a limit such as 50 KB, crop away what you do not need, resize it to the pixel dimensions the form actually displays, save it as JPG or WEBP, and only then lower the quality, in that order. Doing it the other way round (dropping quality first) is what produces blocky, smeared images.',
    category: 'Compression',
    published: '2026-12-11',
    updated: '2026-12-11',
    sources: [
      { title: 'Learn Images - web.dev (Google)', url: 'https://web.dev/learn/images' },
      { title: 'JPEG - Wikipedia', url: 'https://en.wikipedia.org/wiki/JPEG' },
    ],
    tool: 'compressor',
    toolLabel: 'Open the Image Compressor',
    body: [
      { type: 'h2', text: 'Why forms set a file size limit' },
      {
        type: 'p',
        text: 'Government portals, exam boards, job sites and visa applications often accept photos and signatures of only 20 to 200 KB. The limit is there to keep their storage and review systems fast, not because they need a tiny picture. A typical phone photo is 2 to 5 MB, which is 40 to 100 times too big, so simply re-saving it is never enough.',
      },
      { type: 'h2', text: 'What decides how big an image file is' },
      {
        type: 'p',
        text: 'Three things control file size, and it helps to know which lever does what before you start pulling them:',
      },
      {
        type: 'ul',
        items: [
          'Pixel dimensions. A 4000 × 3000 photo has 12 million pixels; a 600 × 800 passport-style photo has under half a million. Halving the width and height cuts the pixel count, and roughly the file size, to a quarter.',
          'Format. JPG and WEBP use lossy compression designed for photos. PNG is lossless and is usually five to ten times larger for the same photo.',
          'Quality setting. For JPG and WEBP, quality trades fine detail for size. The drop from 100 to 85 saves a lot and is hard to see; below about 60 artefacts start to show.',
        ],
      },
      {
        type: 'p',
        text: 'Image content matters too. A plain background compresses far better than leaves, hair or fabric texture, which is why two photos of the same dimensions can produce very different sizes at the same quality.',
      },
      { type: 'h2', text: 'Step-by-step: hit the limit and keep it sharp' },
      {
        type: 'ol',
        items: [
          'Crop first. For an ID photo keep the head and shoulders; for a signature crop tightly around the ink. Every pixel you remove is a pixel you do not have to compress.',
          'Resize to what is needed. Check the form for required dimensions. If it does not say, 600 to 1000 pixels on the long side is plenty for a face photo shown on screen.',
          'Pick JPG (or WEBP if accepted). Avoid PNG for photographs unless the form demands it.',
          'Lower quality last, and only as far as needed. A good compressor searches for the highest quality that still fits under the limit rather than using a fixed value.',
          'Check the result at 100% zoom. Look at edges of hair, text and eyes. If you see blocks, go back and make the image smaller in pixels instead of lowering quality further.',
        ],
      },
      {
        type: 'figure',
        src: '/guides/compress-workflow.svg',
        alt: 'Steps to compress an image to a file-size limit: crop, resize, lower quality, then check the size',
        caption: 'Work in this order. Each step leaves less for the next one to squeeze, so you lose far less detail than by lowering quality alone.',
        width: 1200,
        height: 675,
      },
      {
        type: 'tip',
        text: 'Aim slightly under the limit, for example 48 KB for a 50 KB cap. Some sites measure 1 KB as 1000 bytes and others as 1024, and a file that is exactly on the line can be rejected.',
      },
      { type: 'h2', text: 'Signatures and scanned documents' },
      {
        type: 'p',
        text: 'Signatures are almost all white paper with a little ink, so they compress extremely well once the paper is genuinely white. Photograph the signature in good light, crop tightly, and increase contrast so grey paper becomes white. A 20 KB limit is then easy to meet at a healthy resolution. Scanned multi-page documents are better saved as PDF if the form allows it.',
      },
      { type: 'h2', text: 'Common mistakes' },
      {
        type: 'ul',
        items: [
          'Compressing a screenshot of the photo instead of the original file: you lose quality twice.',
          'Repeatedly re-saving a JPG. Each save loses a little more detail; always start again from the original.',
          'Converting a photo to PNG to "keep quality". It will be far larger, not better.',
          'Stretching a small image up to the required dimensions. That adds blur, not detail.',
        ],
      },
      { type: 'h2', text: 'Doing it with Lumacut' },
      {
        type: 'p',
        text: 'The Lumacut compressor lets you pick a target size from 20 KB to 1 MB. It tries quality levels automatically, keeps the best one that fits, and only reduces dimensions if quality alone cannot get there. The work happens in your browser, so ID photos and signed documents are never uploaded anywhere.',
      },
    ],
  },
  {
    slug: 'jpg-vs-png-vs-webp',
    author: 'ehtisham',
    title: 'JPG vs PNG vs WEBP: Which Image Format Should You Use?',
    description:
      'A practical comparison of JPG, PNG and WEBP: compression, transparency, compatibility and file size, with clear rules for photos, logos, screenshots and websites.',
    h1: 'JPG vs PNG vs WEBP: which image format should you use?',
    intro:
      'Use JPG for photos you need to share anywhere, PNG for logos, screenshots and anything with transparency or sharp text, and WEBP for images on your own website, where it is usually 25–35% smaller than JPG at the same visual quality.',
    category: 'Formats',
    published: '2026-12-11',
    updated: '2026-12-11',
    sources: [
      { title: 'Image file type and format guide - MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types' },
      { title: 'WebP: An image format for the Web - Google for Developers', url: 'https://developers.google.com/speed/webp' },
      { title: 'PNG Specification (Third Edition) - W3C', url: 'https://www.w3.org/TR/png-3/' },
    ],
    tool: 'converter',
    toolLabel: 'Open the Image Converter',
    body: [
      { type: 'h2', text: 'The short version' },
      {
        type: 'ul',
        items: [
          'Photograph for email, forms, printing or any app: JPG.',
          'Logo, icon, diagram, screenshot, or anything that needs a transparent background: PNG.',
          'Any image on a website you control: WEBP (with JPG or PNG as a fallback only if you support very old browsers).',
        ],
      },
      { type: 'h2', text: 'JPG (JPEG)' },
      {
        type: 'p',
        text: 'JPG has been the default photo format since the early 1990s. Its compression throws away detail the eye is bad at noticing (subtle colour changes and very fine texture), which makes photographs dramatically smaller. That same trick is why JPG struggles with sharp edges: text and line art get faint "ringing" halos around them. JPG has no transparency, and quality drops a little every time you edit and re-save a file.',
      },
      {
        type: 'p',
        text: 'Its big advantage is universal support. Every phone, camera, printer, office suite and upload form opens a JPG.',
      },
      { type: 'h2', text: 'PNG' },
      {
        type: 'p',
        text: 'PNG is lossless: what you save is exactly what you get back, no matter how many times you re-save. It supports full transparency, which is why it is the standard output of background removers and the right choice for logos placed on coloured backgrounds. It excels at flat colours and crisp edges, screenshots of interfaces, charts and diagrams are often smaller as PNG than as JPG.',
      },
      {
        type: 'p',
        text: 'The catch is photographs. Because PNG keeps every pixel exactly, a photo saved as PNG is typically several times larger than the same photo as a high-quality JPG, with no visible benefit.',
      },
      { type: 'h2', text: 'WEBP' },
      {
        type: 'p',
        text: 'WEBP was developed by Google for the web. It offers both lossy compression (like JPG, but more efficient) and lossless compression (like PNG), and it supports transparency in both modes. For photos it is usually about a quarter to a third smaller than a JPG of similar quality, which means faster pages and better Core Web Vitals scores.',
      },
      {
        type: 'p',
        text: 'All current major browsers display WEBP. Support outside the browser is the weak spot: some older desktop apps, office software and upload forms still refuse it, which is why people often need to convert a WEBP downloaded from a website into JPG or PNG.',
      },
      { type: 'h2', text: 'Comparison at a glance' },
      {
        type: 'ul',
        items: [
          'Compression: JPG: lossy. PNG: lossless. WEBP: lossy or lossless.',
          'Transparency: JPG: no. PNG: yes. WEBP: yes.',
          'Best for: JPG: photos to share. PNG: graphics, text, cut-outs. WEBP: web images.',
          'Compatibility: JPG: everywhere. PNG: everywhere. WEBP: all modern browsers, most but not all apps.',
          'Re-saving: JPG and lossy WEBP lose a little detail each time; PNG and lossless WEBP do not.',
        ],
      },
      {
        type: 'figure',
        src: '/guides/jpg-png-webp.svg',
        alt: 'Table comparing JPG, PNG and WEBP: JPG is lossy with no transparency, PNG is lossless with transparency, WEBP is lossy or lossless with transparency',
        caption: 'The three formats side by side: how they compress, whether they keep transparency, and what each is best for.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'Converting between formats: what to expect' },
      {
        type: 'ul',
        items: [
          'PNG → JPG: much smaller file. Transparent areas must be filled with a colour (usually white).',
          'JPG → PNG: the file gets bigger but quality does not improve. Lost detail cannot be restored. Worth doing only if you will edit the image repeatedly or need to add transparency.',
          'WEBP → JPG/PNG: fixes "file type not supported" errors in older apps and forms.',
          'JPG/PNG → WEBP: the quickest win for website speed.',
        ],
      },
      {
        type: 'tip',
        text: 'Keep an original master file (the camera JPG or a lossless PNG) and export copies in whatever format each destination needs. Never convert back and forth between lossy formats.',
      },
    ],
  },
  {
    slug: 'white-background-product-photos',
    author: 'shifa',
    title: 'How to Make White-Background Product Photos for Online Stores',
    description:
      'How to shoot and edit clean white-background product photos for marketplaces and online shops: lighting, background removal, framing, shadows and export settings.',
    h1: 'How to make white-background product photos for your online store',
    intro:
      'Shoot the product in soft, even light against a plain background, remove the background, place the cut-out on pure white (#FFFFFF), centre it so it fills most of the frame, and export a square JPG of at least 1000 pixels per side. Many marketplaces require exactly this for the main listing image.',
    category: 'Background removal',
    published: '2026-12-11',
    updated: '2026-12-11',
    sources: [
      { title: 'Requirements and Best Practices for Images in Your Etsy Shop - Etsy Help', url: 'https://help.etsy.com/hc/en-us/articles/115015663347-Requirements-and-Best-Practices-for-Images-in-Your-Etsy-Shop' },
      { title: 'Image SEO best practices - Google Search Central', url: 'https://developers.google.com/search/docs/appearance/google-images' },
    ],
    tool: 'background-remover',
    toolLabel: 'Open the AI Background Remover',
    body: [
      { type: 'h2', text: 'Why white backgrounds sell' },
      {
        type: 'p',
        text: 'A white background removes distractions and makes products in a search grid look consistent, which shoppers read as professional. Large marketplaces such as Amazon require a pure white background for the main image, and others such as eBay and Google Shopping recommend it. Always check the current rules of the platform you sell on, because requirements on size, margins and props change over time.',
      },
      { type: 'h2', text: 'Shooting: get a clean starting photo' },
      {
        type: 'ol',
        items: [
          'Use soft, even light. A large window on an overcast day works well; avoid direct sun, which creates hard shadows.',
          'Use a plain, contrasting background: a sheet of white card or a sweep of paper. The cleaner the edge between product and background, the cleaner the cut-out.',
          'Fill the frame. Shoot close enough that the product takes up most of the picture so you keep detail after cropping.',
          'Keep the camera level with the product and use the main lens rather than the ultra-wide, which distorts shapes.',
          'Take a few angles: front, side, detail of texture or labels, and the product in use for secondary images.',
        ],
      },
      { type: 'h2', text: 'Editing: from photo to listing image' },
      {
        type: 'ol',
        items: [
          'Remove the background. An AI background remover handles most products well. Zoom in on edges, especially hair, fur, transparent plastic and fine handles, and refine where needed.',
          'Place the cut-out on pure white. "Nearly white" grey from a photographed backdrop is the most common reason images look dull next to competitors.',
          'Centre and size the product. A common guideline is for the product to fill about 85% of the frame with even margins.',
          'Optionally add a soft shadow beneath the product so it does not look like it is floating.',
          'Export square (1:1) at 1000–2000 pixels per side as a high-quality JPG. Larger images let shoppers zoom.',
        ],
      },
      {
        type: 'figure',
        src: '/guides/product-framing.svg',
        alt: 'A bottle centred on a white square background, filling about 85 percent of the frame with even margins',
        caption: 'A clean marketplace frame: pure white, square, and the product filling most of the space with even margins.',
        width: 1200,
        height: 675,
      },
      {
        type: 'tip',
        text: 'Batch-process a whole catalogue with identical settings (same canvas size, margin and background), so every product sits at the same scale in your store grid.',
      },
      { type: 'h2', text: 'Tricky products' },
      {
        type: 'ul',
        items: [
          'White products: shoot on a light grey or coloured background instead of white so the remover can find the edge, then place the cut-out on white afterwards.',
          'Glass and clear plastic: expect to touch up edges. A light grey backdrop keeps the shape visible.',
          'Shiny metal: use diffused light and move reflections of the room out of view before you shoot.',
          'Jewellery: shoot close, with a macro mode if your phone has one, and keep the full piece in focus.',
        ],
      },
      { type: 'h2', text: 'Checklist before you upload' },
      {
        type: 'ul',
        items: [
          'Background is pure white, with no grey cast or leftover edges.',
          'Product is centred, straight and fills most of the frame.',
          'No text, watermarks, borders or props on the main image unless the platform allows them.',
          'Colours match the real product. Customers return items that look different.',
          'File meets the platform’s size and format rules.',
        ],
      },
      {
        type: 'p',
        text: 'Lumacut’s background remover runs on your own device, so unreleased products and client photos never leave your computer, and the background editor lets you drop the cut-out onto pure white or any brand colour in one step.',
      },
    ],
  },
  {
    slug: 'resize-images-without-distortion',
    author: 'shifa',
    title: 'How to Resize Images Without Stretching or Blurring Them',
    description:
      'Aspect ratios explained: how to resize and crop images to exact dimensions without distortion, when to crop versus pad, and why enlarging a small image makes it blurry.',
    h1: 'How to resize images without stretching, squashing or blurring them',
    intro:
      'An image only resizes cleanly when its width and height change by the same proportion. If the target shape differs from your photo, crop to the target aspect ratio first (or add padding), then scale down. Scaling down is safe; scaling up beyond the original size always loses sharpness unless you use an AI upscaler.',
    category: 'Resizing',
    published: '2026-12-11',
    updated: '2026-12-11',
    sources: [
      { title: 'Image scaling - Wikipedia', url: 'https://en.wikipedia.org/wiki/Image_scaling' },
      { title: 'The <img> element - MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/img' },
    ],
    tool: 'crop-resize',
    toolLabel: 'Open Crop & Resize',
    body: [
      { type: 'h2', text: 'Aspect ratio in one minute' },
      {
        type: 'p',
        text: 'Aspect ratio is the relationship between width and height. A 4000 × 3000 photo is 4:3; a 1920 × 1080 video frame is 16:9; a square is 1:1. Resizing 4000 × 3000 to 2000 × 1500 keeps the ratio, so nothing distorts. Forcing it to 2000 × 2000 does not, something has to give, and if the software simply stretches the pixels, people and objects end up squashed.',
      },
      {
        type: 'ul',
        items: [
          '1:1 for profile pictures, marketplace product photos, many feed posts.',
          '4:5 for portrait feed posts on several social networks.',
          '16:9 for video thumbnails, presentation slides, desktop banners.',
          '9:16 for full-screen stories and short-form video covers.',
          '3:2 and 4:3 are the native shape of most cameras and phones.',
        ],
      },
      { type: 'h2', text: 'Three ways to change the shape' },
      {
        type: 'ol',
        items: [
          'Crop: cut away part of the image to reach the new ratio. Best when there is spare space around the subject. Keep the subject’s eyes roughly a third of the way down the frame.',
          'Pad (letterbox): keep the whole image and fill the gap with a colour or a blurred copy of the picture. Best when nothing may be cut off, such as a document or a group photo.',
          'Stretch: change width and height independently. Almost never the right answer for photos.',
        ],
      },
      {
        type: 'figure',
        src: '/guides/aspect-ratio-three-ways.svg',
        alt: 'The same 4:3 landscape photo made square three ways: stretched and distorted, cropped at the sides, and padded with bars',
        caption: 'Stretching distorts the picture. Cropping and padding both keep it in proportion; choose by whether you can lose the edges.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'Scaling down versus scaling up' },
      {
        type: 'p',
        text: 'Making an image smaller combines several pixels into one and generally looks good, often even sharper. Making it larger has to invent pixels that were never captured. Standard resizing does this by averaging neighbours, which produces a soft, blurry result. If you must enlarge, an AI upscaler predicts plausible detail and gives a much cleaner result, but it cannot recover information that was never there, such as unreadable text in a tiny photo.',
      },
      {
        type: 'tip',
        text: 'Work in this order: crop to the final aspect ratio, then scale down to the final pixel size, then compress. Each step works best on the output of the previous one.',
      },
      { type: 'h2', text: 'Pixels, DPI and printing' },
      {
        type: 'p',
        text: 'Screens only care about pixels; the DPI value stored in a file changes nothing on a website or phone. DPI matters for print: for sharp prints aim for about 300 pixels per inch at the printed size. A 6 × 4 inch print therefore wants roughly 1800 × 1200 pixels. Changing the DPI number without changing the pixels does not add detail.',
      },
      { type: 'h2', text: 'Common mistakes' },
      {
        type: 'ul',
        items: [
          'Unlocking the aspect-ratio chain and typing both width and height: the usual cause of stretched faces.',
          'Resizing the same file again and again. Each pass softens it; always resize from the original.',
          'Uploading a huge photo and letting the website shrink it. You waste bandwidth, and the site’s resizing may be poorer than yours.',
          'Cropping too tightly for profile pictures that are later displayed as circles. Leave space around the head.',
        ],
      },
    ],
  },
  {
    slug: 'ai-image-upscaling-explained',
    author: 'shifa',
    title: 'AI Image Upscaling Explained: What It Can and Cannot Do',
    description:
      'How AI upscalers enlarge images, how they differ from ordinary resizing, which photos benefit most, and the honest limits of "enhancing" a low-resolution image.',
    h1: 'AI image upscaling explained: what it can and cannot do',
    intro:
      'An AI upscaler enlarges an image by predicting the fine detail a higher-resolution version would probably contain, based on patterns learned from millions of images. It gives far sharper results than ordinary resizing, especially at 2× and 4×, but it invents plausible detail rather than recovering real information, so it cannot reliably restore unreadable text, faces in a crowd or licence plates.',
    category: 'Upscaling',
    published: '2026-12-11',
    updated: '2026-12-28',
    sources: [
      { title: 'Super-resolution imaging - Wikipedia', url: 'https://en.wikipedia.org/wiki/Super-resolution_imaging' },
      { title: 'Image scaling - Wikipedia', url: 'https://en.wikipedia.org/wiki/Image_scaling' },
    ],
    tool: 'upscaler',
    toolLabel: 'Open the Image Upscaler',
    body: [
      { type: 'h2', text: 'How ordinary resizing enlarges an image' },
      {
        type: 'p',
        text: 'Classic methods such as bilinear or bicubic interpolation create each new pixel by blending the colours of its neighbours. The result has the right size but no new detail: edges turn soft and the whole image looks slightly out of focus. The more you enlarge, the blurrier it gets.',
      },
      { type: 'h2', text: 'What an AI upscaler does differently' },
      {
        type: 'p',
        text: 'A super-resolution model is a neural network trained on pairs of images: a sharp original and a shrunken copy. It learns what kinds of fine structure usually sit behind a given blurry patch: how an edge, a strand of hair, brick or fabric weave tends to look up close. When you upscale, it draws that likely detail into the new pixels. Edges stay crisp and textures look natural instead of smeared.',
      },
      { type: 'h2', text: 'Where it works well' },
      {
        type: 'ul',
        items: [
          'Small product photos or logos that need to fill a larger slot.',
          'Old digital-camera photos (2 to 5 megapixels) you want to print bigger.',
          'Web images saved at low resolution, as long as they are not heavily compressed.',
          'Illustrations, game art and graphics with clean edges.',
        ],
      },
      { type: 'h2', text: 'The honest limits' },
      {
        type: 'ul',
        items: [
          'It guesses, it does not recover. Detail that was never captured cannot be brought back; the model fills in something believable. Never rely on an upscaled image as evidence of what something really looked like.',
          'Tiny text usually stays unreadable or becomes confidently wrong.',
          'Faces that are only a few pixels wide can come out looking like a different person.',
          'Heavy JPG blockiness may be sharpened along with the real detail. Start from the best-quality original you have.',
          'Beyond 4× the results become increasingly artificial. For bigger jumps, upscale in stages and check each one.',
        ],
      },
      {
        type: 'tip',
        text: 'Upscale first, then crop and compress. Compressing before upscaling bakes in artefacts that the model will then enlarge.',
      },
      { type: 'h2', text: 'Choosing 2× or 4×' },
      {
        type: 'p',
        text: 'Pick the smallest factor that reaches the size you need. A 1000-pixel-wide image upscaled 2× gives 2000 pixels, enough for most web layouts and a 6-inch print at about 300 pixels per inch. Use 4× only when you genuinely need the extra size, because processing takes longer and the invented detail becomes more noticeable.',
      },
      {
        type: 'figure',
        src: '/guides/upscale-2x-4x.svg',
        alt: '2x upscaling turns 1000 px into 2000 px and each pixel into 4; 4x turns it into 4000 px and each pixel into 16',
        caption: '2× doubles the width and height, so there are four times as many pixels. 4× means sixteen times as many, all of them predicted by the model.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'What our own upscaler does' },
      {
        type: 'p',
        text: 'The Lumacut upscaler is not an AI upscaler. It belongs to the first group on this page: it enlarges with smooth resampling and then sharpens the edges. That makes it quick and predictable, it never invents a face or a letter, and the photo stays on your device. It also means it cannot rebuild texture the way a trained model can. For a small photo that has to look detailed at 4×, a dedicated AI upscaler will do more. An earlier version of this page described our tool as running an AI model. That was wrong, and we corrected it on 28 December 2026.',
      },
    ],
  },
  {
    slug: 'how-to-watermark-photos',
    author: 'shifa',
    title: 'How to Watermark Your Photos: Placement, Opacity and Best Practices',
    description:
      'Practical advice on watermarking photos: what a watermark can and cannot protect, where to place it, how opaque to make it, and how to watermark a batch consistently.',
    h1: 'How to watermark your photos without ruining them',
    intro:
      'A good watermark is visible enough to identify you and hard to crop out, but quiet enough not to spoil the picture: typically your name or logo at 30–50% opacity, sized to about 15–25% of the image width, placed over part of the subject rather than in an empty corner. It deters casual reuse and advertises you; it does not make copying impossible.',
    category: 'Watermarks',
    published: '2026-12-11',
    updated: '2026-12-11',
    sources: [
      { title: 'Digital watermarking - Wikipedia', url: 'https://en.wikipedia.org/wiki/Digital_watermarking' },
    ],
    tool: 'watermark',
    toolLabel: 'Open the Watermark tool',
    body: [
      { type: 'h2', text: 'What a watermark is for' },
      {
        type: 'p',
        text: 'Watermarks do two jobs. They credit you when your images are shared without a link, turning reposts into free advertising, and they discourage casual copying, because a marked image is less attractive to steal. A determined person can still remove one with editing tools, so treat a watermark as a deterrent and a signature, not as legal protection. Your copyright exists whether or not the image is watermarked.',
      },
      { type: 'h2', text: 'Text or logo?' },
      {
        type: 'ul',
        items: [
          'Text: your name, studio or website. Simple, readable and quick to change. Use a clean font; script fonts become illegible when small.',
          'Logo: stronger branding if you have a recognisable mark. Use a PNG with a transparent background so it does not appear as a white box.',
          'Including a short web address helps people find you when the image travels without context.',
        ],
      },
      { type: 'h2', text: 'Placement' },
      {
        type: 'p',
        text: 'Corners are the most common spot and the easiest to crop out. If deterrence matters, for client proofs or stock previews, place the mark partly over the subject, or use a faint repeating (tiled) pattern across the whole image. For portfolio and social posts, a small mark in a corner with enough margin from the edge is usually the right balance.',
      },
      {
        type: 'figure',
        src: '/guides/watermark-placement.svg',
        alt: 'The same photo watermarked three ways: small in the corner, across the subject, and as a faint tiled pattern',
        caption: 'The harder a watermark is to crop or paint out, the more it covers the picture. Pick the spot by how much protection you need.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'Size and opacity' },
      {
        type: 'ul',
        items: [
          'Opacity of 30–50% keeps the photo the hero while staying readable. Proofs can go higher.',
          'Scale the watermark relative to image width, not in fixed pixels, so it looks the same on portrait and landscape shots.',
          'Use white text on dark areas and dark text on light areas, or add a subtle shadow so it reads on mixed backgrounds.',
        ],
      },
      {
        type: 'tip',
        text: 'Always watermark a copy, never your only original. Keep clean masters so you can deliver unmarked files to clients or change your branding later.',
      },
      { type: 'h2', text: 'Watermarking many photos at once' },
      {
        type: 'p',
        text: 'Consistency looks professional. Decide on one style (text or logo, position, size relative to width, opacity) and apply it to the whole set in one pass. Lumacut’s batch tool applies the same watermark to every image and returns a single ZIP, and because it runs in your browser, client photos are never uploaded.',
      },
      { type: 'h2', text: 'When not to watermark' },
      {
        type: 'ul',
        items: [
          'Product listing images on marketplaces that forbid watermarks on the main image.',
          'Final images a client has paid for.',
          'Photos for job, visa or exam applications: they will be rejected.',
        ],
      },
    ],
  },
  {
    slug: 'optimize-images-for-website-speed',
    author: 'ehtisham',
    title: 'Optimize Images for a Faster Website: A Practical Checklist',
    description:
      'A practical checklist for faster pages: right-size images, choose WEBP, compress sensibly, set width and height, lazy-load below the fold and avoid layout shift.',
    h1: 'How to optimize images for a faster website: a practical checklist',
    intro:
      'Images are usually the heaviest part of a web page. Resize each image to the largest size it is actually displayed at, export it as WEBP at around 75–85 quality, set its width and height in the HTML, lazy-load images below the fold, and load the main hero image eagerly. These steps alone often cut page weight by more than half.',
    category: 'Web performance',
    published: '2026-12-11',
    updated: '2026-12-11',
    sources: [
      { title: 'Optimize Largest Contentful Paint - web.dev (Google)', url: 'https://web.dev/articles/optimize-lcp' },
      { title: 'Learn Images - web.dev (Google)', url: 'https://web.dev/learn/images' },
      { title: 'Image SEO best practices - Google Search Central', url: 'https://developers.google.com/search/docs/appearance/google-images' },
    ],
    tool: 'compressor',
    toolLabel: 'Open the Image Compressor',
    body: [
      { type: 'h2', text: 'Why it matters' },
      {
        type: 'p',
        text: 'Visitors leave slow pages, and Google uses page experience signals, including Core Web Vitals such as Largest Contentful Paint (LCP) and Cumulative Layout Shift (CLS), as part of how it evaluates pages. On most sites the largest element on screen is an image, so image optimisation is usually the fastest way to improve LCP.',
      },
      { type: 'h2', text: 'The checklist' },
      {
        type: 'ol',
        items: [
          'Right-size every image. If a photo displays at 800 pixels wide, do not upload a 4000-pixel original. For sharp results on high-density phone screens, export at up to twice the displayed width.',
          'Use WEBP for photos and most graphics. Keep PNG only where you need lossless edges and WEBP is not an option; use SVG for logos and icons.',
          'Compress sensibly. A quality of roughly 75–85 is visually indistinguishable from the original for most photos and much smaller.',
          'Always set width and height (or an aspect-ratio in CSS). The browser can then reserve space before the image loads, preventing content from jumping around, the main cause of poor CLS.',
          'Lazy-load images below the fold with loading="lazy". Do not lazy-load the hero image; it should load as early as possible.',
          'Serve responsive sizes with srcset and sizes, so phones download small files and large screens get bigger ones.',
          'Strip unneeded metadata. Camera EXIF data adds size and can reveal location.',
          'Cache aggressively. Give image files long cache lifetimes and change the filename when the image changes.',
        ],
      },
      {
        type: 'tip',
        text: 'Test before and after with a tool such as PageSpeed Insights. It shows which images are oversized and roughly how many kilobytes each fix will save.',
      },
      { type: 'h2', text: 'A simple workflow for small sites' },
      {
        type: 'ul',
        items: [
          'Decide the display width for each type of image on your site (for example: hero 1600 px, article image 1200 px, thumbnail 400 px).',
          'Crop and resize each image to that width.',
          'Convert to WEBP and compress to the quality that still looks clean at 100% zoom.',
          'Give each file a descriptive name (blue-ceramic-mug.webp rather than IMG_4821.webp) and write real alt text describing the image for screen readers and search engines.',
        ],
      },
      {
        type: 'figure',
        src: '/guides/web-image-sizes.svg',
        alt: 'A web page mock-up with a hero image at 1600 px wide, an article image at 1200 px and thumbnails at 400 px',
        caption: 'Example display widths for one site. The hero loads straight away; images further down are lazy-loaded.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'Common mistakes' },
      {
        type: 'ul',
        items: [
          'Using CSS to shrink a huge image: the browser still downloads the full file.',
          'Saving photos as PNG because it looks "higher quality".',
          'Lazy-loading everything, including the image visible on first load, which makes LCP worse.',
          'Leaving out alt text, which hurts accessibility and image search.',
        ],
      },
      {
        type: 'p',
        text: 'Lumacut’s compressor, converter and batch tools cover the resize–convert–compress steps for a whole folder at once, entirely in the browser.',
      },
    ],
  },
  {
    slug: 'etsy-listing-photo-size',
    author: 'ehtisham',
    title: 'Etsy Listing Photo Size (2026): Best Dimensions & Tips',
    description:
      'The best Etsy listing photo size in pixels, the right aspect ratio, how many photos to use and which shots sell, plus how to resize a whole shop of photos at once.',
    h1: 'Etsy listing photo size: the best dimensions, ratio and settings for 2026',
    intro:
      'Etsy recommends listing photos that are at least 2000 pixels on the shortest side. A good working size is 3000 × 2250 px (a 4:3 ratio) saved as a high-quality JPG of about 1 MB or less, with the product centered and some empty space around it so Etsy’s thumbnail crops never cut it off. Use as many of your photo slots as you can: a clear hero shot, a scale shot, close-up details and an in-use photo.',
    category: 'Selling online',
    published: '2026-12-12',
    updated: '2026-12-12',
    sources: [
      { title: 'Requirements and Best Practices for Images in Your Etsy Shop - Etsy Help', url: 'https://help.etsy.com/hc/en-us/articles/115015663347-Requirements-and-Best-Practices-for-Images-in-Your-Etsy-Shop' },
    ],
    tool: 'crop-resize',
    toolLabel: 'Resize photos for Etsy',
    body: [
      { type: 'h2', text: 'What size should Etsy listing photos be?' },
      {
        type: 'p',
        text: 'Aim for at least 2000 px on the shortest side. Etsy shows photos large on desktop and lets shoppers zoom, and a photo that is too small looks soft the moment someone zooms in, which is exactly when they are deciding whether to buy. There is no benefit to going far beyond about 3000 px on the long side: the file just gets heavier and slower to load on phones, where most Etsy shopping happens.',
      },
      {
        type: 'figure',
        src: '/guides/etsy-photo-frame.svg',
        alt: 'A 3000 by 2250 pixel Etsy listing photo with a potted plant centred inside a dashed square thumbnail area',
        caption: 'A 4:3 listing photo with the product centred, so it survives whichever thumbnail crop a screen uses.',
        width: 1200,
        height: 675,
      },
      {
        type: 'table',
        caption: 'Recommended Etsy image sizes',
        head: ['Image', 'Recommended size', 'Notes'],
        rows: [
          ['Listing photo', '3000 × 2250 px (4:3)', 'At least 2000 px on the shortest side'],
          ['Square listing photo', '2500 × 2500 px', 'Works well if your thumbnails are cropped square'],
          ['Shop icon', '500 × 500 px', 'Shown as a small circle or square, so keep the logo simple'],
          ['Shop banner (big)', '3360 × 840 px', 'Keep text in the center; edges are cropped on phones'],
        ],
      },
      { type: 'h2', text: 'Which aspect ratio works best?' },
      {
        type: 'p',
        text: 'Etsy crops your first photo into a thumbnail, and the shape of that thumbnail is not the same everywhere: search results, your shop page and the mobile app can all frame it slightly differently. The safe approach is a 4:3 landscape or a square photo with the product in the middle and a margin of empty background on every side. After uploading, use Etsy’s thumbnail adjustment step to check exactly what shoppers will see in search.',
      },
      {
        type: 'tip',
        text: 'Shoot a little wider than you think you need. You can always crop in later, but you cannot add background that was never in the frame.',
      },
      { type: 'h2', text: 'Does resolution (PPI or DPI) matter on Etsy?' },
      {
        type: 'p',
        text: 'Not for how the photo looks online. Screens only care about pixel dimensions, so a 3000 × 2250 px photo looks identical whether its file says 72 PPI or 300 PPI. The PPI number only matters when something is printed. If you sell printable art or digital downloads, that is different: there you should state the print sizes and make the files 300 DPI at those sizes.',
      },
      { type: 'h2', text: 'How many photos should an Etsy listing have?' },
      {
        type: 'p',
        text: 'Use every slot you can fill with a genuinely useful photo. Etsy now allows up to 20 photos plus a short video per listing. Shoppers cannot touch the product, so each photo should answer a question they would otherwise message you about.',
      },
      {
        type: 'ol',
        items: [
          'Hero shot: the product alone on a clean, bright background. This is your thumbnail, so it has to read clearly at a small size.',
          'Scale shot: the product held in a hand, worn, or next to an everyday object so its real size is obvious.',
          'Detail shots: texture, stitching, materials, engraving, clasps, whatever shows quality.',
          'In-use or lifestyle shot: the product in a real setting, styled for your buyer.',
          'Options: every color, size or variation you offer.',
          'Size chart or dimensions graphic, packaging, and gift-wrapping if you offer it.',
        ],
      },
      { type: 'h2', text: 'Do Etsy photos need a white background?' },
      {
        type: 'p',
        text: 'No. Unlike Amazon, Etsy does not require a white background. A clean, light, uncluttered background usually makes the best thumbnail because the product stands out in a busy search grid, while lifestyle photos work better further down the listing. Whatever you choose, keep it consistent across your shop so your listings look like they belong together.',
      },
      { type: 'h2', text: 'File format and file size' },
      {
        type: 'ul',
        items: [
          'Upload JPG for photos. PNG is fine for graphics such as size charts, but photo files saved as PNG are much larger for no visible gain.',
          'Keep each photo around 1 MB or less. Large files slow your listing down on mobile data without making it look any better.',
          'Use the sRGB color profile. Photos in other profiles can look dull or oddly colored in browsers.',
          'Name files descriptively before uploading (sterling-silver-leaf-ring.jpg rather than IMG_2041.jpg). It keeps your own library organized.',
        ],
      },
      { type: 'h2', text: 'How to resize all your Etsy photos at once' },
      {
        type: 'ol',
        items: [
          'Pick one target size for the whole shop, for example 3000 × 2250 px.',
          'Open Lumacut’s batch tool and add your photos. They are processed in your browser and never uploaded anywhere.',
          'Choose the target size, keep the aspect ratio locked and choose JPG output at high quality.',
          'Download the ZIP and upload the resized photos to your listings.',
        ],
      },
      { type: 'h2', text: 'Common Etsy photo mistakes' },
      {
        type: 'ul',
        items: [
          'Product touching the edges of the frame, so the thumbnail cuts it off.',
          'Dark, yellow-tinted indoor lighting. Shoot near a window in daylight instead.',
          'Only one photo, or several near-identical angles.',
          'Heavy filters that change the real color of the product: the most common reason for “not as described” complaints.',
          'Mixed sizes and backgrounds across the shop, which looks less professional in your shop grid.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the best image size for Etsy listings?',
        a: 'At least 2000 pixels on the shortest side. 3000 × 2250 px (4:3) or 2500 × 2500 px (square) are good working sizes, saved as JPG at around 1 MB or less.',
      },
      {
        q: 'Why are my Etsy photos blurry?',
        a: 'Usually because the original is too small or was heavily compressed before upload. Start from the original camera photo, resize it to about 3000 px on the long side, and save it as a high-quality JPG.',
      },
      {
        q: 'How many photos can I add to an Etsy listing?',
        a: 'Etsy allows up to 20 photos and one video per listing. Use as many useful photos as you can: hero, scale, details, lifestyle and variations.',
      },
      {
        q: 'Does Etsy require a white background?',
        a: 'No. A clean, light background makes thumbnails stand out, but Etsy allows any background. Consistency across your shop matters more than the exact color.',
      },
    ],
  },
  {
    slug: 'cricut-print-then-cut-max-size',
    author: 'shifa',
    title: 'Cricut Print Then Cut Max Size & Best Image Settings',
    description:
      'The maximum Cricut Print Then Cut size, the pixel dimensions you need at 300 DPI, and how to prepare sharp, cleanly cut images in Design Space.',
    h1: 'Cricut Print Then Cut maximum size, and how to prepare images that cut cleanly',
    intro:
      'On Letter (8.5 × 11 in) or A4 paper, the maximum Print Then Cut size in Cricut Design Space is 6.75 × 9.25 inches. For a sharp print at that size your image should be about 2025 × 2775 pixels (300 DPI). Upload a PNG with a transparent background, keep “Add bleed” switched on, and print on matte white paper so the machine’s sensor can read the registration marks.',
    category: 'Printing & crafts',
    published: '2026-12-12',
    updated: '2026-12-28',
    tool: 'background-remover',
    toolLabel: 'Make a transparent PNG',
    body: [
      { type: 'h2', text: 'What is the maximum Print Then Cut size?' },
      {
        type: 'p',
        text: 'With Letter or A4 paper, Design Space limits Print Then Cut designs to 6.75 × 9.25 inches. The rest of the page is reserved for the black registration border that the machine scans to line up its cut with your print. If a design is larger than that, Design Space will flag it and ask you to resize it before you can continue. Some machines and newer versions of Design Space support larger paper sizes, so always check the limit Design Space shows after you pick your paper size.',
      },
      {
        type: 'figure',
        src: '/guides/cricut-print-area.svg',
        alt: 'A Letter page with the 6.75 by 9.25 inch Print Then Cut area inside a black registration border',
        caption: 'On Letter or A4 paper the printable, cuttable area is 6.75 × 9.25 in; the rest of the page holds the registration border.',
        width: 1200,
        height: 675,
      },
      {
        type: 'table',
        caption: 'Print Then Cut size and pixels needed',
        head: ['Paper', 'Max print area', 'Pixels at 300 DPI', 'Pixels at 150 DPI (minimum)'],
        rows: [
          ['Letter (8.5 × 11 in)', '6.75 × 9.25 in', '2025 × 2775 px', '1013 × 1388 px'],
          ['A4 (210 × 297 mm)', '6.75 × 9.25 in', '2025 × 2775 px', '1013 × 1388 px'],
          ['Sticker sheet, 2 × 2 in stickers', '2 × 2 in each', '600 × 600 px each', '300 × 300 px each'],
          ['3 in round sticker', '3 × 3 in', '900 × 900 px', '450 × 450 px'],
        ],
      },
      { type: 'h2', text: 'What resolution should Print Then Cut images be?' },
      {
        type: 'p',
        text: 'Aim for 300 DPI at the size you will print: multiply the printed width and height in inches by 300. A 3-inch sticker needs a 900-pixel image. Around 150 DPI is the lowest that still looks acceptable on paper; below that, edges look jagged and text blurs. If your only copy of an image is small, enlarging and sharpening it before you upload gives cleaner edges than stretching it in Design Space, but it will not add detail.',
      },
      {
        type: 'tip',
        text: 'Design Space shows an uploaded image at a default size that often has nothing to do with its pixel count. Always set the real width and height yourself with the aspect-ratio lock closed.',
      },
      { type: 'h2', text: 'PNG or JPG for Print Then Cut?' },
      {
        type: 'p',
        text: 'Use PNG with a transparent background whenever you can. Design Space then cuts around the actual shape of the design instead of a rectangle, and you skip its manual background cleanup, which struggles with hair, soft edges and fine detail. Removing the background before you upload, with a dedicated background remover, gives a much cleaner outline.',
      },
      { type: 'h2', text: 'How to prepare an image for Print Then Cut' },
      {
        type: 'ol',
        items: [
          'Start from the largest, sharpest version of the image you have. Upscale it if it is under 150 DPI at your print size.',
          'Remove the background so you have a transparent PNG.',
          'Crop away any empty transparent space around the design so its size in Design Space is accurate.',
          'Upload to Design Space, choose the Print Then Cut image option, and set the exact width and height.',
          'Group multiple stickers onto one canvas, staying inside 6.75 × 9.25 in.',
          'Click Make It, leave “Add bleed” on, and print from the Design Space print dialog.',
        ],
      },
      { type: 'h2', text: 'Why is my Cricut not reading the registration marks?' },
      {
        type: 'ul',
        items: [
          'Glossy or holographic paper reflects light into the sensor. Matte white paper reads most reliably; for glossy sticker paper, try covering the shiny area around the border with matte tape or printing on a matte version.',
          'Strong overhead light or direct sun shining on the machine can confuse the sensor.',
          'The printer scaled the page. In your printer settings, print at 100% (“Actual size”), never “Fit to page”.',
          'The paper is not lined up with the top-left corner of the mat.',
        ],
      },
      { type: 'h2', text: 'Why are my cuts off-center?' },
      {
        type: 'p',
        text: 'Run Print Then Cut calibration from the Design Space menu. It prints a test sheet, cuts it, and asks you to adjust until the cut lines sit inside the printed boxes. Calibrate again whenever you change machines, update Design Space, or notice the cut drifting. Keeping bleed on hides any small drift that remains by extending the print slightly beyond the cut line.',
      },
      { type: 'h2', text: 'Best printer and paper setup' },
      {
        type: 'ul',
        items: [
          'An inkjet printer is the usual choice; laser prints can be shiny and harder for the sensor to read.',
          'Print at the highest quality setting with the correct paper type selected in the printer dialog.',
          'Let ink dry for a few minutes before cutting so it does not smudge on the mat.',
          'Printable vinyl and sticker paper need a lighter cut setting than cardstock, so do a small test cut first.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the maximum size for Cricut Print Then Cut?',
        a: 'On Letter or A4 paper, 6.75 × 9.25 inches. Check the limit Design Space shows for your paper size, as some setups support larger sheets.',
      },
      {
        q: 'What DPI should Print Then Cut images be?',
        a: '300 DPI at the printed size is ideal; 150 DPI is the practical minimum. A full 6.75 × 9.25 in design needs about 2025 × 2775 pixels.',
      },
      {
        q: 'Should I upload a PNG or JPG to Cricut Design Space?',
        a: 'A PNG with a transparent background. Design Space then cuts around the design’s real outline instead of a rectangle, with no manual background cleanup.',
      },
      {
        q: 'Why won’t my Cricut read the Print Then Cut marks?',
        a: 'The most common causes are glossy paper, bright light on the machine, and the printer scaling the page. Use matte paper and print at 100% actual size.',
      },
    ],
  },
  {
    slug: 'sublimation-image-size-and-dpi',
    author: 'shifa',
    title: 'Sublimation Size Chart: 11 oz & 15 oz Mugs, Tumblers, Shirts',
    description:
      'Mug sublimation size: 8.5 × 3.5 in (2550 × 1050 px) for 11 oz and 8.5 × 4 in for 15 oz mugs, at 300 DPI. Plus tumbler and T-shirt sizes and mirroring tips.',
    h1: 'Sublimation image size and DPI: a size chart for mugs, tumblers and shirts',
    intro:
      'Sublimation designs should be 300 DPI at the exact size of the printed area. That means roughly 2550 × 1050 px for an 11 oz mug wrap (8.5 × 3.5 in), 2790 × 2460 px for a 20 oz skinny tumbler (about 9.3 × 8.2 in) and around 3300 px wide for an adult T-shirt front (11 in). Save the design as a PNG with a transparent background, mirror it before printing, and remember that sublimation cannot print white.',
    category: 'Printing & crafts',
    published: '2026-12-12',
    updated: '2026-12-18',
    sources: [
      { title: 'Dye-sublimation printing - Wikipedia', url: 'https://en.wikipedia.org/wiki/Dye-sublimation_printing' },
    ],
    tool: 'upscaler',
    toolLabel: 'Upscale a low-resolution design',
    body: [
      { type: 'h2', text: 'What DPI is best for sublimation?' },
      {
        type: 'p',
        text: '300 DPI at the final printed size. Sublimation ink soaks into the polyester coating rather than sitting on top, so small flaws such as soft edges and pixelated text become very visible on a glossy mug or tumbler. To find the pixels you need, multiply each side in inches by 300. If you only have a smaller image, upscale it before printing rather than letting the printer stretch it.',
      },
      {
        type: 'table',
        caption: 'Common sublimation design sizes at 300 DPI (templates vary slightly by blank brand)',
        head: ['Blank', 'Design size (inches)', 'Pixels at 300 DPI'],
        rows: [
          ['11 oz mug (full wrap)', '8.5 × 3.5 in', '2550 × 1050 px'],
          ['15 oz mug (full wrap)', '8.5 × 4 in', '2550 × 1200 px'],
          ['20 oz skinny tumbler (straight)', '9.3 × 8.2 in', '2790 × 2460 px'],
          ['Adult T-shirt (front)', '10–12 in wide', '3000–3600 px wide'],
          ['Youth T-shirt (front)', '8–9 in wide', '2400–2700 px wide'],
          ['Mouse pad (rectangle)', '9.25 × 7.75 in', '2775 × 2325 px'],
          ['Square coaster', '4 × 4 in', '1200 × 1200 px'],
        ],
      },
      {
        type: 'tip',
        text: 'Blanks from different suppliers vary by a few millimeters. Measure your actual mug or tumbler (the printable height and the circumference minus the handle gap) before you finalize a template.',
      },
      { type: 'h2', text: 'Do you mirror sublimation prints?' },
      {
        type: 'p',
        text: 'Yes. The design is printed onto transfer paper and then pressed face-down onto the blank, so it must be printed as a mirror image to come out the right way round. This matters most for text. Check your printer software before you mirror manually: some sublimation print drivers and design apps have a “mirror” setting already switched on, and mirroring twice prints the design backwards.',
      },
      {
        type: 'figure',
        src: '/guides/sublimation-mug-wrap.svg',
        alt: 'A mug wrap design reading Best Mum Ever, and the same design mirrored for printing on sublimation paper',
        caption: 'The transfer is pressed face-down, so you print the mirror image and it comes out the right way round on the mug.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'PNG or JPG for sublimation?' },
      {
        type: 'p',
        text: 'Use PNG. It is lossless, so edges stay crisp, and it supports transparency, which matters for shirts and any design that does not cover the whole blank. A JPG always has a solid background, and its compression adds faint blotches around text and sharp lines that show up after pressing.',
      },
      {
        type: 'cta',
        text: 'Design on a white or colored background? Remove it and download a transparent PNG, free and right in your browser.',
        href: '/tool/background-remover',
        label: 'Make a transparent PNG',
      },
      { type: 'h2', text: 'Why can’t sublimation print white?' },
      {
        type: 'p',
        text: 'Sublimation dyes the material rather than covering it with ink, and there is no white sublimation ink. Anything white in your design simply shows the color of the blank. That is why sublimation works best on white or very light blanks with a polyester coating or a high polyester content, and why a transparent PNG background and a white background look the same once pressed on a white mug.',
      },
      { type: 'h2', text: 'Why do my sublimation prints look dull on paper?' },
      {
        type: 'p',
        text: 'That is normal. Sublimation ink looks faded on the transfer paper and only becomes bright after heat turns it into gas and bonds it with the polyester. Judge colors after pressing, not before. If colors are still off after pressing, use the ICC color profile recommended for your ink and paper, and check your time, temperature and pressure.',
      },
      { type: 'h2', text: 'How to prepare a sublimation design step by step' },
      {
        type: 'ol',
        items: [
          'Check the template size for your exact blank and set your canvas to that size at 300 DPI.',
          'If the artwork is too small, upscale it 2× or 4× so it reaches 300 DPI at the printed size.',
          'For full-wrap mugs and tumblers, extend the background about 0.1–0.25 in past every edge so no blank strip shows after pressing.',
          'Remove any background you do not want printed and save as PNG.',
          'Print mirrored, on sublimation paper, at the highest quality setting.',
          'Press according to your blank supplier’s time and temperature guide.',
        ],
      },
      { type: 'h2', text: 'Common sublimation image problems' },
      {
        type: 'ul',
        items: [
          'Blurry or pixelated result: the design was under 150 DPI at the printed size.',
          'Backwards text: the design was not mirrored, or was mirrored twice.',
          'White strip at the seam of a tumbler: the design did not include bleed past the edges.',
          'Washed-out colors on a cotton shirt: sublimation needs polyester; it barely bonds to cotton.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What size should a sublimation design be for an 11 oz mug?',
        a: 'About 8.5 × 3.5 inches for a full wrap, which is 2550 × 1050 pixels at 300 DPI. Check your blank’s template, as sizes vary slightly between brands.',
      },
      {
        q: 'What is the right size for a 15 oz mug sublimation design?',
        a: 'About 8.5 × 4 inches for a full wrap, which is 2550 × 1200 pixels at 300 DPI. The 15 oz mug is taller than the 11 oz, while the wrap width is about the same.',
      },
      {
        q: 'What size is a 20 oz skinny tumbler sublimation template?',
        a: 'A straight 20 oz skinny tumbler is usually about 9.3 × 8.2 inches, or 2790 × 2460 pixels at 300 DPI. Measure your tumbler to confirm.',
      },
      {
        q: 'Is 150 DPI OK for sublimation?',
        a: '150 DPI is the lowest that usually looks acceptable. 300 DPI gives noticeably sharper text and edges, especially on glossy mugs and tumblers.',
      },
      {
        q: 'Do I need to mirror sublimation images?',
        a: 'Yes, because the transfer is pressed face-down. Check whether your printer software already mirrors automatically so you do not mirror twice.',
      },
    ],
  },
  {
    slug: 'christmas-card-photo-size',
    author: 'ehtisham',
    title: 'Christmas Card Photo Size: 5x7, 4x6 & Square in Pixels',
    description:
      'The right photo size for 5x7, 4x6 and square Christmas cards in pixels, how much bleed to leave, how to crop a phone photo without cutting heads off, and postage tips.',
    h1: 'Christmas card photo size: pixels for 5x7, 4x6 and square cards',
    intro:
      'For a sharp printed Christmas card, use a photo of at least 1500 × 2100 pixels for a 5x7 card, 1200 × 1800 pixels for a 4x6 card, or 1500 × 1500 pixels for a 5x5 square card, that is 300 DPI. Leave about 1/8 inch of extra image on every side for bleed, and keep faces at least 1/4 inch away from the edges so nobody gets trimmed off.',
    category: 'Printing & crafts',
    published: '2026-12-12',
    updated: '2026-12-12',
    tool: 'crop-resize',
    toolLabel: 'Crop your photo to card size',
    body: [
      { type: 'h2', text: 'What size photo do you need for a Christmas card?' },
      {
        type: 'p',
        text: 'Printers aim for 300 pixels per inch, so multiply the card size in inches by 300. Most modern phone photos (about 4000 × 3000 pixels) are more than big enough for any standard card. Problems start when the photo was saved from a messaging app or social media, which shrink and compress images heavily, always use the original from your camera roll.',
      },
      {
        type: 'table',
        caption: 'Christmas card photo sizes at 300 DPI',
        head: ['Card size', 'Pixels (no bleed)', 'Pixels with 1/8 in bleed', 'Common envelope'],
        rows: [
          ['5 × 7 in', '1500 × 2100 px', '1575 × 2175 px', 'A7 (5.25 × 7.25 in)'],
          ['4 × 6 in', '1200 × 1800 px', '1275 × 1875 px', 'A6 (4.75 × 6.5 in)'],
          ['5 × 5 in (square)', '1500 × 1500 px', '1575 × 1575 px', '5.5 × 5.5 in square'],
          ['4.25 × 5.5 in (folded A2)', '1275 × 1650 px', '1350 × 1725 px', 'A2 (4.375 × 5.75 in)'],
        ],
      },
      { type: 'h2', text: 'What is bleed, and do I need it?' },
      {
        type: 'p',
        text: 'Bleed is extra image beyond the edge of the card. Cards are printed on larger sheets and then trimmed, and the blade can move a fraction of an inch. Bleed makes sure that if it does, you get a slightly tighter crop instead of a thin white line. Most online card printers build the bleed into their templates for you, your job is to keep faces and text inside the “safe area” they show, usually about 1/4 inch in from the trim line.',
      },
      {
        type: 'figure',
        src: '/guides/card-bleed-safe-area.svg',
        alt: 'A 5 by 7 inch Christmas card showing the bleed past the edge, the trim line, and a dashed safe area',
        caption: 'Fill the bleed with photo, expect the printer to cut on the trim line, and keep faces and text inside the safe area.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'How to crop a phone photo for a 5x7 or 4x6 card' },
      {
        type: 'p',
        text: 'Phone photos are 4:3, which is a slightly different shape from both common card sizes. A 5x7 card (5:7) trims about 5% off the photo, while a 4x6 card (2:3) trims about 11%. That is why the edges of a group shot sometimes disappear on a 4x6 card. Crop it yourself before uploading so you choose what is lost.',
      },
      {
        type: 'ol',
        items: [
          'Open the original photo (not a screenshot or a copy from a chat app).',
          'Choose the card’s ratio (5:7 for a 5x7 card or 2:3 for a 4x6 card) in a crop tool.',
          'Position the crop so faces sit comfortably inside the frame, with space above heads.',
          'Export as a high-quality JPG and upload that file to your card printer.',
          'Check the printer’s preview carefully: zoom in on faces and edges before ordering.',
        ],
      },
      {
        type: 'tip',
        text: 'Leave empty space at the top or bottom of the photo when you take it. Many card designs put the greeting over the photo, and you want it over sky or wall, not over someone’s face.',
      },
      { type: 'h2', text: 'Why does the printer say my photo is low resolution?' },
      {
        type: 'p',
        text: 'Card printers warn you when a photo would print below roughly 150 pixels per inch at the card size, which looks soft. The usual causes are a photo saved from social media, a heavy zoom crop, or a screenshot. Find the original file. If the original really is small, an AI upscaler can double or quadruple it with cleaner detail than the printer’s own enlargement.',
      },
      { type: 'h2', text: 'Tips for a better Christmas card photo' },
      {
        type: 'ul',
        items: [
          'Shoot in soft daylight near a window or outdoors in shade; avoid harsh midday sun and flash.',
          'Take a burst of photos. With kids or pets, one frame where everyone looks good is enough.',
          'Pick portrait or landscape to match the card design you plan to use before the shoot.',
          'Go easy on filters: strong filters often print darker and more orange than they look on a phone.',
          'Keep the original colors in sRGB; most consumer printers expect it.',
        ],
      },
      { type: 'h2', text: 'Postage: what to know before you mail' },
      {
        type: 'ul',
        items: [
          'Standard 5x7 cards in A7 envelopes mail at the regular first-class letter rate in the US.',
          'Square envelopes cost more to mail with USPS because they cannot go through sorting machines (a non-machinable surcharge applies).',
          'Flat photo postcards qualify for the cheaper USPS postcard rate only if they are no larger than 4.25 × 6 inches and on card stock.',
          'Order early: popular card printers set last order dates for Christmas delivery in mid-December.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What size photo do I need for a 5x7 Christmas card?',
        a: 'At least 1500 × 2100 pixels for a sharp print at 300 DPI, or 1575 × 2175 pixels if you include 1/8 inch of bleed.',
      },
      {
        q: 'What resolution is needed for a 4x6 photo card?',
        a: '1200 × 1800 pixels at 300 DPI. Any recent phone photo is larger than this, as long as you use the original file.',
      },
      {
        q: 'Why do heads get cut off on my photo card?',
        a: 'Phone photos are 4:3, so a 5x7 or 4x6 card trims some of the image. Crop the photo to the card’s ratio yourself and keep faces 1/4 inch from the edges.',
      },
      {
        q: 'Do square Christmas cards cost more to mail?',
        a: 'Yes, in the US. Square envelopes cannot go through USPS sorting machines, so a non-machinable surcharge is added to the postage.',
      },
    ],
  },
  {
    slug: 'us-passport-photo-requirements',
    author: 'ehtisham',
    title: 'US Passport Photo Size & Requirements: 2x2 in (600x600 px)',
    description:
      'A US passport photo is 2x2 inches (51x51 mm), or 600x600 px at 300 DPI, with a 1 to 1 3/8 inch head on a white background. Every rule, plus a free 2x2 photo maker.',
    h1: 'US passport photo size and requirements (2x2 inches)',
    intro:
      'A US passport photo must be 2 × 2 inches (51 × 51 mm), in color, taken in the last 6 months, on a plain white or off-white background with no shadows. Your head, from the bottom of the chin to the top of the head, must measure 1 to 1 3/8 inches (25–35 mm). Take off your glasses, keep your eyes open and your mouth closed (a smile is fine), and do not edit or filter the photo. In pixels, a 2 × 2 inch photo printed at 300 DPI is 600 × 600 px, with the head 300 to 413 px tall.',
    category: 'ID photos',
    published: '2026-12-12',
    updated: '2026-12-18',
    sources: [
      { title: 'Passport photos - U.S. Department of State, travel.state.gov', url: 'https://travel.state.gov/content/travel/en/passports/how-apply/photos.html' },
      { title: 'Upload a digital photo (online renewal) - U.S. Department of State', url: 'https://travel.state.gov/en/passports/renew-replace/online/upload-digital-photo.html' },
    ],
    tool: 'crop-resize',
    toolHref: '/passport-photo-2x2',
    toolLabel: 'Make your 2x2 passport photo',
    body: [
      {
        type: 'cta',
        text: 'Already have a photo against a white wall? Crop it to a 2 × 2 inch square at 600 × 600 px in your browser. It is free, and the photo is never uploaded.',
        href: '/passport-photo-2x2',
        label: 'Make your 2x2 passport photo',
      },
      { type: 'h2', text: 'US passport photo size in inches, mm and pixels' },
      {
        type: 'table',
        caption: 'US passport photo dimensions (pixels at 300 DPI, the usual photo print quality)',
        head: ['Measurement', 'Inches', 'Millimeters', 'Pixels'],
        rows: [
          ['Photo size', '2 × 2 in', '51 × 51 mm', '600 × 600 px'],
          ['Head height (chin to top of head)', '1 to 1 3/8 in', '25 to 35 mm', '300 to 413 px'],
        ],
      },
      {
        type: 'p',
        text: 'The 2 × 2 inch size is the same for adults, children and babies, and for first passports and renewals. A US visa photo uses the same 2 × 2 inch square. If you renew online, you upload a digital photo instead of mailing a print: the State Department accepts a JPG, PNG, HEIC or HEIF file between 54 KB and 10 MB, and its photo tool checks the basic requirements and lets you crop the photo.',
      },
      { type: 'h2', text: 'What are the US passport photo requirements?' },
      {
        type: 'table',
        caption: 'US passport photo requirements at a glance',
        head: ['Requirement', 'Rule'],
        rows: [
          ['Size', '2 × 2 inches (51 × 51 mm), 600 × 600 px at 300 DPI'],
          ['Head size', '1 to 1 3/8 inches (25–35 mm), chin to top of head'],
          ['Background', 'Plain white or off-white, with no shadows, texture, objects or lines'],
          ['Age of photo', 'Taken within the last 6 months'],
          ['Color', 'Color only: no black-and-white'],
          ['Expression', 'Neutral or a natural smile, eyes open, mouth closed, facing the camera'],
          ['Glasses', 'Not allowed: take off eyeglasses, sunglasses and tinted glasses (medical exception needs a signed doctor’s statement)'],
          ['Head coverings', 'Not allowed unless for religious or medical reasons, with a signed statement; the full face must be visible'],
          ['Clothing', 'No uniforms, camouflage, headphones or wireless earbuds'],
          ['Editing', 'No filters, apps or software changes; no red-eye'],
          ['Lighting', 'Even light on the face; not overexposed or too dark'],
          ['Printing', 'Matte or glossy photo-quality paper; no photocopies or scans'],
        ],
      },
      {
        type: 'figure',
        src: '/guides/passport-head-size.svg',
        alt: 'A 2 by 2 inch passport photo with the head measuring 1 to 1 3/8 inches from chin to top of hair',
        caption: 'The photo is 2 × 2 in, and the head from chin to top of hair must measure 1 to 1 3/8 in, about 300 to 413 pixels at 300 DPI.',
        width: 1200,
        height: 675,
      },
      {
        type: 'p',
        text: 'These rules come from the US Department of State, which publishes the full requirements and example photos on travel.state.gov. Rules can change, so check there before you apply: a rejected photo can delay your passport by weeks.',
      },
      { type: 'h2', text: 'Can I take my own passport photo at home?' },
      {
        type: 'p',
        text: 'Yes. The State Department lists a friend or family member as one way to get your photo taken, as long as the photo meets every requirement. Avoid selfies: holding the phone at arm’s length distorts your face, tilts your head and usually makes your head too big in the frame. Ask someone to take the photo, or put your phone on a tripod or a stack of books and use the timer.',
      },
      {
        type: 'ol',
        items: [
          'Stand several feet in front of a plain white or off-white wall. Stepping away from the wall reduces shadows behind you.',
          'Face a window so daylight falls evenly on your face. Avoid overhead lights that cast shadows under your eyes and nose.',
          'Remove glasses, hats and headphones. Push hair away from your face so your eyebrows and face outline are visible.',
          'Have the camera at eye level, about 4 feet away, and fill the frame with your head and the top of your shoulders.',
          'Take several photos with a neutral expression or a natural smile with your mouth closed, eyes open, looking straight into the lens.',
          'Pick the sharpest one and crop it to a square with your head 1 to 1 3/8 inches tall at the 2-inch print size.',
        ],
      },
      {
        type: 'tip',
        text: 'Get the background right in the photo itself. The State Department does not allow altered photos, so shooting against a genuinely white wall is safer than replacing the background in an app.',
      },
      { type: 'h2', text: 'How to make a 2x2 passport photo online for free' },
      {
        type: 'ol',
        items: [
          'Take the photo as described above, against a white or off-white wall.',
          'Open the free 2x2 passport photo tool. The crop box is already locked to a square.',
          'Drag and resize the box so your head fills one half to about two thirds of the height, with a little space above the hair.',
          'Download the 600 × 600 pixel JPG. Cropping is fine; do not change the background or retouch your face.',
          'Print it on a 4 × 6 sheet (see below) or upload it if you are renewing online.',
        ],
      },
      {
        type: 'cta',
        text: 'Crop your photo to an exact 2 × 2 inch square (600 × 600 px). Free, no sign-up, and nothing is uploaded.',
        href: '/passport-photo-2x2',
        label: 'Open the 2x2 photo tool',
      },
      { type: 'h2', text: 'What size is a US passport photo in pixels?' },
      {
        type: 'p',
        text: 'For printing, 600 × 600 pixels gives a 2 × 2 inch photo at 300 DPI, which is the quality photo labs print at. Your head should then be 300 to 413 pixels tall from chin to crown. If you renew your passport online, the application checks your digital photo and lets you reposition or crop it; the file must be a JPG, PNG, HEIC or HEIF between 54 KB and 10 MB. If your photo is too large, the image compressor can bring it under 10 MB without changing what it shows.',
      },
      { type: 'h2', text: 'How to print passport photos cheaply' },
      {
        type: 'p',
        text: 'Instead of paying for passport photo service, you can print the photo yourself as a standard 4 × 6 inch print, which pharmacies and photo labs such as Walgreens and CVS print for well under a dollar. The State Department asks for matte or glossy photo-quality paper, and does not accept photocopies or scanned photos.',
      },
      {
        type: 'ol',
        items: [
          'Make a 1200 × 1800 pixel canvas, a 4 × 6 inch print at 300 DPI.',
          'Place two copies of your 600 × 600 pixel passport photo on it, with a little white space around each.',
          'Save as a high-quality JPG and order it as a regular 4 × 6 print on photo paper (matte or glossy).',
          'Cut out the photos carefully along the 2 × 2 inch edges with a ruler and a craft knife or guillotine.',
        ],
      },
      { type: 'h2', text: 'Common reasons passport photos are rejected' },
      {
        type: 'ul',
        items: [
          'Shadows on the face or on the background behind the head.',
          'Head too small or too large, usually from standing too far from or too close to the camera.',
          'Glasses worn in the photo.',
          'A blurry, grainy or pixelated print, often from a low-quality phone screenshot, or visible printer dots.',
          'Filters, beauty modes or edits applied by the phone’s camera app: turn these off before you shoot.',
          'An exaggerated expression or an open mouth.',
          'An old photo: it must have been taken within the last 6 months and look like you now.',
        ],
      },
      { type: 'h2', text: 'Passport photos for babies and children' },
      {
        type: 'p',
        text: 'Every applicant needs their own photo, including newborns. No one else, including a parent’s hands, can appear in the photo. An easy method for babies is to lay them on their back on a plain white sheet and take the photo from directly above, or to cover a car seat with a white sheet. Take many shots and choose one where the baby faces the camera.',
      },
    ],
    faqs: [
      {
        q: 'What size is a US passport photo?',
        a: '2 × 2 inches (51 × 51 mm), with the head measuring 1 to 1 3/8 inches (25–35 mm) from chin to top of head. In pixels, that is 600 × 600 at 300 DPI.',
      },
      {
        q: 'What are the passport picture dimensions in pixels?',
        a: '600 × 600 pixels gives a 2 × 2 inch print at 300 DPI, with the head 300 to 413 pixels tall. For online renewal, upload a JPG, PNG, HEIC or HEIF file between 54 KB and 10 MB; the application lets you crop it.',
      },
      {
        q: 'Is a US passport photo 2x2?',
        a: 'Yes. US passport photos are 2 × 2 inch squares for every age and for both new passports and renewals. US visa photos use the same 2 × 2 inch size.',
      },
      {
        q: 'Can I wear glasses in a US passport photo?',
        a: 'No. Take off eyeglasses, sunglasses and tinted glasses, and do not rest them on your head. If you cannot remove them for medical reasons, include a signed statement from your doctor.',
      },
      {
        q: 'Can I smile in my passport photo?',
        a: 'Yes. A natural smile is allowed as long as your eyes are open and your mouth is closed. Avoid exaggerated expressions. A neutral expression is also fine.',
      },
      {
        q: 'Can I take a US passport photo with my phone?',
        a: 'Yes. Have someone else take it, or use a tripod and the timer, with the camera several feet away. A selfie at arm’s length usually distorts your face and makes your head the wrong size. Turn off filters and beauty modes.',
      },
      {
        q: 'What background is required for a US passport photo?',
        a: 'A plain white or off-white background, free of shadows, texture, objects and lines.',
      },
      {
        q: 'Can I print my passport photo at home?',
        a: 'Yes, if you print it on matte or glossy photo-quality paper and it is sharp, with no visible printer dots. Photocopies and scanned photos are not accepted. A 4 × 6 print from a pharmacy photo lab is the cheapest reliable option.',
      },
    ],
  },
  {
    slug: 'photo-print-sizes-in-pixels',
    author: 'shifa',
    title: 'Photo Print Sizes in Pixels: 4x6, 5x7, 8x10 to 24x36',
    description:
      'How many pixels you need for 4x6, 5x7, 8x10, 11x14, 16x20 and poster prints, how large a phone photo can go, and how much of the picture each size cuts off.',
    h1: 'Photo print sizes in pixels: 4×6, 5×7, 8×10 and larger',
    intro:
      'For a sharp print, multiply each side in inches by 300. A 4×6 needs 1200 × 1800 px, a 5×7 needs 1500 × 2100 px and an 8×10 needs 2400 × 3000 px. Large prints seen from further away can use fewer pixels per inch: about 180 is a reasonable middle level. Check the shape too, because most print sizes do not match the shape of a phone or camera photo, so part of the picture is cut off.',
    category: 'Printing & crafts',
    published: '2026-12-28',
    updated: '2026-12-28',
    sources: [
      { title: 'Image Resolution Guidelines - Nations Photo Lab', url: 'https://nationsphotolab.com/pages/guide-image-resolution' },
      { title: 'File Resolution Settings - Full Color', url: 'https://www.fullcolor.com/file-resolution-settings' },
    ],
    tool: 'crop-resize',
    toolLabel: 'Crop a photo to a print size',
    body: [
      { type: 'h2', text: 'Print size to pixels chart' },
      {
        type: 'p',
        text: 'The 300 column is the usual target for prints you hold in your hand. The 180 column is a middle level for prints that hang on a wall. Nations Photo Lab, a US print lab, publishes a chart with three levels (125, 180 and 300 pixels per inch), and the figures here follow the same arithmetic.',
      },
      {
        type: 'table',
        caption: 'Pixels needed for common photo print sizes',
        head: ['Print (inches)', 'In cm', 'Pixels at 300 PPI', 'Pixels at 180 PPI'],
        rows: [
          ['4 × 6', '10.2 × 15.2', '1200 × 1800', '720 × 1080'],
          ['5 × 7', '12.7 × 17.8', '1500 × 2100', '900 × 1260'],
          ['8 × 10', '20.3 × 25.4', '2400 × 3000', '1440 × 1800'],
          ['11 × 14', '27.9 × 35.6', '3300 × 4200', '1980 × 2520'],
          ['16 × 20', '40.6 × 50.8', '4800 × 6000', '2880 × 3600'],
          ['20 × 30', '50.8 × 76.2', '6000 × 9000', '3600 × 5400'],
          ['24 × 36', '61.0 × 91.4', '7200 × 10800', '4320 × 6480'],
        ],
      },
      {
        type: 'p',
        text: 'For a landscape print, swap the two numbers. For a size that is not listed, multiply each side in inches by 300. If you have centimetres, divide by 2.54 first.',
      },
      { type: 'h2', text: 'Do you really need 300 pixels per inch?' },
      {
        type: 'p',
        text: 'Not always. Print labs set their own minimums, and they are lower than 300. Full Color, another US lab, lists 800 × 1200 px as its minimum for a 4×6 and 1600 × 2000 px for an 8×10, which works out at 200 pixels per inch. For a 16×20 it accepts 2000 × 2500 px, or 125 per inch. The figure drops because people stand further back from a big print.',
      },
      {
        type: 'p',
        text: 'Treat 300 as the point where adding more pixels stops being worth it, not as a pass mark. Below about 125, softness and jagged edges become easy to see, first in text, eyelashes and hair.',
      },
      { type: 'h2', text: 'How large can you print a phone photo?' },
      {
        type: 'p',
        text: 'A 12-megapixel phone photo is 4032 × 3024 px. This table shows how many pixels per inch are left after it is cropped to the shape of each print.',
      },
      {
        type: 'table',
        caption: 'A 4032 × 3024 px phone photo at different print sizes',
        head: ['Print', 'Pixels per inch', 'What to expect'],
        rows: [
          ['8 × 10', '378', 'More than enough'],
          ['11 × 14', '275', 'Sharp, even up close'],
          ['16 × 20', '189', 'Good on a wall'],
          ['20 × 30', '134', 'Fine from across a room, soft up close'],
          ['24 × 36', '112', 'Below the lowest level in the chart above'],
        ],
      },
      {
        type: 'p',
        text: 'These numbers assume the original file. A picture saved from a chat app or a social network is usually much smaller, so ask for the original before you order. Digital zoom and heavy cropping also throw pixels away.',
      },
      { type: 'h2', text: 'Why prints cut off part of the photo' },
      {
        type: 'p',
        text: 'Most phones take 4:3 photos and most cameras take 3:2. A 4×6 print has the 3:2 shape, but 5×7, 8×10 and 11×14 match neither. The lab either trims the photo to fill the paper or leaves white strips at the sides.',
      },
      {
        type: 'figure',
        src: '/guides/print-size-crop.svg',
        alt: 'Diagram of a 3:2 camera photo with the areas trimmed for a 5 by 7 and an 8 by 10 print marked at both ends',
        caption: 'An 8×10 print loses a sixth of a 3:2 camera photo. Leave space around people so nobody is trimmed.',
        width: 1200,
        height: 675,
      },
      {
        type: 'table',
        caption: 'How much of the photo is trimmed to fill the paper',
        head: ['Print', 'From a phone photo (4:3)', 'From a camera photo (3:2)'],
        rows: [
          ['4 × 6', '11%', 'Nothing'],
          ['5 × 7', '5%', '7%'],
          ['8 × 10', '6%', '17%'],
          ['11 × 14', '5%', '15%'],
          ['20 × 30 and 24 × 36', '11%', 'Nothing'],
        ],
      },
      { type: 'h2', text: 'How to prepare a photo for printing' },
      {
        type: 'ol',
        items: [
          'Find the original file and check its size in pixels.',
          'Open it in Lumacut’s Crop & Resize tool. The photo stays on your device.',
          'Under Output size, type the pixels from the chart, for example 2400 and 3000 for a portrait 8×10. The crop box locks to that shape.',
          'Move the box so that faces and hands are not close to the edge. Labs often trim a little more when they cut the paper.',
          'Download the picture and upload it to the print lab. If the lab shows a low-resolution warning, choose a smaller print.',
        ],
      },
      {
        type: 'tip',
        text: 'If your photo has more pixels than the chart asks for, you do not need to shrink it. Crop it to the right shape and let the lab reduce it.',
      },
      { type: 'h2', text: 'What if the photo is too small?' },
      {
        type: 'p',
        text: 'Choose a smaller print first. Enlarging a file makes the numbers fit, but it does not bring back detail that the camera never recorded. Our own upscaler resamples and sharpens, which can make edges look smoother on a slightly small photo, but it will not turn a 600 px picture into a sharp poster. Another option is to print it small with a wide white border: a 5×7 image on 8×10 paper often looks better than a stretched 8×10.',
      },
    ],
    faqs: [
      {
        q: 'What size is an 8×10 photo in pixels?',
        a: '2400 × 3000 px at 300 pixels per inch. Some labs accept less: Full Color, for example, lists 1600 × 2000 px as its minimum.',
      },
      {
        q: 'What size is a 4×6 photo in pixels?',
        a: '1200 × 1800 px at 300 pixels per inch, or 1800 × 1200 px for a landscape print.',
      },
      {
        q: 'Can I print an 8×10 from my phone?',
        a: 'Yes. A 12-megapixel photo leaves about 378 pixels per inch at 8×10, which is more than you need. Use the original file, not a copy from a chat app.',
      },
      {
        q: 'Does changing the DPI number make a photo sharper?',
        a: 'No. The DPI value in a file is only a label. What matters is how many pixels the photo has and how large you print it.',
      },
    ],
  },
  {
    slug: 'remove-location-from-photos',
    author: 'ehtisham',
    title: 'How to Remove Location from Photos (iPhone, Android, PC)',
    description:
      'Photos can carry the exact place they were taken. How to check for GPS data and remove it on iPhone, Android, Windows and Mac before you share a picture.',
    h1: 'How to remove the location from a photo before you share it',
    intro:
      'If location access is on for your camera, your phone writes the GPS position into every photo. On an iPhone, tap Share, then Options, and turn off Location before you send it. On Windows, open the file’s Properties, then Details, and remove the GPS values. On any device you can also save a new copy with a tool that does not carry the hidden data over. To stop it for new photos, turn off location for the camera.',
    category: 'Privacy',
    published: '2026-12-28',
    updated: '2026-12-28',
    sources: [
      { title: 'Manage location metadata in Photos - Apple Support', url: 'https://support.apple.com/guide/personal-safety/manage-location-metadata-in-photos-ips0d7a5df82/web' },
      { title: 'Manage your photos’ locations - Google Photos Help', url: 'https://support.google.com/photos/answer/6153599' },
      { title: 'How to remove personal information from pictures on Windows 10 - Windows Central', url: 'https://www.windowscentral.com/how-remove-personal-information-picture-files-windows-10' },
    ],
    tool: 'compressor',
    toolLabel: 'Save a copy without location',
    body: [
      { type: 'h2', text: 'What a photo can reveal' },
      {
        type: 'p',
        text: 'Next to the picture itself, a photo file holds a block of details called EXIF or metadata. It usually lists the date and time, the phone or camera model and the exposure settings. If location is on, it also holds the latitude and longitude, often accurate enough to point to a single house.',
      },
      {
        type: 'p',
        text: 'That is useful in your own photo library, where it lets you search by place. It matters when the file goes to someone you do not know: a photo of something you are selling from home, a picture of your children, or an image posted on a forum.',
      },
      {
        type: 'figure',
        src: '/guides/photo-location-data.svg',
        alt: 'Diagram of a photo file that contains the picture plus date, camera and GPS details, next to a new copy that contains only the picture',
        caption: 'The location sits beside the picture in the same file. A newly saved copy can leave it behind.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'How to check whether a photo has a location' },
      {
        type: 'ul',
        items: [
          'iPhone or iPad: open the photo and swipe up. If a location was saved, you see it on a map.',
          'Google Photos: open the photo and look at its details. Google also estimates places from landmarks, so a place name does not always mean that the file holds GPS data.',
          'Windows: right-click the file, choose Properties, open the Details tab and look for a GPS section.',
          'Mac: open the photo in the Photos app and click the info button.',
        ],
      },
      { type: 'h2', text: 'iPhone: share without the location' },
      {
        type: 'ol',
        items: [
          'In Photos, select one or more pictures and tap the Share button.',
          'Tap Options at the top of the share sheet.',
          'Turn off Location. The sheet then says that the location is not included.',
          'Send the photos as usual.',
        ],
      },
      {
        type: 'p',
        text: 'This leaves the location in your own library. To remove it there as well, open the photo’s information, tap Adjust Info, then Adjust Location, and choose No Location. Menu names change a little between iOS versions.',
      },
      { type: 'h2', text: 'Android and Google Photos' },
      {
        type: 'p',
        text: 'Google Photos has a limit that surprises many people. You can remove a place that Google estimated or that you typed in yourself, but not one that your camera saved. Google also says that if you download a photo or email it to someone, the original location from your device is still in the file.',
      },
      {
        type: 'p',
        text: 'So on Android it is safer to make a clean copy before you send the file. Some phone makers, including Samsung, add their own option to remove location in the gallery app. Look in the photo’s details or the share screen.',
      },
      { type: 'h2', text: 'Windows and Mac' },
      {
        type: 'ol',
        items: [
          'On Windows, right-click the photo, choose Properties and open the Details tab.',
          'Click Remove Properties and Personal Information.',
          'Choose Remove the following properties from this file, tick the GPS entries and click OK.',
          'Open Details again to confirm that they are gone. Some people report that Windows cannot clear GPS values on certain files.',
        ],
      },
      {
        type: 'p',
        text: 'On a Mac, select the pictures in the Photos app and choose Image, then Location, then Hide Location.',
      },
      { type: 'h2', text: 'Make a clean copy in your browser' },
      {
        type: 'p',
        text: 'Lumacut’s compressor, converter and crop tools draw your picture again and save it as a new file, so the hidden details are not carried over. We tested this on 28 December 2026 with a JPG that had GPS coordinates in it. We saved it as JPG, PNG and WEBP with the compressor, the converter and the crop tool, and none of the new files contained the EXIF block.',
      },
      {
        type: 'ol',
        items: [
          'Open the compressor and add your photo. It is not uploaded to a server.',
          'Set the quality to about 90% to keep it looking close to the original.',
          'Download the new file and share that one.',
        ],
      },
      {
        type: 'tip',
        text: 'Keep your original. The new copy also loses the date taken and the camera details, which you may want in your own library. Saving again as JPG also costs a little quality.',
      },
      {
        type: 'p',
        text: 'One limit: iPhone HEIC files open only in browsers that support that format, such as Safari. If yours does not open, use the iPhone share option above.',
      },
      { type: 'h2', text: 'Do apps remove the location for you?' },
      {
        type: 'p',
        text: 'Some do and some do not, and it can depend on how you send the picture. An app that shrinks photos often drops the hidden data along the way. Sending the same photo as an email attachment, a document or a shared cloud file normally passes on the original, with everything in it. Do not depend on the app when the place matters.',
      },
      { type: 'h2', text: 'Stop saving the location in new photos' },
      {
        type: 'ul',
        items: [
          'iPhone: Settings, Privacy & Security, Location Services, Camera, then Never.',
          'Android: open the camera app’s settings and turn off the location option. The name differs by phone, for example Location tags or Save location.',
        ],
      },
      {
        type: 'p',
        text: 'This does not change photos you have already taken. Also look at the picture itself: a street sign, a school badge or a view from a window can give away a place with no GPS data at all.',
      },
    ],
    faqs: [
      {
        q: 'Do all photos contain a location?',
        a: 'No. A photo has GPS data only if the camera could read your position when you took it. Screenshots normally have none, and many standalone cameras have no GPS.',
      },
      {
        q: 'Can I remove the location from many photos at once?',
        a: 'Yes. On an iPhone, select several photos before you tap Share and Options. In a browser, a batch tool can save new copies of all of them.',
      },
      {
        q: 'Does a screenshot of a photo remove the location?',
        a: 'Yes, because it is a new picture without the original’s GPS data. It is usually smaller and less sharp than the photo, though.',
      },
      {
        q: 'Does removing the location change how the photo looks?',
        a: 'Removing only the metadata changes nothing you can see. Saving a new JPG copy compresses it again, which is hard to notice at high quality.',
      },
    ],
  },
  {
    slug: 'uk-passport-photo-size-and-rules',
    author: 'ehtisham',
    title: 'UK Passport Photo Size: mm, Pixels & Rules (2026)',
    description:
      'UK passport photo size for online and paper applications: 600 × 750 px minimum or 45 × 35 mm printed, head height, background, baby photos and editing rules.',
    h1: 'UK passport photo size and rules: online and printed photos',
    intro:
      'For an online UK passport application, the photo must be at least 600 px wide and 750 px tall, and between 50 KB and 10 MB. For a paper form you need two identical prints, 45 mm high by 35 mm wide, with the head 29 to 34 mm high. Both must have been taken in the last month and must not be altered with software. If you use your own device, do not crop the photo: the passport service does that for you.',
    category: 'ID photos',
    published: '2026-12-28',
    updated: '2026-12-28',
    sources: [
      { title: 'Get a passport photo: digital photos - GOV.UK', url: 'https://www.gov.uk/photos-for-passports' },
      { title: 'Get a passport photo: printed photos - GOV.UK', url: 'https://www.gov.uk/photos-for-passports/printed-photos' },
    ],
    tool: 'crop-resize',
    toolLabel: 'Crop a photo for other forms',
    body: [
      { type: 'h2', text: 'UK passport photo size at a glance' },
      {
        type: 'table',
        caption: 'UK passport photo requirements, checked on GOV.UK on 28 December 2026',
        head: ['', 'Online application', 'Paper form'],
        rows: [
          ['Size', 'At least 600 × 750 px', '45 mm high × 35 mm wide'],
          ['File or copies', '50 KB to 10 MB', '2 identical prints'],
          ['What to include', 'Head, shoulders and upper body (own device)', 'Full head and upper shoulders'],
          ['Head height', 'No measurement given', '29 to 34 mm, crown to chin'],
          ['Background', 'Plain and light-coloured', 'Plain cream or light grey'],
          ['Age of photo', 'Taken in the last month', 'Taken in the last month'],
          ['Editing', 'Not allowed', 'Not allowed'],
        ],
      },
      {
        type: 'figure',
        src: '/guides/uk-passport-photo.svg',
        alt: 'Diagram of a printed UK passport photo, 45 mm high and 35 mm wide, with the head marked as 29 to 34 mm from crown to chin',
        caption: 'The printed photo. For an online application, send the whole picture and leave the cropping to the passport service.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'Do not edit or crop the photo yourself' },
      {
        type: 'p',
        text: 'GOV.UK says the photo must be “unaltered by computer software”. That rules out filters, skin smoothing, red-eye repair and replacing the background. It includes our own background remover: do not use it for a UK passport photo. If the wall behind you is wrong, take the picture again in front of a better one.',
      },
      {
        type: 'p',
        text: 'Printed photos have a similar rule. They must not be a cut-down version of a larger picture, so trimming a holiday photo to 45 × 35 mm does not count. Use a photo booth or a shop that prints passport photos.',
      },
      { type: 'h2', text: 'Two ways to get a digital photo' },
      {
        type: 'ul',
        items: [
          'A booth or shop that gives you a photo code. You type the code into the application and the photo is added for you. GOV.UK says these photos are more likely to be approved.',
          'Your own phone, tablet or camera, during the application. You need someone else to take the picture.',
        ],
      },
      { type: 'h2', text: 'How to take the photo at home' },
      {
        type: 'ol',
        items: [
          'Stand in front of a plain, light wall. Leave some space behind you so that you do not cast a shadow on it.',
          'Face a window for even light. Turn off the flash, which causes red eyes and hard shadows.',
          'Ask the other person to hold the phone level with your eyes and to include your head, shoulders and upper body.',
          'Look straight at the camera with a plain expression, mouth closed and eyes open.',
          'Keep hair away from your eyes and take your glasses off if you can.',
          'Turn off portrait mode, beauty filters and any other effect.',
          'Take several, pick the sharpest and upload the original file.',
        ],
      },
      {
        type: 'p',
        text: 'Modern phone photos are far larger than 600 × 750 px, so size is rarely the problem. Trouble starts when the picture has been through a chat app, which can shrink it and save it at lower quality. Move the original by cable, email or cloud storage instead.',
      },
      { type: 'h2', text: 'Glasses, head coverings and children' },
      {
        type: 'ul',
        items: [
          'Glasses: leave them off unless you have to wear them. Sunglasses and tinted lenses are not allowed, and frames, glare or shadows must not cover your eyes.',
          'Head coverings: only for religious or medical reasons, and your face must be uncovered.',
          'Children under 6 do not have to look straight at the camera or keep a plain expression.',
          'Babies under one can have their eyes closed. Lay the baby on a plain, light sheet and take the photo from above. You can support the head, but your hand must not show.',
          'No toys, dummies or other people in the picture.',
        ],
      },
      { type: 'h2', text: 'UK and US passport photos are not the same' },
      {
        type: 'p',
        text: 'A US passport photo is a 2 × 2 inch square (51 × 51 mm) on a white or off-white background, and it can be up to six months old. A UK print is a 45 × 35 mm rectangle on cream or light grey, and it must be less than a month old. One cannot stand in for the other.',
      },
      {
        type: 'cta',
        text: 'Applying for a US passport or visa instead? The head size and background rules are different.',
        href: '/guides/us-passport-photo-requirements',
        label: 'Read the US guide',
      },
      { type: 'h2', text: 'When you can crop a 35 × 45 mm photo yourself' },
      {
        type: 'p',
        text: 'Clubs, courses and employers often ask for a “passport-size” photo without the government rules. For those, you can crop your own picture. At 300 pixels per inch, 35 × 45 mm is 413 × 531 px. For a sharper print use 827 × 1063 px, which is the same size at 600 per inch. Type the two numbers under Output size in the crop tool. If the photo is for an official document, read that authority’s rules first.',
      },
    ],
    faqs: [
      {
        q: 'What size is a UK passport photo in pixels?',
        a: 'For an online application, at least 600 px wide and 750 px tall, with a file between 50 KB and 10 MB.',
      },
      {
        q: 'What size is a UK passport photo in cm and inches?',
        a: 'The printed photo is 4.5 cm high and 3.5 cm wide, or about 1.77 × 1.38 inches.',
      },
      {
        q: 'Can I take my own UK passport photo with an iPhone?',
        a: 'Yes, for an online application. Have someone else take it, include your upper body, and upload it without cropping or editing.',
      },
      {
        q: 'Can I wear glasses in a UK passport photo?',
        a: 'Only if you have to. They cannot be tinted, and nothing may cover your eyes, including glare or the frames.',
      },
      {
        q: 'Can the background be white?',
        a: 'Online, GOV.UK asks for a plain light-coloured background. For printed photos it asks for plain cream or light grey, so avoid pure white there.',
      },
    ],
  },
  {
    slug: 'heic-to-jpg',
    author: 'ehtisham',
    title: 'HEIC to JPG: iPhone, Mac and Windows Methods',
    description:
      'How to turn iPhone HEIC photos into JPG on an iPhone, Mac or Windows PC, how to make the camera save JPG from now on, and which browsers can open HEIC.',
    h1: 'HEIC to JPG: how to convert iPhone photos on any device',
    intro:
      'To make an iPhone save new photos as JPG, open Settings > Camera > Formats and choose Most Compatible. To convert a HEIC photo you already have, open it in Preview on a Mac and choose File > Export > JPEG. On Windows, the simplest route is to import the photos from the iPhone by USB, because they may be converted to JPG on the way. Most browsers other than Safari cannot open HEIC at all, which is why so many upload forms refuse it.',
    category: 'Formats',
    published: '2026-12-29',
    updated: '2026-12-29',
    sources: [
      { title: 'Using HEIF or HEVC media on Apple devices - Apple Support', url: 'https://support.apple.com/en-us/116944' },
      { title: 'Convert image file types in Preview on Mac - Apple Support', url: 'https://support.apple.com/guide/preview/convert-image-file-types-prvw1012/mac' },
      { title: 'Transfer photos and videos from your iPhone or iPad - Apple Support', url: 'https://support.apple.com/en-us/120267' },
      { title: 'HEIF/HEIC image format: browser support - Can I use', url: 'https://caniuse.com/heif' },
    ],
    tool: 'converter',
    toolLabel: 'Open the Image Converter',
    body: [
      { type: 'h2', text: 'Which method should you use?' },
      {
        type: 'table',
        caption: 'Ways to get a JPG instead of a HEIC file, checked against Apple’s help pages on 29 December 2026',
        head: ['Your situation', 'What to do'],
        rows: [
          ['You want every new photo to be a JPG', 'iPhone: Settings > Camera > Formats > Most Compatible'],
          ['The photo is on a Mac', 'Preview: File > Export, then choose JPEG'],
          ['Many photos on a Mac', 'Open them in one Preview window, select them all, then export'],
          ['The photos are on the iPhone and you use Windows', 'Import by USB with the Keep Originals option off'],
          ['You are sending one photo to somebody', 'Share it by email, Messages or AirDrop. It may be converted if the other device cannot read HEIC'],
          ['You are in Safari', 'Open the photo in our converter and choose JPG'],
        ],
      },
      { type: 'h2', text: 'What a HEIC file is' },
      {
        type: 'p',
        text: 'HEIC is the file type an iPhone uses for photos in its High Efficiency setting. Apple added support in iOS 11, and it applies to the iPhone 7 and later. It exists to save space: the same picture takes up less room than it would as a JPG. The drawback is that far fewer programs, websites and forms can read it.',
      },
      {
        type: 'figure',
        src: '/guides/heic-to-jpg.svg',
        alt: 'Diagram: a HEIC photo opens in Safari but not in Chrome, Edge or Firefox, while a JPG opens in all of them',
        caption: 'Where each file opens. Browser support as listed by Can I use in November 2026.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'Make the iPhone save JPG from now on' },
      {
        type: 'ol',
        items: [
          'Open Settings and tap Camera.',
          'Tap Formats.',
          'Choose Most Compatible. New photos are saved as JPG, and new videos as H.264.',
          'To go back to smaller files, choose High Efficiency.',
        ],
      },
      {
        type: 'p',
        text: 'This changes new photos only. Anything already in your library stays HEIC. The cost is storage, because JPG files are larger, so if you rarely share outside Apple devices you may prefer to leave it on High Efficiency and convert the odd photo when you need to.',
      },
      { type: 'h2', text: 'Convert HEIC to JPG on a Mac' },
      {
        type: 'ol',
        items: [
          'Open the photo in Preview. For several photos, open them together so that they share one window and select them in the sidebar.',
          'Choose File > Export.',
          'Open the Format menu and choose JPEG.',
          'Set the quality. Keep it high if you plan to edit the photo again.',
          'Pick a folder and click Save. The original HEIC file is not changed.',
        ],
      },
      { type: 'h2', text: 'Get JPGs onto a Windows PC' },
      {
        type: 'p',
        text: 'Apple says HEIC photos might be converted to JPG when you import them from a connected iPhone to a PC. One setting stops that. On the iPhone, open Settings > Apps > Photos and scroll to the bottom. If Keep Originals is selected, the PC receives HEIC files.',
      },
      {
        type: 'ol',
        items: [
          'Install the Apple Devices app from the Microsoft Store.',
          'Connect the iPhone with a USB cable, unlock it and tap Trust or Allow if it asks.',
          'Import the photos with the Windows Photos app.',
          'Look at the file names. If they end in .jpg, you are done.',
        ],
      },
      {
        type: 'p',
        text: 'If you use iCloud Photos, download the full-size originals to the phone first. Apple says this is needed before you import to a PC. If you only want to look at HEIC files on Windows, search the Microsoft Store for the HEIF Image Extension. It is for viewing and does not turn the files into JPGs.',
      },
      { type: 'h2', text: 'Why a website will not accept your HEIC photo' },
      {
        type: 'p',
        text: 'Browsers do most of the work when a site previews or resizes your picture, and most of them cannot read HEIC. Can I use lists support in Safari 17 and later, on Mac and iPhone, and none in Chrome, Edge, Firefox or Samsung Internet. Renaming photo.heic to photo.jpg does not help, because the contents stay the same.',
      },
      {
        type: 'p',
        text: 'Our own tools have the same limit. They run inside your browser, so a HEIC photo normally opens in Safari and not in Chrome. We would rather tell you that here than after you have chosen the file.',
      },
      {
        type: 'cta',
        text: 'Using Safari, or already have a PNG or WEBP? Convert it to JPG without uploading it anywhere.',
        href: '/tool/converter',
        label: 'Open the converter',
      },
      { type: 'h2', text: 'What you lose when you convert' },
      {
        type: 'ul',
        items: [
          'A little detail. JPG discards information each time it is saved, so convert once, from the original, at high quality.',
          'Extras such as Live Photo movement. A JPG is a single still picture.',
          'Possibly the date and location. Some converters drop this hidden data. Ours does, because it saves a fresh picture.',
        ],
      },
      {
        type: 'tip',
        text: 'Keep the HEIC original until you have checked the JPG. You can always make another JPG from it, but you cannot get lost detail back.',
      },
    ],
    faqs: [
      {
        q: 'How do I change HEIC to JPG on an iPhone?',
        a: 'For new photos, go to Settings > Camera > Formats and choose Most Compatible. Existing photos stay HEIC, but they may be converted when you email or message them to a device that cannot read HEIC.',
      },
      {
        q: 'Is HEIC better than JPG?',
        a: 'HEIC files are smaller, which saves storage. JPG opens almost everywhere. Keep HEIC for your own library and use JPG for forms, websites and people who do not use Apple devices.',
      },
      {
        q: 'Can Chrome open HEIC files?',
        a: 'No. Can I use lists no HEIC support in any version of Chrome, Edge or Firefox. Safari 17 and later can show them.',
      },
      {
        q: 'Can I just rename .heic to .jpg?',
        a: 'No. Renaming changes the label, not the contents, and most programs will still fail to open the file. Export or convert it instead.',
      },
      {
        q: 'Does converting HEIC to JPG reduce quality?',
        a: 'Slightly. At a high quality setting you are unlikely to see it. Convert from the original once instead of re-saving the same JPG many times.',
      },
    ],
  },
  {
    slug: 'transparent-background-turns-black',
    author: 'ehtisham',
    title: 'Why Your Transparent Background Turns Black or White',
    description:
      'Saved a cutout and got a black or white box? See why JPG cannot hold transparency, what we measured in PNG, WEBP and JPG, and how to fix the file.',
    h1: 'Why a transparent background turns black or white, and how to fix it',
    intro:
      'A transparent background turns black or white because the picture was saved in a format that cannot store transparency, nearly always JPG. The see-through pixels need some colour, and the program either leaves them black or fills them with white. Go back to the original PNG or WEBP and save it again as PNG or WEBP. If only the JPG is left, the transparency is gone and the background has to be removed again.',
    category: 'Formats',
    published: '2026-12-29',
    updated: '2026-12-29',
    sources: [
      { title: 'Image file type and format guide - MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types' },
      { title: 'HTMLCanvasElement: toBlob() method - MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob' },
    ],
    tool: 'background-remover',
    toolLabel: 'Open the Background Remover',
    body: [
      { type: 'h2', text: 'What happens in each format' },
      {
        type: 'p',
        text: 'We took one cutout, a portrait of 1023 × 767 px with the background removed, and saved it three ways in our own converter on 29 December 2026. Then we read the colour of the top left pixel, which should be fully see-through.',
      },
      {
        type: 'table',
        caption: 'The same cutout saved in three formats, measured by us',
        head: ['Saved as', 'Corner pixel', 'File size'],
        rows: [
          ['PNG', 'Still transparent', '592 KB'],
          ['WEBP', 'Still transparent', '74 KB'],
          ['JPG', 'Solid white', '99 KB'],
          ['JPG, with no fill colour', 'Solid black', 'Not measured'],
        ],
      },
      {
        type: 'p',
        text: 'The last row is what you get from software that does not think about transparency. We turned the same cutout into a JPG in Chrome without painting anything behind it first, and the empty corner came out as pure black (0, 0, 0). Our tools paint white first, so you get white instead. Neither can be undone in the JPG.',
      },
      {
        type: 'figure',
        src: '/guides/transparent-background.svg',
        alt: 'Diagram: one cutout saved as PNG or WEBP keeps its transparent background, saved as JPG it gets a white or a black background',
        caption: 'One cutout, three results. The grey checks stand for “nothing here” and are not part of the picture.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'Why it happens' },
      {
        type: 'p',
        text: 'A PNG or WEBP can store four values for each pixel: red, green, blue and a fourth called alpha, which says how solid the pixel is. JPG stores colour only. When a cutout becomes a JPG, the fourth value is thrown away. A fully see-through pixel often has red, green and blue all set to zero, and zero in all three is black.',
      },
      { type: 'h2', text: 'Find your cause and fix it' },
      {
        type: 'table',
        caption: 'Common causes of a black or white box',
        head: ['What you see', 'Likely cause', 'Fix'],
        rows: [
          ['The file name ends in .jpg or .jpeg', 'Saved as JPG', 'Export the original again as PNG'],
          ['It was fine until you sent it in a chat', 'The app turned it into a JPG', 'Send it as a file or document, or share a link'],
          ['Black only in one viewer', 'The viewer shows empty areas on a dark page', 'Open the file in a browser to check. It may be fine'],
          ['A grey and white checkerboard that will not go away', 'The checks are part of the picture', 'Remove the background, or find the real PNG'],
          ['A thin white edge around the subject', 'Leftover colour from the old background', 'Refine the edge, or use a similar background colour'],
        ],
      },
      { type: 'h2', text: 'How to check that a PNG is really transparent' },
      {
        type: 'ol',
        items: [
          'Look at the file name. If it ends in .jpg, it cannot be transparent.',
          'Drop the picture on a coloured slide or page. If you see a box around the subject, the background is solid.',
          'Do it on both a dark and a light colour. This also shows up pale edges you would miss on white.',
        ],
      },
      { type: 'h2', text: 'Fix a file that has already gone black' },
      {
        type: 'ol',
        items: [
          'Look for the original first. If you still have the PNG, export it again and you are finished.',
          'If only the JPG is left, open it in a background remover.',
          'Check the edges at full size. Dark hair or dark clothes on a black box are hard to separate, so expect to touch those areas up by hand.',
          'Download the result as PNG, and do not pass it through a JPG step again.',
        ],
      },
      {
        type: 'cta',
        text: 'Only the JPG left? Remove the solid background and download a transparent PNG. The photo stays on your device.',
        href: '/tool/background-remover',
        label: 'Remove the background',
      },
      { type: 'h2', text: 'PNG or WEBP for a cutout?' },
      {
        type: 'p',
        text: 'For a website, WEBP is usually the better choice. In our test it was about one eighth of the size of the PNG and kept the transparency. Choose PNG for design programs, print shops and marketplaces, because more of them accept it. If you want a coloured background, add the colour before you save as JPG so that you choose it, not the software.',
      },
    ],
    faqs: [
      {
        q: 'Why does my PNG have a black background?',
        a: 'Either the file was turned into a JPG along the way, or your viewer shows empty areas on a dark background. Open it in a web browser or on a coloured slide to find out which.',
      },
      {
        q: 'Can a JPG have a transparent background?',
        a: 'No. JPG stores colour only and has nowhere to record transparency. Use PNG or WEBP.',
      },
      {
        q: 'How do I turn a black background back to transparent?',
        a: 'Export the original PNG again if you have it. If not, run the picture through a background remover and save the result as PNG. The old transparency cannot be recovered from a JPG.',
      },
      {
        q: 'Why do I see a checkerboard when I download a transparent image?',
        a: 'Editors use a checkerboard to show empty areas. If it is still there after you place the picture on a page, the checks were saved as part of the image and it is not really transparent.',
      },
      {
        q: 'Does WEBP support transparency?',
        a: 'Yes. In our test, a cutout saved as WEBP kept its transparent corner and was 74 KB, compared with 592 KB as a PNG.',
      },
    ],
  },
  {
    slug: 'ebay-photo-size-and-rules',
    author: 'ehtisham',
    title: 'eBay Photo Size and Picture Rules for Sellers (2026)',
    description:
      'eBay photo size: 500 px minimum, 1600 × 1600 px recommended, 12 MB per file, 24 photos. Plus the picture rules on borders, text, watermarks and stock photos.',
    h1: 'eBay photo size and picture rules: what sellers need to know',
    intro:
      'eBay photos must be at least 500 px on the longest side, and eBay recommends 1600 × 1600 px. Each file can be up to 12 MB, and you can add up to 24 photos to a listing. You may not add borders, text, artwork or watermarks, and you may not use a stock photo for a used item. A white or plain background is recommended, not required.',
    category: 'Selling online',
    published: '2026-12-29',
    updated: '2026-12-29',
    sources: [
      { title: 'Adding pictures to your listings - eBay Help', url: 'https://www.ebay.com/help/listings/creating-managing-listings/adding-pictures-listings?id=4148' },
      { title: 'Picture policy - eBay Help', url: 'https://www.ebay.com/help/policies/listing-policies/picture-policy?id=4370' },
      { title: 'Photo tips - eBay Seller Center', url: 'https://www.ebay.com/sellercenter/listings/photo-tips' },
      { title: 'Managing images - eBay Developers Program', url: 'https://developer.ebay.com/api-docs/sell/static/inventory/managing-image-media.html' },
    ],
    tool: 'crop-resize',
    toolLabel: 'Crop to 1600 × 1600',
    body: [
      { type: 'h2', text: 'eBay photo requirements at a glance' },
      {
        type: 'table',
        caption: 'eBay picture requirements, checked on eBay’s help pages on 29 December 2026',
        head: ['', 'eBay’s figure'],
        rows: [
          ['Minimum size', '500 px on the longest side'],
          ['Recommended size', '1600 × 1600 px'],
          ['Shape that looks best', 'Square (1:1) or 16:9'],
          ['Largest file', '12 MB per photo'],
          ['Largest dimensions', 'Width plus height no more than 15,000 px'],
          ['Number of photos', 'At least 1, up to 24'],
          ['File types', 'JPG, PNG, GIF, TIFF, BMP, WEBP, HEIC, AVIF'],
        ],
      },
      {
        type: 'p',
        text: 'Two cases differ. In a listing with several variations, such as sizes or colours, the limit is 12 photos for each variation. For vehicles, the number depends on the package you pay for.',
      },
      {
        type: 'figure',
        src: '/guides/ebay-photo-size.svg',
        alt: 'Diagram comparing a 500 px eBay photo with a 1600 px square photo, beside a list of what eBay does not allow in pictures',
        caption: 'The minimum and the recommended size drawn to the same scale. A 1600 px square holds about ten times as many pixels as a 500 px one.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'What you cannot put in an eBay photo' },
      {
        type: 'ul',
        items: [
          'Borders around the picture.',
          'Added text, artwork or marketing, such as “Free shipping” or “Sale”.',
          'Watermarks of any kind, including your shop name.',
          'Stock or catalogue photos if the item is used, damaged or faulty.',
          'A placeholder picture that only carries a message.',
          'A photo that does not show the item accurately.',
        ],
      },
      {
        type: 'p',
        text: 'eBay says it may remove a listing, send a warning, or restrict or suspend an account that breaks its picture policy. The watermark rule surprises people who sell on several sites. If your pictures carry a logo for another shop, keep a clean set for eBay. Our watermark tool is not for eBay photos.',
      },
      { type: 'h2', text: 'Prepare a photo for eBay in five steps' },
      {
        type: 'ol',
        items: [
          'Take the picture in daylight without a flash, with the whole item in the frame and some space around it.',
          'Crop to a square with the item in the middle.',
          'Set the output size to 1600 × 1600 px. If your crop is smaller than that, leave it at its own size, because enlarging adds no detail.',
          'Save it as JPG. A photo this size is normally far below the 12 MB limit.',
          'Add it first in the listing, because the first photo is the one shoppers see in search results.',
        ],
      },
      {
        type: 'cta',
        text: 'Choose 1:1 and type 1600 in both output boxes. It runs in your browser, so the photo is not uploaded to us.',
        href: '/tool/crop-resize',
        label: 'Open the crop tool',
      },
      { type: 'h2', text: 'Do you need a white background?' },
      {
        type: 'p',
        text: 'No. eBay’s advice is an uncluttered space and a neutral backdrop. It says white is generally best, and that a darker background can suit shiny things such as jewellery. Replacing the background is allowed, and eBay’s own app has a tool for it. What matters is that the item itself still looks the way it does in real life.',
      },
      {
        type: 'p',
        text: 'Be careful with used items. A background remover can also wipe out a frayed edge, a missing corner or a pale label. Compare the result with the original before you list it, and include at least one untouched photo.',
      },
      {
        type: 'cta',
        text: 'Want a clean white backdrop for the main photo?',
        href: '/product-photo-white-background',
        label: 'Make the background white',
      },
      { type: 'h2', text: 'Which photos to include' },
      {
        type: 'ol',
        items: [
          'The whole item from the front, centred. Show only the version you are selling.',
          'The back and the sides.',
          'Labels, model numbers and size tags, close enough to read.',
          'Every mark, scratch or worn area. eBay asks for close-ups of damage, and they help you if a buyer complains later.',
          'Everything that is in the box, laid out together.',
          'Something that shows the scale, such as a ruler beside the item.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the best size for eBay photos?',
        a: '1600 × 1600 px, which is the size eBay recommends. The minimum is 500 px on the longest side.',
      },
      {
        q: 'How many photos can I add to an eBay listing?',
        a: 'Up to 24 in most categories, at no cost. Listings with variations allow 12 photos per variation, and vehicle listings depend on the package.',
      },
      {
        q: 'Are watermarks allowed on eBay?',
        a: 'No. The picture policy bans watermarks of any type, including ones that show who owns the photo.',
      },
      {
        q: 'Can I use stock photos on eBay?',
        a: 'Not for used, damaged or faulty items. You need to show the actual item.',
      },
      {
        q: 'Why will eBay not accept my picture?',
        a: 'Check that it is at least 500 px on the longest side, no larger than 12 MB, and in a supported format such as JPG or PNG.',
      },
    ],
  },
  {
    slug: 'canada-passport-photo-size',
    author: 'ehtisham',
    title: 'Canada Passport Photo Size: mm, Inches, Pixels (2026)',
    description:
      'Canadian passport photo size: 50 × 70 mm, face 31 to 36 mm. Digital renewal specs in pixels, who must take the photo, what goes on the back, and editing rules.',
    h1: 'Canada passport photo size and requirements',
    intro:
      'A Canadian passport photo is 50 mm wide and 70 mm high (2 × 2¾ inches), and the face must measure 31 to 36 mm from chin to crown. You need two identical prints, taken in the last six months by a commercial photographer. For an online renewal you also need a digital copy: a JPG from 1,200 × 1,800 to 3,000 × 4,500 px, between 200 KB and 5 MB. You cannot take or edit the photo yourself.',
    category: 'ID photos',
    published: '2026-12-29',
    updated: '2026-12-29',
    sources: [
      { title: 'Passport photos - Government of Canada', url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/canadian-passports/photos.html' },
    ],
    tool: 'crop-resize',
    toolLabel: 'Crop a photo for other forms',
    body: [
      { type: 'h2', text: 'Canadian passport photo size at a glance' },
      {
        type: 'table',
        caption: 'Canadian passport photo requirements, checked on Canada.ca on 29 December 2026',
        head: ['', 'Printed photo', 'Digital photo for online renewal'],
        rows: [
          ['Size', '50 × 70 mm (2 × 2¾ in)', '1,200 × 1,800 px to 3,000 × 4,500 px'],
          ['Face, chin to crown', '31 to 36 mm', '45% to 50% of the photo’s height'],
          ['File', 'Two identical prints', 'JPG, 200 KB to 5 MB'],
          ['Taken by', 'Commercial photographer', 'Commercial photographer, in person'],
          ['Age of photo', '6 months at most', '6 months at most'],
          ['Background', 'Plain white or light-coloured', 'Same as printed'],
          ['Colour', 'Colour or black and white', 'Colour or black and white'],
          ['Editing', 'Not allowed', 'Not allowed'],
        ],
      },
      {
        type: 'figure',
        src: '/guides/canada-passport-photo.svg',
        alt: 'Diagram of a Canadian passport photo, 50 mm wide and 70 mm high, with the face marked as 31 to 36 mm from chin to crown',
        caption: 'The printed photo. Measure the face from the chin to the crown, not the whole head and shoulders.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'You cannot take this photo at home' },
      {
        type: 'p',
        text: 'This is the main difference from a US or UK application. The Government of Canada tells you to go to a commercial photographer or photo studio, and says photos printed at home are not accepted. The prints must be on plain, high-quality photographic paper.',
      },
      {
        type: 'p',
        text: 'Editing is ruled out as well. The official list covers changes to colour, brightness and sharpness, cropping around the head and shoulders, fixing glare or red eyes, removing marks, changing the background, filters and AI tools. An altered photo means the application is rejected. So do not use our background remover, or any other tool on this site, for a Canadian passport photo.',
      },
      { type: 'h2', text: 'What to check before you leave the studio' },
      {
        type: 'ul',
        items: [
          'Two prints that are exactly the same.',
          'A face height between 31 and 36 mm. Measure it with a ruler from the chin to the crown.',
          'The studio’s name, its full address and the date on the back of one print.',
          'No shadows on the face or behind it, and no glare on glasses.',
          'A digital copy as well, if you plan to renew online. Ask for the original file from the camera, not a scan of the print.',
        ],
      },
      { type: 'h2', text: 'What goes on the back' },
      {
        type: 'p',
        text: 'The photographer writes or stamps the date the photo was taken and the studio’s name and full address on the back of one photo. If your application needs a guarantor, that person writes on the back that it is a true likeness of you, adds your name and signs. The official page gives the exact sentence. Adults who are renewing do not need a guarantor.',
      },
      { type: 'h2', text: 'The digital photo for an online renewal' },
      {
        type: 'p',
        text: 'The digital photo is in addition to a printed copy, not instead of it. It must be upright, with a 3:2 shape, and saved straight from the camera’s original file. The face takes up 45% to 50% of the height. In a photo 1,800 px high that is 810 to 900 px, and in one 4,500 px high it is 2,025 to 2,250 px.',
      },
      {
        type: 'p',
        text: 'When you upload it you also give the photographer’s or studio’s name, their address and the date. The studio can send you the file by email, USB stick or a cloud link.',
      },
      { type: 'h2', text: 'Glasses, head coverings and expression' },
      {
        type: 'ul',
        items: [
          'Expression: neutral, with the mouth closed and the eyes open, looking straight at the camera.',
          'Glasses: allowed if the eyes are clearly visible and there is no glare. Sunglasses and tinted lenses are not allowed, even on prescription.',
          'Head coverings: only if worn every day for religious or medical reasons. The whole face must show, with no shadows on it.',
          'Hair: up or down is fine, as long as the edges of the face can be seen.',
        ],
      },
      { type: 'h2', text: 'Children and newborns' },
      {
        type: 'p',
        text: 'A child’s photo is the same size, with the same 31 to 36 mm face height. No hands may show, neither yours nor the child’s. A newborn can be photographed in a car seat with a white blanket behind the head. The rules allow some leeway for a baby’s expression.',
      },
      { type: 'h2', text: 'Canada, US and UK compared' },
      {
        type: 'table',
        caption: 'Printed passport photos in three countries',
        head: ['', 'Canada', 'United States', 'United Kingdom'],
        rows: [
          ['Size', '50 × 70 mm', '51 × 51 mm (2 × 2 in)', '35 × 45 mm'],
          ['Head height', '31 to 36 mm', '25 to 35 mm', '29 to 34 mm'],
          ['Photo no older than', '6 months', '6 months', '1 month'],
        ],
      },
      {
        type: 'cta',
        text: 'Applying for a US passport? The photo is square, and you are allowed to take it yourself.',
        href: '/guides/us-passport-photo-requirements',
        label: 'Read the US guide',
      },
    ],
    faqs: [
      {
        q: 'What size is a Canadian passport photo in inches?',
        a: '2 inches wide and 2¾ inches high, which is 50 × 70 mm. The face must be 1¼ to 1 7/16 inches from chin to crown.',
      },
      {
        q: 'What size is a Canadian passport photo in pixels?',
        a: 'For an online renewal, at least 1,200 × 1,800 px and no more than 3,000 × 4,500 px. For printed photos the government gives sizes in millimetres and inches only.',
      },
      {
        q: 'Can I take my own Canadian passport photo?',
        a: 'No. Printed and digital photos both have to be taken by a commercial photographer, and home-printed photos are not accepted.',
      },
      {
        q: 'Can I use a US passport photo for a Canadian passport?',
        a: 'No. A US photo is a 2 × 2 inch square. A Canadian one is 2 × 2¾ inches and also needs the photographer’s details on the back.',
      },
      {
        q: 'Can I wear glasses in a Canadian passport photo?',
        a: 'Yes, if your eyes are clearly visible and there is no glare. Tinted lenses are not accepted.',
      },
    ],
  },
  {
    slug: 'favicon-size',
    author: 'ehtisham',
    title: 'Favicon Size Guide: Which Sizes You Need in 2026',
    description:
      'The favicon sizes a website needs: 48 px or more for Google, 180 px for iPhone, 192 and 512 px for Android, and 512 px for WordPress, with the HTML to copy.',
    h1: 'Favicon size: which sizes and formats your website needs',
    intro:
      'Most websites need four square icons: one of at least 48 × 48 px for browser tabs and Google Search, a 180 × 180 px icon for iPhone home screens, and 192 × 192 and 512 × 512 px icons for Android. If you use WordPress, upload one square PNG of 512 × 512 px and you are finished. Design at 512 px or larger and make the small sizes from it.',
    category: 'Resizing',
    published: '2026-12-29',
    updated: '2026-12-29',
    sources: [
      { title: 'Define a favicon to show in search results - Google Search Central', url: 'https://developers.google.com/search/docs/appearance/favicon-in-search' },
      { title: 'Configuring web applications - Apple Developer (archive)', url: 'https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/SafariWebContent/ConfiguringWebApplications/ConfiguringWebApplications.html' },
      { title: 'Add a web app manifest - web.dev', url: 'https://web.dev/articles/add-manifest' },
      { title: 'Adaptive icon support with maskable icons - web.dev', url: 'https://web.dev/articles/maskable-icon' },
      { title: 'Creating a favicon - WordPress.org', url: 'https://wordpress.org/documentation/article/creating-a-favicon/' },
    ],
    tool: 'crop-resize',
    toolLabel: 'Make a square icon',
    body: [
      { type: 'h2', text: 'Favicon sizes at a glance' },
      {
        type: 'table',
        caption: 'Icon sizes and where they are used, checked on 29 December 2026',
        head: ['Size', 'Used for', 'Format'],
        rows: [
          ['48 × 48 px or larger', 'Google Search results, browser tabs', 'PNG or ICO'],
          ['180 × 180 px', 'iPhone home screen (apple-touch-icon)', 'PNG'],
          ['192 × 192 px', 'Android home screen, through the manifest', 'PNG'],
          ['512 × 512 px', 'Android start screen, through the manifest', 'PNG'],
          ['512 × 512 px', 'WordPress Site Icon', 'PNG'],
        ],
      },
      {
        type: 'p',
        text: 'A browser tab shows the icon at about 16 px, or 32 px on a high-resolution screen. You do not have to supply those sizes, because browsers shrink a larger icon. Supply them only if you want to draw a simpler version by hand for tiny sizes.',
      },
      {
        type: 'figure',
        src: '/guides/favicon-sizes.svg',
        alt: 'Diagram showing the same icon at 512, 192, 180 and 48 pixels, and how it looks at 16 pixels in a browser tab',
        caption: 'Our own icon at the sizes a site needs, drawn to scale. At 16 px only a simple shape is still readable.',
        width: 1200,
        height: 675,
      },
      { type: 'h2', text: 'What Google asks for' },
      {
        type: 'ul',
        items: [
          'The icon must be square and at least 8 × 8 px. Google recommends larger than 48 × 48 px.',
          'Accepted formats include PNG, ICO, GIF and JPEG.',
          'One icon for each hostname. A folder such as example.com/shop cannot have its own, but shop.example.com can.',
          'Google must be allowed to fetch both your home page and the icon file, so check that robots.txt does not block either.',
          'Keep the icon at the same address. Do not rename the file each time you update it.',
        ],
      },
      {
        type: 'p',
        text: 'A new icon can take from several days to several weeks to appear in search results. You can ask Google to look at your home page again with the URL Inspection tool in Search Console. Google does not promise to show an icon even if you follow every rule.',
      },
      { type: 'h2', text: 'The HTML to copy' },
      {
        type: 'p',
        text: 'Put these lines between <head> and </head> on every page, and change the file names to yours:',
      },
      {
        type: 'ul',
        items: [
          '<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">',
          '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">',
          '<link rel="manifest" href="/site.webmanifest">',
        ],
      },
      {
        type: 'p',
        text: 'The manifest is a small text file that lists your 192 px and 512 px icons. Leave out the old rel="shortcut icon" form. MDN says it must not be used any more, although Google still accepts it.',
      },
      { type: 'h2', text: 'How to make the icons from your logo' },
      {
        type: 'ol',
        items: [
          'Start with the largest version of your logo. If it is a wide wordmark, use only the symbol or the first letter.',
          'Crop it to a square (1:1) and set the output size to 512 × 512 px. Save it as PNG.',
          'Make the 192, 180 and 96 px versions from the same 512 px file, not from each other.',
          'Look at the smallest one at its real size, on a light and a dark background. If you cannot tell what it is, remove detail or make the lines thicker.',
        ],
      },
      {
        type: 'p',
        text: 'Our crop tool saves PNG, JPG and WEBP, but not ICO. You rarely need ICO now, because browsers and Google both accept PNG.',
      },
      {
        type: 'cta',
        text: 'Choose 1:1, type the size you need and download a PNG.',
        href: '/tool/crop-resize',
        label: 'Open the crop tool',
      },
      { type: 'h2', text: 'Transparent or solid background?' },
      {
        type: 'p',
        text: 'A transparent PNG is fine in a browser tab, but test it on a dark theme, where a black logo disappears. For the iPhone icon, use a solid background and leave no transparent areas. For Android, a “maskable” icon also needs a solid background, because phones cut it into circles and other shapes. Keep the important part inside a centred circle that is 80% of the icon’s width.',
      },
      {
        type: 'cta',
        text: 'Logo stuck on a white box? Remove the background first.',
        href: '/remove-background-from-logo',
        label: 'Remove a logo background',
      },
      { type: 'h2', text: 'How large should the files be?' },
      {
        type: 'table',
        caption: 'File size of our own icon, saved as PNG on 29 December 2026',
        head: ['Icon size', 'File size'],
        rows: [
          ['16 × 16 px', '0.4 KB'],
          ['48 × 48 px', '1 KB'],
          ['96 × 96 px', '2.1 KB'],
          ['180 × 180 px', '4.2 KB'],
          ['192 × 192 px', '4.6 KB'],
          ['512 × 512 px', '16.9 KB'],
        ],
      },
      {
        type: 'p',
        text: 'Flat colours and simple shapes stay this small. If your 48 px icon is more than a few kilobytes, it probably contains a photo or a gradient that nobody can see at that size.',
      },
      { type: 'h2', text: 'Add a favicon in WordPress' },
      {
        type: 'p',
        text: 'In WordPress 6.5 and later, go to Settings > General and choose a Site Icon. In versions 4.3 to 6.4, use Appearance > Customize > Site Identity. WordPress asks for a square image of at least 512 × 512 px and recommends PNG.',
      },
    ],
    faqs: [
      {
        q: 'What is the best size for a favicon?',
        a: 'If you make only one, make a 512 × 512 px square PNG. For a hand-coded site, add 96 px for tabs and Google, 180 px for iPhone, and 192 px and 512 px for Android.',
      },
      {
        q: 'Should a favicon be PNG or ICO?',
        a: 'PNG works in modern browsers and in Google Search. ICO is worth adding only for very old software that looks for /favicon.ico.',
      },
      {
        q: 'Why is my favicon not showing in Google?',
        a: 'It may not have been crawled yet, which can take several weeks. Check that the icon is square, that robots.txt does not block it, and that your home page links to it.',
      },
      {
        q: 'What size is a WordPress favicon?',
        a: 'At least 512 × 512 px and square. PNG is the recommended format.',
      },
      {
        q: 'Can a favicon be transparent?',
        a: 'Yes, for browser tabs. Use a solid background for the iPhone and maskable Android icons.',
      },
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);

/** Plain text of a guide's body, for word counts. */
export const guideText = (g: Guide) =>
  g.body
    .map((b) =>
      b.type === 'table'
        ? [b.caption, ...b.head, ...b.rows.flat()].join(' ')
        : b.type === 'figure'
          ? b.caption
          : 'text' in b
          ? b.text
          : b.items.join(' '),
    )
    .concat((g.faqs ?? []).map((f) => `${f.q} ${f.a}`))
    .join(' ');

export const readMinutes = (g: Guide) =>
  Math.max(1, Math.round((g.intro + ' ' + guideText(g)).split(/\s+/).length / 220));
