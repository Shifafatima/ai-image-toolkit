/**
 * What's new: a plain record of real changes to the site, newest first.
 * Taken from the project's commit history. Add an entry when something
 * visitors would notice ships. Node-safe (read by vite-plugin-seo.ts).
 */
export interface ChangeEntry {
  date: string; // YYYY-MM-DD
  items: string[];
}

export const CHANGELOG: ChangeEntry[] = [
  {
    date: '2026-12-29',
    items: [
      'Five new guides: HEIC to JPG, transparent backgrounds that turn black, eBay photo rules, Canadian passport photos and favicon sizes.',
      'The home page now appears at once instead of waiting behind a spinner, and its pictures are much smaller.',
      'Each page downloads only the code it needs.',
    ],
  },
  {
    date: '2026-12-28',
    items: [
      'Three new guides: photo print sizes in pixels, removing the location from photos, and UK passport photo rules.',
      'Crop & Resize now works with a finger on phones and tablets, and you can type the exact output size.',
      'Every tool page now explains what the tool really does, with file sizes we measured and the cases it handles badly.',
      'Corrections: the upscaler uses resampling and sharpening, not AI, and we no longer say otherwise. We also removed old notes about quality levels and offline use that did not match the tools.',
      'Batch Processing no longer enlarges pictures that are narrower than the maximum width, and compresses each picture only once.',
      'WEBP files saved by the compressor, crop and batch tools now keep their transparency.',
    ],
  },
  {
    date: '2026-12-20',
    items: [
      'Rewrote the pages for 20, 50, 100 and 200 KB, PNG to JPG, JPG to PNG and WEBP to JPG, with results we measured in our own tools.',
      'Merged six near-identical pages into the compressor and converter. Old links still work.',
    ],
  },
  {
    date: '2026-12-12',
    items: [
      'A calmer look: one green colour instead of purple-to-blue gradients, a scissors logo, and plainer wording across the site.',
      'Size pages (YouTube, Instagram, LinkedIn, X, Etsy, passport) now say when we last checked the sizes against the platform’s own help pages.',
      'New size pages: YouTube thumbnail, Instagram post and story, LinkedIn banner, X header, Etsy listing photo and the US 2x2 passport photo.',
      'New file-size targets for the compressor, and a PNG to WEBP converter page.',
      'Guides: 12 long articles, from file sizes and formats to Etsy photos, Cricut print then cut, sublimation, photo Christmas cards and US passport photos. Each has its own diagram and a list of the sources we used.',
      'A fuller About page.',
      'Fixed three files the site asked for but could not find, including the browser tab icon.',
    ],
  },
  {
    date: '2026-12-08',
    items: [
      'The site got its name, Lumacut, and moved to lumacuttools.com.',
      'Pages for common jobs, such as compressing a photo to 50 KB or turning a product photo white, each with the right tool already set up.',
      'A contact address: support@lumacuttools.com.',
    ],
  },
  {
    date: '2026-08-31',
    items: ['A feedback form on the home page, so you can tell us what is broken or missing.'],
  },
  {
    date: '2026-08-06',
    items: [
      'First version: background remover, crop and resize, compressor, converter, upscaler, background editor, watermark, batch processing and social media sizes. All of them run in your browser.',
    ],
  },
];

/** The day the platform size pages were last checked against each platform's help pages. */
export const SIZES_CHECKED = '2026-12-12';

export function fmtLongDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return `${d} ${months[m - 1]} ${y}`;
}
