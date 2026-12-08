import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import { useParams } from 'react-router-dom';
import { ToolSeoContent } from '@/seo/ToolSeoContent';
import { NotFound } from '@/pages/NotFound';
import { AdSlot } from '@/ads/AdSlot';
import type { ToolPreset } from '@/seo/content';

// Each tool is its own chunk, so a visitor only downloads the tool they open.
// Landing pages reuse these with a preset (see src/seo/landings.ts).
export const TOOL_COMPONENTS: Record<string, LazyExoticComponent<ComponentType<ToolPreset>>> = {
  'background-remover': lazy(() => import('./BackgroundRemover').then((m) => ({ default: m.BackgroundRemover }))),
  'crop-resize': lazy(() => import('./CropResize').then((m) => ({ default: m.CropResize }))),
  compressor: lazy(() => import('./Compressor').then((m) => ({ default: m.Compressor }))),
  converter: lazy(() => import('./Converter').then((m) => ({ default: m.Converter }))),
  upscaler: lazy(() => import('./Upscaler').then((m) => ({ default: m.Upscaler }))),
  'background-editor': lazy(() => import('./BackgroundEditor').then((m) => ({ default: m.BackgroundEditor }))),
  watermark: lazy(() => import('./Watermark').then((m) => ({ default: m.Watermark }))),
  batch: lazy(() => import('./BatchProcessing').then((m) => ({ default: m.BatchProcessing }))),
  social: lazy(() => import('./SocialMedia').then((m) => ({ default: m.SocialMedia }))),
};

export function ToolRouter() {
  const { slug } = useParams();
  const Component = slug ? TOOL_COMPONENTS[slug] : undefined;
  if (!slug || !Component) return <NotFound />;
  return (
    <>
      <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
        <Component />
      </Suspense>
      {/* Below the workspace — never inside it, so users can't mis-click an ad. */}
      <AdSlot placement="afterTool" />
      <ToolSeoContent slug={slug} />
    </>
  );
}
