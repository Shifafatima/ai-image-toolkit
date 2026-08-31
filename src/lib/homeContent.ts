import {
  Cpu,
  Download,
  Gauge,
  ImageDown,
  Layers,
  MousePointerClick,
  ShieldCheck,
  Sparkles,
  UploadCloud,
  WifiOff,
  type LucideIcon,
} from 'lucide-react';
import type { SceneId } from '@/components/home/showcaseArt';

interface Item {
  icon: LucideIcon;
  title: string;
  body: string;
}

/** "How to remove a background" — the three steps shown under the hero. */
export const STEPS: Item[] = [
  {
    icon: UploadCloud,
    title: '1. Upload your image',
    body: 'Drag a JPG, PNG or WEBP into the box above, or click to browse. Nothing is sent anywhere — the file is read straight into this tab.',
  },
  {
    icon: Sparkles,
    title: '2. Let the AI cut it out',
    body: 'A segmentation model runs on your own CPU or GPU, separates the subject from the backdrop and cleans up colour bleed along the edge.',
  },
  {
    icon: Download,
    title: '3. Download or keep editing',
    body: 'Save a transparent PNG or WEBP, brush the mask by hand in the refine view, or drop a new background in behind it.',
  },
];

/**
 * What people actually cut out. Each entry renders as a before/after card whose
 * background wipes away on hover — see <ShowcaseCard> and showcaseArt.tsx.
 * `wide` cards take two grid columns and put the picture beside the copy.
 */
export interface UseCase {
  scene: SceneId;
  title: string;
  body: string;
  wide?: boolean;
  /**
   * Optional real photo pair to use instead of the illustration — the same shot
   * with and without its background. See public/showcase/README.md. If either
   * file is missing the card silently falls back to the illustration.
   */
  before?: string;
  after?: string;
}

export const USE_CASES: UseCase[] = [
  {
    scene: 'people',
    title: 'People & portraits',
    body: 'Headshots for a CV, a team page or an ID photo. Hair and shoulders keep a natural edge instead of the cardboard cut-out look, and the refine brush is there for the strands the model misses.',
    wide: true,
    before: '/images/person-before.png',
    after: '/images/person-after.png',
  },
  {
    scene: 'product',
    title: 'Products & e-commerce',
    body: 'Put every listing on the same clean backdrop so a catalogue looks like one shoot.',
    before: '/images/products-before.png',
    after: '/images/products-after.png',
  },
  {
    scene: 'car',
    title: 'Cars & vehicles',
    body: 'Lift a car off a messy forecourt and drop it onto a studio gradient.',
    before: '/images/vehicle-before.png',
    after: '/images/vehicle-after.png',
  },
  {
    scene: 'pet',
    title: 'Animals & pets',
    body: 'Fur is the hard case. Switch to Best quality and brush back the whiskers.',
    before: '/images/pets-before.png',
    after: '/images/pets-after.png',
  },
  {
    scene: 'graphics',
    title: 'Graphics & logos',
    body: 'Strip the white box behind a scanned logo and get true transparency.',
    before: '/images/logos-before.png',
    after: '/images/logos-after.png',
  },
];

/** Why this tool rather than an upload-based service. */
export const FEATURES: Item[] = [
  {
    icon: Gauge,
    title: 'Free, no account, no credits',
    body: 'No sign-up, no watermark, no per-image charge and no daily cap. Run it as many times as your machine will allow.',
  },
  {
    icon: Cpu,
    title: 'WebGPU when you have it',
    body: 'The model runs on the GPU where the browser supports it and falls back to WebAssembly everywhere else. Pick Fast, Balanced or Best per image.',
  },
  {
    icon: MousePointerClick,
    title: 'Fix what the model misses',
    body: 'No cutout is perfect. Erase and restore parts of the mask by hand with an adjustable brush, then export.',
  },
  {
    icon: WifiOff,
    title: 'Works offline after the first run',
    body: 'The model is cached the first time you use it. After that the tool keeps working on a plane or a bad connection.',
  },
  {
    icon: Layers,
    title: 'Part of a full toolkit',
    body: 'Crop, compress, convert, upscale, watermark and export social sizes — the cutout flows straight into the next tool.',
  },
];

export const STATS = [
  { icon: ShieldCheck, label: 'Privacy', value: '100% on-device' },
  { icon: ImageDown, label: 'Output', value: 'Transparent PNG' },
  { icon: Cpu, label: 'Engine', value: 'WebGPU + WASM' },
  { icon: Gauge, label: 'Cost', value: 'Free & unlimited' },
];

export const TESTIMONIALS = [
  {
    quote:
      'I run every product shot through this before it goes on the store. Same clean backdrop across the whole catalogue, and I am not uploading unreleased products to someone else’s server.',
    name: 'Marta L.',
    role: 'Shopify store owner',
  },
  {
    quote:
      'The refine brush is what sold me. The model gets 95% of the way there and I spend twenty seconds fixing the hair instead of half an hour in Photoshop.',
    name: 'Dan R.',
    role: 'Freelance designer',
  },
  {
    quote:
      'Our HR team cuts out staff headshots for the intranet. Nothing leaves the laptop, so legal stopped asking questions.',
    name: 'Priya S.',
    role: 'Internal comms lead',
  },
];

export const FAQS = [
  {
    q: 'Is the background remover really free?',
    a: 'Yes. There is no account, no credit system and no watermark on the output. All the computation happens on your own machine, so there is no per-image cost to pass on.',
  },
  {
    q: 'Do my images get uploaded anywhere?',
    a: 'No. The file is read locally with the browser File API and processed in this tab. The only thing downloaded from the network is the AI model itself, once, and it is then cached for reuse.',
  },
  {
    q: 'What image formats can I use?',
    a: 'JPG, PNG and WEBP go in; PNG and WEBP with real alpha transparency come out. Very large files still work, they simply take longer on slower hardware.',
  },
  {
    q: 'Why is the first run slower than the rest?',
    a: 'The first run downloads the segmentation model (roughly 44–176 MB depending on the quality you pick) and warms up the inference backend. Every run after that reuses the cached model and starts immediately.',
  },
  {
    q: 'The edge is not perfect on hair or fur. What can I do?',
    a: 'Switch the mask quality to Best, try the Clean or Sharp edge preset, then open Refine cutout and brush the mask back in where it was cut too far. Fine strands are the hardest case for any automatic tool.',
  },
  {
    q: 'Can I replace the background instead of deleting it?',
    a: 'Yes — the Background Editor puts a solid colour, gradient, blur or your own image behind the cutout, and exports the composite.',
  },
  {
    q: 'Can I process a whole folder at once?',
    a: 'Batch Processing takes many images, runs the same operation across all of them and hands back a single ZIP.',
  },
];
