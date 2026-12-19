/**
 * Intent landing pages — one URL per high-volume search query, each reusing a
 * tool with a preset (target size, output format, background colour) and its
 * own copy + FAQs. Keyword volumes (Google, global, monthly) from KeywordTool.io
 * at time of writing are noted per group.
 *
 * Node-safe: no React / browser imports (imported by vite.config.ts via content.ts).
 */
import type { PageSeo, ToolPreset } from './content';
import { SIZES_CHECKED } from './changelog';

type Landing = Omit<PageSeo, 'kind' | 'priority' | 'changefreq'> & {
  tool: string;
  preset: ToolPreset;
};

const LOCAL =
  'It runs entirely in your browser, so the image is never uploaded. Free, no sign-up, no watermark.';

// ── "compress image to N kb" (50kb ≈ 90K/mo; 20kb, 100kb, 200kb all autocomplete-confirmed)
const kbUse: Record<number, string> = {
  20: 'government and exam application forms (signatures and passport photos are often capped at 20 KB)',
  50: 'online job, visa and exam application forms that cap photo uploads at 50 KB',
  100: 'web forms, email attachments and profile pictures limited to 100 KB',
  30: 'job portals and exam forms that ask for a photo between 10 and 30 KB',
  200: 'websites, marketplaces and CMS uploads that limit images to 200 KB',
  500: 'blog posts, online shops and email newsletters where pages need to load fast',
  1024: 'upload forms, chat apps and email services that reject photos over 1 MB',
};

function compressLanding(kb: number): Landing {
  const label = kb >= 1024 ? `${kb / 1024}MB` : `${kb}KB`;
  const unit = kb >= 1024 ? `${kb / 1024} MB` : `${kb} KB`;
  return {
    path: `/compress-image-to-${label.toLowerCase()}`,
    tool: 'compressor',
    preset: { targetKB: kb, format: 'jpeg' },
    title: `Compress Image to ${label} Online Free: Sharp, No Upload`,
    description: `Compress a JPG, PNG or WEBP to under ${unit} in one step, at the sharpest quality that fits. Free, no sign-up, and the photo never leaves your device.`,
    h1: `Compress Image to ${label}`,
    intro: `This free tool shrinks a JPG, PNG or WEBP photo to under ${unit} automatically. It searches for the highest quality that still fits the limit and only reduces the dimensions if quality alone is not enough. Useful for ${kbUse[kb]}. ${LOCAL}`,
    steps: [
      'Drop your photo into the box above (JPG, PNG or WEBP).',
      `The target is already set to ${unit}. The tool finds the best quality that fits.`,
      'Check the preview and the new file size, then download the compressed image.',
    ],
    faqs: [
      {
        q: `How do I compress an image to exactly ${unit}?`,
        a: `Upload it above with the ${unit} target selected. The compressor tries quality levels until the file is as close as possible to ${unit} without going over, and shrinks the pixel size only if needed.`,
      },
      {
        q: 'Will the photo lose quality?',
        a: `Some compression is unavoidable to hit ${unit}, but the tool keeps the highest quality that fits. Starting from a cropped photo (just the face for ID photos) gives the sharpest result.`,
      },
      {
        q: `Why is my PNG still bigger than ${unit}?`,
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
  'png>webp': 'WEBP keeps transparency like PNG but is usually far smaller, so logos, screenshots and graphics load faster on websites without losing their clear background.',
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
    title: `${F} to ${T} Converter: Free, Batch, No Upload`,
    description: `Convert ${F} to ${T} online for free. Batch-convert many images at once and download them as a ZIP, runs in your browser, nothing is uploaded.`,
    h1: `${F} to ${T} Converter`,
    intro: `Convert ${F} images to ${T} in one click, one file or hundreds at a time. ${WHY[`${from}>${to}`]} ${LOCAL}`,
    steps: [
      `Drop one or more ${F} files into the box above.`,
      `${T} is already selected as the output format. Press Convert.`,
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

// ── exact-size resize intents ("youtube thumbnail size", "linkedin banner size",
// "resize image for instagram" …). Sizes are the platforms' own published recommendations.
interface SizeSpec {
  slug: string;
  w: number;
  h: number;
  format: 'jpeg' | 'png';
  title: string;
  description: string;
  h1: string;
  what: string;
  why: string;
  tip: string;
  faqs: { q: string; a: string }[];
}

function sizeLanding(x: SizeSpec): Landing {
  return {
    path: `/${x.slug}`,
    tool: 'crop-resize',
    preset: { width: x.w, height: x.h, format: x.format },
    checked: SIZES_CHECKED,
    title: x.title,
    description: x.description,
    h1: x.h1,
    intro: `${x.what} This tool crops your picture to the right shape and saves it at exactly ${x.w} × ${x.h} pixels, so nothing gets cut off or squashed when you upload it. ${x.why} ${LOCAL}`,
    steps: [
      'Drop your image into the box above (JPG, PNG or WEBP).',
      `The crop box is already locked to ${x.w} × ${x.h}. Drag it to choose what stays in the frame.`,
      `Click “Crop & resize”, check the preview, then download. ${x.tip}`,
    ],
    faqs: x.faqs,
  };
}

const SIZES: SizeSpec[] = [
  {
    slug: 'youtube-thumbnail-size',
    w: 1280,
    h: 720,
    format: 'jpeg',
    title: 'YouTube Thumbnail Size (1280×720): Free Resizer',
    description: 'Make a YouTube thumbnail at exactly 1280 × 720 px (16:9). Crop and resize any image free in your browser, no upload, no sign-up, no watermark.',
    h1: 'YouTube Thumbnail Size: 1280 × 720',
    what: 'YouTube recommends custom thumbnails at 1280 × 720 pixels (a 16:9 ratio), at least 640 pixels wide and under 2 MB.',
    why: 'It is saved as a JPG, which keeps the file small enough for YouTube’s upload limit.',
    tip: 'Keep faces and text away from the bottom-right corner, where YouTube shows the video length.',
    faqs: [
      { q: 'What size is a YouTube thumbnail?', a: '1280 × 720 pixels with a 16:9 aspect ratio. YouTube accepts JPG, PNG and GIF thumbnails under 2 MB, with a minimum width of 640 pixels.' },
      { q: 'Why does my thumbnail look cut off?', a: 'Your image was not 16:9, so YouTube cropped or added bars. Cropping to 1280 × 720 here first means YouTube shows exactly what you chose.' },
      { q: 'My thumbnail is still over 2 MB.', a: 'Open “Compress image to 1MB” and drop the downloaded thumbnail in. It keeps the size and only reduces the file weight.' },
      { q: 'Can I upload a custom thumbnail on a new channel?', a: 'YouTube may ask you to verify your account before custom thumbnails are allowed. Check the Features section of YouTube Studio settings.' },
    ],
  },
  {
    slug: 'resize-image-for-instagram',
    w: 1080,
    h: 1350,
    format: 'jpeg',
    title: 'Resize Image for Instagram (1080×1350): Free, No Crop Surprise',
    description: 'Resize any photo for an Instagram post at 1080 × 1350 px (4:5 portrait), the size that fills the most of the feed. Free, private, no watermark.',
    h1: 'Resize Image for Instagram Post',
    what: 'Instagram shows feed photos 1080 pixels wide, and the tallest shape it allows in the feed is 4:5 portrait, 1080 × 1350 pixels.',
    why: 'A portrait post takes up more of the screen than a square one, which helps it get noticed while people scroll.',
    tip: 'Want a square post instead? Open the full Crop & Resize tool and pick 1:1.',
    faqs: [
      { q: 'What is the best image size for an Instagram post?', a: '1080 × 1350 pixels (4:5 portrait) uses the most screen space in the feed. Square posts are 1080 × 1080 and landscape posts 1080 × 566.' },
      { q: 'Why does Instagram crop my photo?', a: 'Feed posts must fall between 1.91:1 landscape and 4:5 portrait. Anything taller, such as a 9:16 phone photo, is cropped. Resizing to 4:5 first lets you choose the crop.' },
      { q: 'Will resizing make my photo blurry?', a: 'Not if the original is at least 1080 pixels wide. If it is smaller, run it through the Upscaler first.' },
      { q: 'What size is an Instagram Story?', a: '1080 × 1920 pixels (9:16). There is a separate Story resizer linked below.' },
    ],
  },
  {
    slug: 'instagram-story-size',
    w: 1080,
    h: 1920,
    format: 'jpeg',
    title: 'Instagram Story Size (1080×1920): Free Story Resizer',
    description: 'Resize photos to the Instagram Story and Reels cover size, 1080 × 1920 px (9:16). Crop and download free in your browser, nothing is uploaded.',
    h1: 'Instagram Story Size: 1080 × 1920',
    what: 'Instagram Stories and Reels are full-screen vertical images at 1080 × 1920 pixels, a 9:16 ratio.',
    why: 'Uploading a picture in this exact shape stops Instagram from zooming in or adding blurred bars around it.',
    tip: 'Leave roughly the top and bottom 250 pixels free of text: the profile name and reply bar cover them.',
    faqs: [
      { q: 'What size is an Instagram Story?', a: '1080 × 1920 pixels, a 9:16 vertical ratio. The same size works for Reels covers and Facebook Stories.' },
      { q: 'Why does my Story look zoomed in?', a: 'The photo was a different shape, so Instagram scaled it to fill the screen. Crop it to 9:16 here first so you decide what is shown.' },
      { q: 'Where should I put text on a Story?', a: 'Keep text and faces in the middle area. The top is covered by your profile picture and progress bar, the bottom by the message box.' },
    ],
  },
  {
    slug: 'linkedin-banner-size',
    w: 1584,
    h: 396,
    format: 'jpeg',
    title: 'LinkedIn Banner Size (1584×396): Free Banner Resizer',
    description: 'Resize any image to the LinkedIn profile background size, 1584 × 396 px (4:1). Free crop and resize in your browser, no upload, no watermark.',
    h1: 'LinkedIn Banner Size: 1584 × 396',
    what: 'LinkedIn recommends a profile background photo of 1584 × 396 pixels, a wide 4:1 banner.',
    why: 'Most photos are far taller than 4:1, so choosing the crop yourself avoids LinkedIn cutting off the part you care about.',
    tip: 'Keep the left third simple: your profile photo sits over it on desktop and mobile.',
    faqs: [
      { q: 'What size is a LinkedIn background photo?', a: '1584 × 396 pixels (4:1) for a personal profile, as a JPG or PNG under 8 MB.' },
      { q: 'Why is my LinkedIn banner blurry?', a: 'The image was smaller than 1584 pixels wide and LinkedIn stretched it. Start from a larger image or upscale it first.' },
      { q: 'What should I put on a LinkedIn banner?', a: 'A simple background that matches your field, with any text on the right-hand side, away from your profile photo.' },
    ],
  },
  {
    slug: 'twitter-header-size',
    w: 1500,
    h: 500,
    format: 'jpeg',
    title: 'X (Twitter) Header Size (1500×500): Free Resizer',
    description: 'Resize an image to the X / Twitter header size, 1500 × 500 px (3:1). Crop it exactly, free and private: your photo never leaves your device.',
    h1: 'X (Twitter) Header Size: 1500 × 500',
    what: 'X (formerly Twitter) recommends a profile header image of 1500 × 500 pixels, a 3:1 ratio.',
    why: 'Cropping to 3:1 yourself means the part of the photo you want is the part that shows.',
    tip: 'Keep the bottom-left clear: your profile picture overlaps it.',
    faqs: [
      { q: 'What size is a Twitter / X header?', a: '1500 × 500 pixels (3:1). JPG and PNG work; JPG keeps the file smaller.' },
      { q: 'Why does my header look cropped on my phone?', a: 'X shows the header a little differently on mobile and desktop. Keep important parts near the middle and away from the bottom-left corner.' },
      { q: 'Is the image uploaded anywhere?', a: 'No. It is cropped and resized inside your browser.' },
    ],
  },
  {
    slug: 'resize-image-for-etsy',
    w: 3000,
    h: 2250,
    format: 'jpeg',
    title: 'Resize Image for Etsy Listings (3000×2250, 4:3): Free',
    description: 'Resize product photos for Etsy at 3000 × 2250 px (4:3): sharp when zoomed and cropped well in thumbnails. Free, in your browser, no upload.',
    h1: 'Resize Image for Etsy Listing Photos',
    what: 'Etsy recommends listing photos at least 2000 pixels on the shortest side, and a 4:3 landscape shape shows well both in search results and in the listing.',
    why: 'At 3000 × 2250 your photo is big enough for Etsy’s zoom, without being so large that it slows the page down.',
    tip: 'Read our Etsy listing photo size guide for thumbnail tips.',
    faqs: [
      { q: 'What is the best Etsy listing photo size?', a: 'Etsy recommends at least 2000 pixels on the shortest side. A 4:3 photo such as 3000 × 2250 crops well into Etsy’s thumbnails.' },
      { q: 'Will this make a small photo sharper?', a: 'No. Resizing up does not add detail. If your photo is under 2000 pixels on its short side, run it through the Upscaler first.' },
      { q: 'Should I use a white background?', a: 'Etsy does not require one, but a clean background makes thumbnails easier to read. The Product Photo White Background tool does it in one click.' },
    ],
  },
  {
    slug: 'passport-photo-2x2',
    w: 600,
    h: 600,
    format: 'jpeg',
    title: '2x2 Passport Photo Maker (600x600 px): Free US Size',
    description: 'Crop any photo to a US 2x2 inch passport or visa photo and save it at 600 × 600 px, ready to print or upload. Free, no sign-up, and your photo is never uploaded.',
    h1: '2x2 Passport Photo (600 × 600 px)',
    what: 'US passport photos are 2 × 2 inches, and digital passport and visa photos must be square, at least 600 × 600 pixels.',
    why: 'Because the photo is processed on your device, your ID picture is never sent to a server.',
    tip: 'Then check it against the US passport photo guide before you submit.',
    faqs: [
      { q: 'What size is a 2x2 passport photo in pixels?', a: 'A digital US passport or visa photo must be square and at least 600 × 600 pixels. This tool saves it at exactly 600 × 600.' },
      { q: 'How big should my head be?', a: 'The US State Department asks for the head (chin to top of hair) to be 1 to 1⅜ inches of the 2-inch photo, which is about 50–69% of the height.' },
      { q: 'Does this check the background and lighting?', a: 'No. It sets the size and crop only. The rules also require a plain white or off-white background, no glasses and a neutral expression. See the official State Department page.' },
      { q: 'Is my photo uploaded?', a: 'No. Cropping happens in your browser, so the photo never leaves your device.' },
    ],
  },
];

// ── background removal intents ("remove background" ≈ 20.4M/mo)
const LANDINGS_RAW: Landing[] = [
  ...[20, 30, 50, 100, 200, 500, 1024].map(compressLanding),
  ...SIZES.map(sizeLanding),
  convertLanding('png', 'jpeg'),
  convertLanding('jpeg', 'png'),
  convertLanding('webp', 'jpeg'),
  convertLanding('jpeg', 'webp'),
  convertLanding('webp', 'png'),
  convertLanding('png', 'webp'),
  {
    path: '/remove-background-from-logo',
    tool: 'background-remover',
    preset: {},
    title: 'Remove Background from Logo: Free Transparent PNG Maker',
    description: 'Make your logo background transparent in seconds. Removes white, colored or photo backgrounds and keeps text and thin lines. Free PNG, no upload, no watermark.',
    h1: 'Remove Background from Logo',
    intro: `Turn a logo on a white or coloured background into a transparent PNG you can place on any website, slide deck, video or T-shirt mock-up. The AI detects the logo shape, including text and thin lines. ${LOCAL}`,
    steps: [
      'Drop your logo (JPG, PNG or WEBP) into the box above. Use the largest version you have.',
      'The AI removes the background automatically in a few seconds.',
      'Touch up any edges with the brush if needed, then download a transparent PNG.',
    ],
    faqs: [
      { q: 'How do I make my logo background transparent?', a: 'Upload the logo above. The background is removed automatically and you can download a transparent PNG immediately.' },
      { q: 'What resolution should the logo be?', a: 'Use the largest file you have, at least 1000 px wide. Small, blurry logos give soft edges; run them through the Upscaler first.' },
      { q: 'Which format keeps transparency?', a: 'PNG or WEBP. JPG does not support transparency and will fill the background with white.' },
    ],
  },
  {
    path: '/remove-background-from-signature',
    tool: 'background-remover',
    preset: {},
    title: 'Remove Background from Signature Free: Transparent PNG',
    description: 'Turn a photo of your handwritten signature into a transparent PNG for PDFs, Word and e-sign documents. Free, no sign-up, and your signature never leaves your device.',
    h1: 'Remove Background from Signature',
    intro: `Sign a sheet of white paper, take a photo, and this tool turns it into a transparent PNG signature you can insert into PDFs, Word documents, emails and contracts. Because a signature is sensitive, processing happens only on your device. ${LOCAL}`,
    steps: [
      'Sign on plain white paper with a dark pen and photograph it in good light.',
      'Drop the photo above: the paper background is removed automatically.',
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
    title: 'Product Photo White Background: Amazon & Shopify Ready',
    description: 'Put any product photo on a pure white background (#FFFFFF) for Amazon, eBay, Etsy and Shopify listings. Cut out with AI, free, no upload.',
    h1: 'Product Photo White Background',
    intro: `Marketplaces such as Amazon require the main product image on a pure white background (RGB 255,255,255). This tool cuts the product out with AI and places it on clean white automatically, no studio or Photoshop needed. ${LOCAL}`,
    steps: [
      'Drop your product photo above. Any background works.',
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
