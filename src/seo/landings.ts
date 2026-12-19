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
// Each page is written by hand for its own job. Do not turn these into a template
// again: near-identical pages are what AdSense and Google treat as low value.
// Sizes quoted below were measured in this tool (Dec 2026, Chrome) on the site's own
// sample photos in public/images: a 1536 × 1024 portrait and its 1:1 head-and-shoulders crop.
const COMPRESS: Landing[] = [
  {
    path: '/compress-image-to-20kb',
    tool: 'compressor',
    preset: { targetKB: 20, format: 'jpeg' },
    title: 'Compress Image to 20KB: Signatures & Small ID Photos',
    description:
      'Get a signature or ID photo under 20 KB without turning it to mush. See which pixel sizes still look clean at 20 KB, then compress it free in your browser.',
    h1: 'Compress Image to 20KB',
    intro:
      'Twenty kilobytes is a tight limit, and it mostly turns up on exam and government application forms, for the signature box or a small ID photo. At this size the number of pixels matters more than anything else. A 400 × 400 head-and-shoulders photo fits in 20 KB at about 80% JPG quality and looks clean. The same photo at 1000 × 1000 does not fit even at 20% quality. So crop and shrink first, then compress. The file stays on your device the whole time.',
    steps: [
      'Crop the picture to what the form asks for: just the ink for a signature, or head and shoulders for a photo.',
      'If the form gives a pixel size, resize to it in Crop & Resize. If it does not, 300 to 400 pixels wide is a safe choice.',
      'Drop the result in the box above. The 20 KB target is already on.',
      'Look at the eyes, or the thin strokes of the signature, in the preview before you download.',
    ],
    faqs: [
      {
        q: 'How many pixels can I keep at 20 KB?',
        a: 'In our test with a portrait photo, 300 × 300 fitted at 90% quality (19.4 KB), 400 × 400 at 80% (19.4 KB) and 600 × 600 only at about 40% (18.5 KB), where skin starts to look patchy. Plain backgrounds do a little better, busy ones do worse.',
      },
      {
        q: 'What happens if I drop in a full-size photo?',
        a: 'The tool still gets there, but by shrinking the picture. Our 1536 × 1024 sample came out at 1229 × 819 and 19.4 KB with very strong compression, so the detail was poor. Cropping first gives a much better result from the same 20 KB.',
      },
      {
        q: 'My signature looks grey and fuzzy. What can I do?',
        a: 'Grey paper is the usual cause: the file spends its few kilobytes on paper texture instead of ink. Photograph the signature in daylight with no shadow, crop close to it, and use a dark pen.',
      },
      {
        q: 'The form also sets a minimum size, such as 10 KB. Will this pass?',
        a: 'Usually. The tool aims for the biggest file that still fits under 20 KB, so a normal photo lands close to 20 KB. A very small or very plain image can come out lower, and then you should start with more pixels.',
      },
    ],
  },
  {
    path: '/compress-image-to-50kb',
    tool: 'compressor',
    preset: { targetKB: 50, format: 'jpeg' },
    title: 'Compress Image to 50KB Online Free: Sharp, No Upload',
    description:
      'Compress a JPG, PNG or WEBP to under 50 KB for a job, exam or visa form. Picks the sharpest quality that fits. Free, no sign-up, nothing is uploaded.',
    h1: 'Compress Image to 50KB',
    intro:
      'A 50 KB cap is common on job applications, exam registration and other online forms that want a face photo. It is enough room for a good one: a 600 × 600 head-and-shoulders picture fits at about 85% JPG quality, where most people cannot see the compression. A phone photo is often 2 to 5 MB, so it has to lose more than 95% of its weight, and most of that should come from cropping, not from quality. Drop your photo in above and the tool finds the best quality that stays under the limit, without sending the photo anywhere.',
    steps: [
      'Crop to head and shoulders if the form wants an ID-style photo.',
      'Drop the photo above. It is set to stay under 50 KB and to save as JPG, which nearly every form accepts.',
      'Compare the two sizes shown next to the preview, then download and upload that file to the form.',
    ],
    faqs: [
      {
        q: 'Why was my 50 KB photo rejected?',
        a: 'Check three things: the file type (many forms take only .jpg), the pixel size if one is stated, and how the site counts. Some count 50 KB as 50,000 bytes and others as 51,200. This tool uses 51,200, so if a form is strict, pick the 30 KB target or crop a little tighter and try again.',
      },
      {
        q: 'What pixel size works best for 50 KB?',
        a: 'For a face photo, about 600 × 600. In our test it came to 48 KB at 85% quality. At 1000 × 1000 the same photo had to drop to about 50% quality to fit, which is bigger but visibly rougher.',
      },
      {
        q: 'Can I get a PNG under 50 KB?',
        a: 'Only a simple one, such as a logo with a few flat colours. PNG keeps every pixel, so a photo has to become tiny to fit. Choose JPG for photos, or WEBP if the form accepts it.',
      },
      {
        q: 'Should I compress a photo I have already compressed?',
        a: 'Go back to the original if you still have it. Every time a JPG is saved it loses a bit more detail, so one step from the original to 50 KB looks better than two or three smaller steps.',
      },
    ],
  },
  {
    path: '/compress-image-to-100kb',
    tool: 'compressor',
    preset: { targetKB: 100, format: 'jpeg' },
    title: 'Compress Image to 100KB Free: JPG, PNG or WEBP',
    description:
      'Shrink a photo to under 100 KB for forms, profile pictures, email and web pages. See what 100 KB can hold, and when to pick WEBP instead of JPG.',
    h1: 'Compress Image to 100KB',
    intro:
      'At 100 KB you no longer have to choose between small and sharp, as long as the picture is a sensible size. It suits profile pictures, staff directories, forum avatars, email signatures and the smaller pictures on a web page. A square 600 × 600 portrait fits at the highest quality this tool uses, and a 1000 × 1000 one fits at around 80%. Everything happens in the browser tab, so you can use it for private pictures too.',
    steps: [
      'Open your picture above. JPG, PNG and WEBP all work.',
      'Leave the output on JPG for forms and email, or switch to WEBP if the picture is for your own website.',
      'For a web page, set “Max width” to the width the picture is shown at. Fewer pixels means more quality for the same 100 KB.',
      'Download once the file shows as under 100 KB.',
    ],
    faqs: [
      {
        q: 'Is 100 KB good enough for a website?',
        a: 'Yes, for pictures inside an article, cards and thumbnails. Full-width banners need more room, so use 200 KB for those.',
      },
      {
        q: 'Is 100 KB good enough to print?',
        a: 'For something small, like a 2 × 2 inch photo at 600 × 600 pixels, yes. For anything larger keep the original file. Compression that is invisible on a phone can show up on paper.',
      },
      {
        q: 'Should I choose JPG or WEBP?',
        a: 'WEBP fits more detail into the same size. Saved at the same setting, our three sample photos were 21% to 44% smaller as WEBP. Use JPG when you do not control where the file will be opened, because some forms and older programs refuse WEBP.',
      },
      {
        q: 'My file came out well under 100 KB. Is something wrong?',
        a: 'No. The picture is small or simple enough to fit at top quality, and adding more kilobytes would not make it look better.',
      },
    ],
  },
  {
    path: '/compress-image-to-200kb',
    tool: 'compressor',
    preset: { targetKB: 200, format: 'jpeg' },
    title: 'Compress Image to 200KB: Web, Listings & Visa Photos',
    description:
      'Reduce a large photo to under 200 KB and keep its full pixel size. Made for web banners, shop listings and forms with a 200 to 250 KB limit. Free, private.',
    h1: 'Compress Image to 200KB',
    intro:
      'Use 200 KB when the picture has to stay large: a blog header, a shop listing, a property photo, or a form that allows a couple of hundred kilobytes. Our three sample photos, each over 1,500 pixels wide and 1.6 to 2.1 MB as PNG, all came in under 200 KB without losing a single pixel of width. That makes this the easiest target to hit, and often the right one for pictures that fill a screen. The work is done by your own computer or phone.',
    steps: [
      'Add the large version of the photo, straight from the camera or design program.',
      'For a web page, set “Max width” to about 1600 pixels. Most screens will not show the difference.',
      'Check fine texture such as fabric, leaves or small text in the preview.',
      'Save the file, and keep the original in case you need a bigger copy later.',
    ],
    faqs: [
      {
        q: 'Does this work for a US visa photo?',
        a: 'For the size limit, yes. The online visa form takes a square JPG of no more than 240 KB, and the State Department photo tool crops it to 600 × 600 pixels, so a file under 200 KB fits. Crop it square first with the 2x2 passport photo page, because compressing does not change the shape.',
      },
      {
        q: 'Why do websites ask for images under 200 KB?',
        a: 'Pictures are usually the heaviest part of a page. Ten photos at 200 KB are 2 MB, while ten straight from a phone can be 30 MB or more, which is slow and costly on mobile data.',
      },
      {
        q: 'Will a 12-megapixel phone photo fit in 200 KB?',
        a: 'It will, but not comfortably at 4000 × 3000. Set “Max width” to 1600 or 2000 first. You will get a sharper picture than by squeezing all 12 million pixels into 200 KB.',
      },
      {
        q: 'What if I need 500 KB or 1 MB instead?',
        a: 'Pick that size from the “Target file size” buttons. The same tool handles every target from 20 KB to 1 MB.',
      },
    ],
  },
];

// ── format conversions ("convert to jpg" ≈ 246K/mo; png/webp/jpeg → jpg autocomplete-confirmed)
const CONVERT: Landing[] = [
  {
    path: '/png-to-jpg',
    tool: 'converter',
    preset: { format: 'jpeg' },
    title: 'PNG to JPG Converter: Free, Batch, No Upload',
    description:
      'Turn PNG photos and screenshots into much smaller JPG files. Convert one or a whole folder at once and save a ZIP. Free, and nothing leaves your device.',
    h1: 'PNG to JPG Converter',
    intro:
      'The usual reason to turn a PNG into a JPG is weight. PNG stores every pixel exactly, which is wasteful for a photograph. Our sample portrait went from 2.0 MB as PNG to 327 KB as JPG at 95% quality, about six times smaller, with no difference you would notice on screen. JPG is also the format that upload forms and older programs are least likely to refuse. The one thing you give up is transparency: see-through areas become white.',
    steps: [
      'Drop your PNG files above, as many as you need.',
      'JPG is already chosen. Press Convert.',
      'Download the files one at a time, or take them all in a ZIP.',
    ],
    faqs: [
      {
        q: 'What happens to a transparent background?',
        a: 'It turns white, because JPG cannot store transparency. If you want another colour behind your picture, set it in the Background Editor first. To keep it see-through, stay with PNG or convert to WEBP.',
      },
      {
        q: 'When should I not convert a PNG to JPG?',
        a: 'Keep PNG for logos, charts and screenshots full of text. JPG leaves faint smudges around sharp edges, and for flat colours the PNG may already be the smaller file.',
      },
      {
        q: 'What quality are the JPG files saved at?',
        a: '95%, which is close to the original. If you need a smaller file than that gives you, run the result through the compressor and pick a size in KB.',
      },
    ],
  },
  {
    path: '/jpg-to-png',
    tool: 'converter',
    preset: { format: 'png' },
    title: 'JPG to PNG Converter: Free, Lossless, No Upload',
    description:
      'Convert JPG to PNG when you need to edit a picture, add transparency or meet a PNG-only rule. Plus what the conversion cannot do. Free and private.',
    h1: 'JPG to PNG Converter',
    intro:
      'Converting a JPG to PNG freezes the picture as it is now, so you can edit and save it again and again without losing more detail. It is worth doing before you work on an image in several steps, or when a printer, app or form insists on PNG. It does not repair the picture: marks left by JPG compression stay, and the file gets bigger. Our 327 KB sample JPG became a 2.0 MB PNG that looks exactly the same.',
    steps: [
      'Add your JPG or JPEG pictures in the box above.',
      'Press Convert. The output is set to PNG.',
      'Save the PNG and use that copy for any further editing.',
    ],
    faqs: [
      {
        q: 'Will converting to PNG make my photo sharper?',
        a: 'No. Detail that the JPG threw away cannot be brought back by changing the format. If you have the original photo or design file, export the PNG from that instead.',
      },
      {
        q: 'Does the PNG get a transparent background?',
        a: 'Not by itself. PNG can hold transparency, but the converter keeps the background you had. To cut it out, use the Background Remover, which opens JPG files directly and saves a transparent PNG.',
      },
      {
        q: 'Is there a difference between JPG and JPEG?',
        a: 'No, they are the same format. Old versions of Windows allowed only three letters in a file ending, so .jpeg was shortened to .jpg. Both work here.',
      },
    ],
  },
  {
    path: '/webp-to-jpg',
    tool: 'converter',
    preset: { format: 'jpeg' },
    title: 'WEBP to JPG Converter: Open WEBP Images Anywhere',
    description:
      'Saved a picture and got a .webp file your program will not open? Convert WEBP to JPG in your browser, one file or many at once. Free, no upload.',
    h1: 'WEBP to JPG Converter',
    intro:
      'You save a picture from a website, and it arrives as a .webp file that your photo program, printer or upload form will not take. Websites like WEBP because it is light, but support outside the browser is still patchy. Your browser can already read it, so this page uses the browser itself to open the picture and save a normal JPG. Expect the JPG to be a bit larger: our sample went from 259 KB to 325 KB.',
    steps: [
      'Find the .webp file, usually in your Downloads folder, and drop it above. You can add several.',
      'Press Convert to make JPG copies.',
      'Download them. The .webp originals on your device are not changed.',
    ],
    faqs: [
      {
        q: 'Why did the picture save as WEBP in the first place?',
        a: 'Many sites send WEBP to any browser that can show it, even when the original upload was a JPG or PNG. “Save image as” simply keeps the file the site sent.',
      },
      {
        q: 'Can I just rename .webp to .jpg?',
        a: 'No. That changes the name but not what is inside. Some programs will open it anyway, and others will say the file is damaged. Converting it makes a real JPG.',
      },
      {
        q: 'What about WEBP files with transparency or animation?',
        a: 'Transparent areas turn white in a JPG, so choose PNG as the output if you need to keep them. For an animated WEBP you get a single still picture.',
      },
      {
        q: 'Does converting lose quality?',
        a: 'A little, because JPG compresses the picture again, but at 95% quality it is hard to see. Choose PNG as the output if you plan to edit the picture further.',
      },
    ],
  },
];

/**
 * Pages that were only a different number or file type on the same template.
 * The tool itself does the job, so the old addresses go there (dist/_redirects
 * for Cloudflare, <Navigate> in App.tsx for links inside the app).
 */
export const REDIRECTS: Record<string, string> = {
  '/compress-image-to-30kb': '/tool/compressor',
  '/compress-image-to-500kb': '/tool/compressor',
  '/compress-image-to-1mb': '/tool/compressor',
  '/jpg-to-webp': '/tool/converter',
  '/webp-to-png': '/tool/converter',
  '/png-to-webp': '/tool/converter',
};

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
      { q: 'My thumbnail is still over 2 MB.', a: 'Open the Image Compressor, pick the 1 MB target and drop the downloaded thumbnail in. It keeps the size and only reduces the file weight.' },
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
  ...COMPRESS,
  ...SIZES.map(sizeLanding),
  ...CONVERT,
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
