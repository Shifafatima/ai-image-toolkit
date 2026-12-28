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
import { HOME_FAQS } from '@/seo/homeFaqs';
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
    body: 'Drag a JPG, PNG or WEBP into the box above, or click to browse. Nothing is sent anywhere: the file is read straight into this tab.',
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
    before: '/images/person-before.webp',
    after: '/images/person-after.webp',
  },
  {
    scene: 'product',
    title: 'Products & e-commerce',
    body: 'Put every listing on the same clean backdrop so a catalogue looks like one shoot.',
    before: '/images/products-before.webp',
    after: '/images/products-after.webp',
  },
  {
    scene: 'car',
    title: 'Cars & vehicles',
    body: 'Lift a car off a messy forecourt and drop it onto a studio gradient.',
    before: '/images/vehicle-before.webp',
    after: '/images/vehicle-after.webp',
  },
  {
    scene: 'pet',
    title: 'Animals & pets',
    body: 'Fur is the hard case. Keep the Clean edge setting and brush back the whiskers.',
    before: '/images/pets-before.webp',
    after: '/images/pets-after.webp',
  },
  {
    scene: 'graphics',
    title: 'Graphics & logos',
    body: 'Strip the white box behind a scanned logo and get true transparency.',
    before: '/images/logos-before.webp',
    after: '/images/logos-after.webp',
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
    body: 'The model runs on the GPU where the browser supports it and falls back to WebAssembly everywhere else. You do not have to choose anything.',
  },
  {
    icon: MousePointerClick,
    title: 'Fix what the model misses',
    body: 'No cutout is perfect. Erase and restore parts of the mask by hand with an adjustable brush, then export.',
  },
  {
    icon: WifiOff,
    title: 'One download, then it is yours',
    body: 'The AI model is about 87 MB and downloads the first time you use it. Your browser keeps a copy, so the next photo starts without the wait.',
  },
  {
    icon: Layers,
    title: 'Part of a full toolkit',
    body: 'Crop, compress, convert, upscale, watermark and export social sizes. Save the cutout and open it in the next tool.',
  },
];

export const STATS = [
  { icon: ShieldCheck, label: 'Privacy', value: '100% on-device' },
  { icon: ImageDown, label: 'Output', value: 'Transparent PNG' },
  { icon: Cpu, label: 'Engine', value: 'WebGPU + WASM' },
  { icon: Gauge, label: 'Cost', value: 'Free & unlimited' },
];

/** Same list as the page’s FAQ schema and prerendered HTML. */
export const FAQS = HOME_FAQS;
