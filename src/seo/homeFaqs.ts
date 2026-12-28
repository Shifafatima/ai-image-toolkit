/**
 * The home page's questions, on their own so the first load doesn't pull in the
 * whole of content.ts. Node-safe (read by content.ts at build time).
 */
export const HOME_FAQS: { q: string; a: string }[] = [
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
