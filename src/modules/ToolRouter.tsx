import { Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import { lazyWithRetry } from '@/lib/lazyWithRetry';
import { ChunkErrorBoundary } from '@/components/layout/ChunkErrorBoundary';
import { useParams } from 'react-router-dom';
import { ToolSeoContent } from '@/seo/ToolSeoContent';
import { NotFound } from '@/pages/NotFound';
import { AdSlot } from '@/ads/AdSlot';
import type { ToolPreset } from '@/seo/content';

// Each tool is its own chunk, so a visitor only downloads the tool they open.
// Landing pages reuse these with a preset (see src/seo/landings.ts).
export const TOOL_COMPONENTS: Record<string, LazyExoticComponent<ComponentType<ToolPreset>>> = {
  'background-remover': lazyWithRetry(() => import('./BackgroundRemover').then((m) => ({ default: m.BackgroundRemover }))),
  'crop-resize': lazyWithRetry(() => import('./CropResize').then((m) => ({ default: m.CropResize }))),
  compressor: lazyWithRetry(() => import('./Compressor').then((m) => ({ default: m.Compressor }))),
  converter: lazyWithRetry(() => import('./Converter').then((m) => ({ default: m.Converter }))),
  upscaler: lazyWithRetry(() => import('./Upscaler').then((m) => ({ default: m.Upscaler }))),
  'background-editor': lazyWithRetry(() => import('./BackgroundEditor').then((m) => ({ default: m.BackgroundEditor }))),
  watermark: lazyWithRetry(() => import('./Watermark').then((m) => ({ default: m.Watermark }))),
  batch: lazyWithRetry(() => import('./BatchProcessing').then((m) => ({ default: m.BatchProcessing }))),
  social: lazyWithRetry(() => import('./SocialMedia').then((m) => ({ default: m.SocialMedia }))),
};

export function ToolRouter() {
  const { slug } = useParams();
  const Component = slug ? TOOL_COMPONENTS[slug] : undefined;
  if (!slug || !Component) return <NotFound />;
  return (
    <>
      {/* key: a failed tool doesn't keep its error screen when you switch tools. */}
      <ChunkErrorBoundary key={slug}>
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Component />
        </Suspense>
      </ChunkErrorBoundary>
      {/* Below the workspace — never inside it, so users can't mis-click an ad. */}
      <AdSlot placement="afterTool" />
      <ToolSeoContent slug={slug} />
    </>
  );
}
