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

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'tip'; text: string };

export interface Guide {
  slug: string;
  /** <title>, brand appended automatically. */
  title: string;
  description: string;
  h1: string;
  /** Standfirst: a self-contained summary of the answer. */
  intro: string;
  category: 'Compression' | 'Formats' | 'Background removal' | 'Resizing' | 'Upscaling' | 'Watermarks' | 'Web performance';
  published: string;
  updated: string;
  /** Tool the guide puts into practice (slug under /tool/). */
  tool: string;
  toolLabel: string;
  body: Block[];
}

export const GUIDE_AUTHOR = 'The Lumacut team';

export const GUIDES: Guide[] = [
  {
    slug: 'compress-image-to-specific-file-size',
    title: 'How to Compress an Image to a Specific File Size (KB)',
    description:
      'Why upload forms cap photos at 20, 50 or 100 KB, what actually makes a file small, and a step-by-step method to hit a size limit while keeping the photo sharp.',
    h1: 'How to compress an image to a specific file size without ruining it',
    intro:
      'To get a photo under a limit such as 50 KB, crop away what you do not need, resize it to the pixel dimensions the form actually displays, save it as JPG or WEBP, and only then lower the quality — in that order. Doing it the other way round (dropping quality first) is what produces blocky, smeared images.',
    category: 'Compression',
    published: '2026-12-11',
    updated: '2026-12-11',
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
          'Pixel dimensions. A 4000 × 3000 photo has 12 million pixels; a 600 × 800 passport-style photo has under half a million. Halving the width and height cuts the pixel count — and roughly the file size — to a quarter.',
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
        type: 'tip',
        text: 'Aim slightly under the limit — for example 48 KB for a 50 KB cap. Some sites measure 1 KB as 1000 bytes and others as 1024, and a file that is exactly on the line can be rejected.',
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
          'Compressing a screenshot of the photo instead of the original file — you lose quality twice.',
          'Repeatedly re-saving a JPG. Each save loses a little more detail; always start again from the original.',
          'Converting a photo to PNG to "keep quality". It will be far larger, not better.',
          'Stretching a small image up to the required dimensions. That adds blur, not detail.',
        ],
      },
      { type: 'h2', text: 'Doing it with Lumacut' },
      {
        type: 'p',
        text: 'The Lumacut compressor lets you type a target size in KB. It tries quality levels automatically, keeps the best one that fits, and only reduces dimensions if quality alone cannot get there. The work happens in your browser, so ID photos and signed documents are never uploaded anywhere.',
      },
    ],
  },
  {
    slug: 'jpg-vs-png-vs-webp',
    title: 'JPG vs PNG vs WEBP: Which Image Format Should You Use?',
    description:
      'A practical comparison of JPG, PNG and WEBP — compression, transparency, compatibility and file size — with clear rules for photos, logos, screenshots and websites.',
    h1: 'JPG vs PNG vs WEBP: which image format should you use?',
    intro:
      'Use JPG for photos you need to share anywhere, PNG for logos, screenshots and anything with transparency or sharp text, and WEBP for images on your own website, where it is usually 25–35% smaller than JPG at the same visual quality.',
    category: 'Formats',
    published: '2026-12-11',
    updated: '2026-12-11',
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
        text: 'JPG has been the default photo format since the early 1990s. Its compression throws away detail the eye is bad at noticing — subtle colour changes and very fine texture — which makes photographs dramatically smaller. That same trick is why JPG struggles with sharp edges: text and line art get faint "ringing" halos around them. JPG has no transparency, and quality drops a little every time you edit and re-save a file.',
      },
      {
        type: 'p',
        text: 'Its big advantage is universal support. Every phone, camera, printer, office suite and upload form opens a JPG.',
      },
      { type: 'h2', text: 'PNG' },
      {
        type: 'p',
        text: 'PNG is lossless: what you save is exactly what you get back, no matter how many times you re-save. It supports full transparency, which is why it is the standard output of background removers and the right choice for logos placed on coloured backgrounds. It excels at flat colours and crisp edges — screenshots of interfaces, charts and diagrams are often smaller as PNG than as JPG.',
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
          'Compression — JPG: lossy. PNG: lossless. WEBP: lossy or lossless.',
          'Transparency — JPG: no. PNG: yes. WEBP: yes.',
          'Best for — JPG: photos to share. PNG: graphics, text, cut-outs. WEBP: web images.',
          'Compatibility — JPG: everywhere. PNG: everywhere. WEBP: all modern browsers, most but not all apps.',
          'Re-saving — JPG and lossy WEBP lose a little detail each time; PNG and lossless WEBP do not.',
        ],
      },
      { type: 'h2', text: 'Converting between formats: what to expect' },
      {
        type: 'ul',
        items: [
          'PNG → JPG: much smaller file. Transparent areas must be filled with a colour (usually white).',
          'JPG → PNG: the file gets bigger but quality does not improve — lost detail cannot be restored. Worth doing only if you will edit the image repeatedly or need to add transparency.',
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
    title: 'How to Make White-Background Product Photos for Online Stores',
    description:
      'How to shoot and edit clean white-background product photos for marketplaces and online shops: lighting, background removal, framing, shadows and export settings.',
    h1: 'How to make white-background product photos for your online store',
    intro:
      'Shoot the product in soft, even light against a plain background, remove the background, place the cut-out on pure white (#FFFFFF), centre it so it fills most of the frame, and export a square JPG of at least 1000 pixels per side. Many marketplaces require exactly this for the main listing image.',
    category: 'Background removal',
    published: '2026-12-11',
    updated: '2026-12-11',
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
          'Use a plain, contrasting background — a sheet of white card or a sweep of paper. The cleaner the edge between product and background, the cleaner the cut-out.',
          'Fill the frame. Shoot close enough that the product takes up most of the picture so you keep detail after cropping.',
          'Keep the camera level with the product and use the main lens rather than the ultra-wide, which distorts shapes.',
          'Take a few angles: front, side, detail of texture or labels, and the product in use for secondary images.',
        ],
      },
      { type: 'h2', text: 'Editing: from photo to listing image' },
      {
        type: 'ol',
        items: [
          'Remove the background. An AI background remover handles most products in seconds. Zoom in on edges, especially hair, fur, transparent plastic and fine handles, and refine where needed.',
          'Place the cut-out on pure white. "Nearly white" grey from a photographed backdrop is the most common reason images look dull next to competitors.',
          'Centre and size the product. A common guideline is for the product to fill about 85% of the frame with even margins.',
          'Optionally add a soft shadow beneath the product so it does not look like it is floating.',
          'Export square (1:1) at 1000–2000 pixels per side as a high-quality JPG. Larger images let shoppers zoom.',
        ],
      },
      {
        type: 'tip',
        text: 'Batch-process a whole catalogue with identical settings — same canvas size, margin and background — so every product sits at the same scale in your store grid.',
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
          'Colours match the real product — customers return items that look different.',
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
    title: 'How to Resize Images Without Stretching or Blurring Them',
    description:
      'Aspect ratios explained: how to resize and crop images to exact dimensions without distortion, when to crop versus pad, and why enlarging a small image makes it blurry.',
    h1: 'How to resize images without stretching, squashing or blurring them',
    intro:
      'An image only resizes cleanly when its width and height change by the same proportion. If the target shape differs from your photo, crop to the target aspect ratio first (or add padding), then scale down. Scaling down is safe; scaling up beyond the original size always loses sharpness unless you use an AI upscaler.',
    category: 'Resizing',
    published: '2026-12-11',
    updated: '2026-12-11',
    tool: 'crop-resize',
    toolLabel: 'Open Crop & Resize',
    body: [
      { type: 'h2', text: 'Aspect ratio in one minute' },
      {
        type: 'p',
        text: 'Aspect ratio is the relationship between width and height. A 4000 × 3000 photo is 4:3; a 1920 × 1080 video frame is 16:9; a square is 1:1. Resizing 4000 × 3000 to 2000 × 1500 keeps the ratio, so nothing distorts. Forcing it to 2000 × 2000 does not — something has to give, and if the software simply stretches the pixels, people and objects end up squashed.',
      },
      {
        type: 'ul',
        items: [
          '1:1 — profile pictures, marketplace product photos, many feed posts.',
          '4:5 — portrait feed posts on several social networks.',
          '16:9 — video thumbnails, presentation slides, desktop banners.',
          '9:16 — full-screen stories and short-form video covers.',
          '3:2 and 4:3 — the native shape of most cameras and phones.',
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
      { type: 'h2', text: 'Scaling down versus scaling up' },
      {
        type: 'p',
        text: 'Making an image smaller combines several pixels into one and generally looks good, often even sharper. Making it larger has to invent pixels that were never captured. Standard resizing does this by averaging neighbours, which produces a soft, blurry result. If you must enlarge, an AI upscaler predicts plausible detail and gives a much cleaner result — but it cannot recover information that was never there, such as unreadable text in a tiny photo.',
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
          'Unlocking the aspect-ratio chain and typing both width and height — the usual cause of stretched faces.',
          'Resizing the same file again and again. Each pass softens it; always resize from the original.',
          'Uploading a huge photo and letting the website shrink it. You waste bandwidth, and the site’s resizing may be poorer than yours.',
          'Cropping too tightly for profile pictures that are later displayed as circles. Leave space around the head.',
        ],
      },
    ],
  },
  {
    slug: 'ai-image-upscaling-explained',
    title: 'AI Image Upscaling Explained: What It Can and Cannot Do',
    description:
      'How AI upscalers enlarge images, how they differ from ordinary resizing, which photos benefit most, and the honest limits of "enhancing" a low-resolution image.',
    h1: 'AI image upscaling explained: what it can and cannot do',
    intro:
      'An AI upscaler enlarges an image by predicting the fine detail a higher-resolution version would probably contain, based on patterns learned from millions of images. It gives far sharper results than ordinary resizing, especially at 2× and 4×, but it invents plausible detail rather than recovering real information — so it cannot reliably restore unreadable text, faces in a crowd or licence plates.',
    category: 'Upscaling',
    published: '2026-12-11',
    updated: '2026-12-11',
    tool: 'upscaler',
    toolLabel: 'Open the AI Upscaler',
    body: [
      { type: 'h2', text: 'How ordinary resizing enlarges an image' },
      {
        type: 'p',
        text: 'Classic methods such as bilinear or bicubic interpolation create each new pixel by blending the colours of its neighbours. The result has the right size but no new detail: edges turn soft and the whole image looks slightly out of focus. The more you enlarge, the blurrier it gets.',
      },
      { type: 'h2', text: 'What an AI upscaler does differently' },
      {
        type: 'p',
        text: 'A super-resolution model is a neural network trained on pairs of images — a sharp original and a shrunken copy. It learns what kinds of fine structure usually sit behind a given blurry patch: how an edge, a strand of hair, brick or fabric weave tends to look up close. When you upscale, it draws that likely detail into the new pixels. Edges stay crisp and textures look natural instead of smeared.',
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
      { type: 'h2', text: 'Privacy' },
      {
        type: 'p',
        text: 'Most online upscalers upload your photo to a server. Lumacut runs the upscaling model inside your browser using WebGPU or WebAssembly, so the image stays on your device. The first run downloads the model once; after that it is cached and starts immediately.',
      },
    ],
  },
  {
    slug: 'how-to-watermark-photos',
    title: 'How to Watermark Your Photos: Placement, Opacity and Best Practices',
    description:
      'Practical advice on watermarking photos: what a watermark can and cannot protect, where to place it, how opaque to make it, and how to watermark a batch consistently.',
    h1: 'How to watermark your photos without ruining them',
    intro:
      'A good watermark is visible enough to identify you and hard to crop out, but quiet enough not to spoil the picture: typically your name or logo at 30–50% opacity, sized to about 15–25% of the image width, placed over part of the subject rather than in an empty corner. It deters casual reuse and advertises you; it does not make copying impossible.',
    category: 'Watermarks',
    published: '2026-12-11',
    updated: '2026-12-11',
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
          'Text — your name, studio or website. Simple, readable and quick to change. Use a clean font; script fonts become illegible when small.',
          'Logo — stronger branding if you have a recognisable mark. Use a PNG with a transparent background so it does not appear as a white box.',
          'Including a short web address helps people find you when the image travels without context.',
        ],
      },
      { type: 'h2', text: 'Placement' },
      {
        type: 'p',
        text: 'Corners are the most common spot and the easiest to crop out. If deterrence matters — for client proofs or stock previews — place the mark partly over the subject, or use a faint repeating (tiled) pattern across the whole image. For portfolio and social posts, a small mark in a corner with enough margin from the edge is usually the right balance.',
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
        text: 'Consistency looks professional. Decide on one style — text or logo, position, size relative to width, opacity — and apply it to the whole set in one pass. Lumacut’s batch tool applies the same watermark to every image and returns a single ZIP, and because it runs in your browser, client photos are never uploaded.',
      },
      { type: 'h2', text: 'When not to watermark' },
      {
        type: 'ul',
        items: [
          'Product listing images on marketplaces that forbid watermarks on the main image.',
          'Final images a client has paid for.',
          'Photos for job, visa or exam applications — they will be rejected.',
        ],
      },
    ],
  },
  {
    slug: 'optimize-images-for-website-speed',
    title: 'Optimize Images for a Faster Website: A Practical Checklist',
    description:
      'A practical checklist for faster pages: right-size images, choose WEBP, compress sensibly, set width and height, lazy-load below the fold and avoid layout shift.',
    h1: 'How to optimize images for a faster website: a practical checklist',
    intro:
      'Images are usually the heaviest part of a web page. Resize each image to the largest size it is actually displayed at, export it as WEBP at around 75–85 quality, set its width and height in the HTML, lazy-load images below the fold, and load the main hero image eagerly. These steps alone often cut page weight by more than half.',
    category: 'Web performance',
    published: '2026-12-11',
    updated: '2026-12-11',
    tool: 'compressor',
    toolLabel: 'Open the Image Compressor',
    body: [
      { type: 'h2', text: 'Why it matters' },
      {
        type: 'p',
        text: 'Visitors leave slow pages, and Google uses page experience signals — including Core Web Vitals such as Largest Contentful Paint (LCP) and Cumulative Layout Shift (CLS) — as part of how it evaluates pages. On most sites the largest element on screen is an image, so image optimisation is usually the fastest way to improve LCP.',
      },
      { type: 'h2', text: 'The checklist' },
      {
        type: 'ol',
        items: [
          'Right-size every image. If a photo displays at 800 pixels wide, do not upload a 4000-pixel original. For sharp results on high-density phone screens, export at up to twice the displayed width.',
          'Use WEBP for photos and most graphics. Keep PNG only where you need lossless edges and WEBP is not an option; use SVG for logos and icons.',
          'Compress sensibly. A quality of roughly 75–85 is visually indistinguishable from the original for most photos and much smaller.',
          'Always set width and height (or an aspect-ratio in CSS). The browser can then reserve space before the image loads, preventing content from jumping around — the main cause of poor CLS.',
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
      { type: 'h2', text: 'Common mistakes' },
      {
        type: 'ul',
        items: [
          'Using CSS to shrink a huge image — the browser still downloads the full file.',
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
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);

/** Plain text of a guide's body, for word counts. */
export const guideText = (g: Guide) =>
  g.body
    .map((b) => ('text' in b ? b.text : b.items.join(' ')))
    .join(' ');

export const readMinutes = (g: Guide) =>
  Math.max(1, Math.round((g.intro + ' ' + guideText(g)).split(/\s+/).length / 220));
