import {
  Scissors,
  Crop,
  Minimize2,
  Repeat,
  Sparkles,
  Image as ImageIcon,
  Stamp,
  Layers,
  Share2,
  LayoutDashboard,
  type LucideIcon,
} from 'lucide-react';

export interface ModuleDef {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  group: 'Core' | 'Studio' | 'Batch';
}

export const MODULES: ModuleDef[] = [
  {
    slug: 'background-remover',
    title: 'AI Background Remover',
    short: 'BG Remover',
    description: 'Erase backgrounds instantly with on-device AI. Transparent PNG output.',
    icon: Scissors,
    gradient: 'from-fuchsia-500 to-pink-500',
    group: 'Core',
  },
  {
    slug: 'crop-resize',
    title: 'Crop & Resize Studio',
    short: 'Crop & Resize',
    description: 'Free crop, preset ratios, social sizes and custom dimensions.',
    icon: Crop,
    gradient: 'from-brand-500 to-indigo-500',
    group: 'Core',
  },
  {
    slug: 'compressor',
    title: 'Image Compressor',
    short: 'Compressor',
    description: 'Shrink file size with a quality slider — see savings live.',
    icon: Minimize2,
    gradient: 'from-emerald-500 to-teal-500',
    group: 'Core',
  },
  {
    slug: 'converter',
    title: 'Image Converter',
    short: 'Converter',
    description: 'PNG, JPG and WEBP — single or batch conversion.',
    icon: Repeat,
    gradient: 'from-orange-500 to-amber-500',
    group: 'Core',
  },
  {
    slug: 'upscaler',
    title: 'AI Upscaler',
    short: 'Upscaler',
    description: '2x / 4x enhancement with sharpness controls.',
    icon: Sparkles,
    gradient: 'from-violet-500 to-purple-500',
    group: 'Studio',
  },
  {
    slug: 'background-editor',
    title: 'Background Editor',
    short: 'BG Editor',
    description: 'Replace with color, gradient, image or blur.',
    icon: ImageIcon,
    gradient: 'from-cyan-500 to-blue-500',
    group: 'Studio',
  },
  {
    slug: 'watermark',
    title: 'Watermark Tool',
    short: 'Watermark',
    description: 'Add text or logo watermarks with position & opacity.',
    icon: Stamp,
    gradient: 'from-rose-500 to-red-500',
    group: 'Studio',
  },
  {
    slug: 'batch',
    title: 'Batch Processing',
    short: 'Batch',
    description: 'Bulk operations across many images with ZIP download.',
    icon: Layers,
    gradient: 'from-sky-500 to-indigo-500',
    group: 'Batch',
  },
  {
    slug: 'social',
    title: 'Social Media Toolkit',
    short: 'Social Kit',
    description: 'One-click exports for every platform size.',
    icon: Share2,
    gradient: 'from-pink-500 to-fuchsia-500',
    group: 'Batch',
  },
];

export const DASHBOARD_ICON = LayoutDashboard;

export const moduleBySlug = (slug: string) => MODULES.find((m) => m.slug === slug);
