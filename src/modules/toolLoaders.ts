import type { ComponentType } from 'react';
import type { ToolPreset } from '@/seo/content';

type Loader = () => Promise<{ default: ComponentType<ToolPreset> }>;

/** Each tool is its own chunk, so a visitor only downloads the tool they open. */
export const TOOL_LOADERS: Record<string, Loader> = {
  'background-remover': () => import('./BackgroundRemover').then((m) => ({ default: m.BackgroundRemover })),
  'crop-resize': () => import('./CropResize').then((m) => ({ default: m.CropResize })),
  compressor: () => import('./Compressor').then((m) => ({ default: m.Compressor })),
  converter: () => import('./Converter').then((m) => ({ default: m.Converter })),
  upscaler: () => import('./Upscaler').then((m) => ({ default: m.Upscaler })),
  'background-editor': () => import('./BackgroundEditor').then((m) => ({ default: m.BackgroundEditor })),
  watermark: () => import('./Watermark').then((m) => ({ default: m.Watermark })),
  batch: () => import('./BatchProcessing').then((m) => ({ default: m.BatchProcessing })),
  social: () => import('./SocialMedia').then((m) => ({ default: m.SocialMedia })),
};
