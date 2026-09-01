import type { AspectPreset, SocialPreset } from '@/types';

export const ASPECT_PRESETS: AspectPreset[] = [
  { label: 'Free', ratio: null },
  { label: '1:1 Square', ratio: 1 },
  { label: '4:3', ratio: 4 / 3 },
  { label: '3:2', ratio: 3 / 2 },
  { label: '16:9', ratio: 16 / 9 },
  { label: '9:16 Portrait', ratio: 9 / 16 },
  { label: '2:3', ratio: 2 / 3 },
  { label: '21:9 Cinematic', ratio: 21 / 9 },
];

export const SOCIAL_PRESETS: SocialPreset[] = [
  {
    label: 'Instagram Post',
    platform: 'Instagram',
    width: 1080,
    height: 1080,
    description: 'Square 1:1 feed post',
  },
  {
    label: 'Instagram Story',
    platform: 'Instagram',
    width: 1080,
    height: 1920,
    description: 'Vertical 9:16 story',
  },
  {
    label: 'Instagram Portrait',
    platform: 'Instagram',
    width: 1080,
    height: 1350,
    description: '4:5 portrait feed',
  },
  {
    label: 'YouTube Thumbnail',
    platform: 'YouTube',
    width: 1280,
    height: 720,
    description: '16:9 thumbnail',
  },
  {
    label: 'LinkedIn Banner',
    platform: 'LinkedIn',
    width: 1584,
    height: 396,
    description: 'Profile cover banner',
  },
  {
    label: 'Facebook Cover',
    platform: 'Facebook',
    width: 1640,
    height: 924,
    description: 'Page cover photo',
  },
  {
    label: 'TikTok Cover',
    platform: 'TikTok',
    width: 1080,
    height: 1920,
    description: 'Vertical 9:16 cover',
  },
  {
    label: 'Twitter / X Header',
    platform: 'Twitter',
    width: 1500,
    height: 500,
    description: 'Profile header',
  },
];

export const GRADIENT_PRESETS: { name: string; from: string; to: string }[] = [
  { name: 'Indigo', from: '#6366f1', to: '#06b6d4' },
  { name: 'Sunset', from: '#f97316', to: '#db2777' },
  { name: 'Mint', from: '#10b981', to: '#3b82f6' },
  { name: 'Violet', from: '#8b5cf6', to: '#ec4899' },
  { name: 'Slate', from: '#0f172a', to: '#334155' },
  { name: 'Gold', from: '#f59e0b', to: '#ef4444' },
];

export const SOLID_COLORS = [
  '#ffffff',
  '#000000',
  '#f1f5f9',
  '#6366f1',
  '#06b6d4',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#ec4899',
  '#8b5cf6',
];

/**
 * The swatch grid offered after a cutout is made. Wider than SOLID_COLORS —
 * this one is browsed visually, so it walks the hue wheel at a few lightnesses
 * rather than listing only the brand palette.
 */
export const BG_SWATCHES = [
  '#ffffff',
  '#f1f5f9',
  '#94a3b8',
  '#ef4444',
  '#ec4899',
  '#a21caf',
  '#7c3aed',
  '#4f46e5',
  '#3b82f6',
  '#0ea5e9',
  '#06b6d4',
  '#0d9488',
  '#22c55e',
  '#84cc16',
  '#d9f99d',
  '#facc15',
  '#f59e0b',
  '#f97316',
  '#78350f',
  '#1e293b',
  '#000000',
];
