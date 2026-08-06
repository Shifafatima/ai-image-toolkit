export type ImageFormat = 'png' | 'jpeg' | 'webp';

export interface LoadedImage {
  id: string;
  file: File;
  name: string;
  /** Object URL for the original file. */
  url: string;
  width: number;
  height: number;
  size: number;
  type: string;
}

export interface ProcessedResult {
  blob: Blob;
  url: string;
  width: number;
  height: number;
  size: number;
  format: ImageFormat;
  name: string;
}

export interface AspectPreset {
  label: string;
  ratio: number | null; // null = free
  icon?: string;
}

export interface SocialPreset {
  label: string;
  platform: string;
  width: number;
  height: number;
  description: string;
}

export interface Crop {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type WatermarkPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'center-left'
  | 'center'
  | 'center-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export type BackgroundMode = 'color' | 'gradient' | 'image' | 'blur';
