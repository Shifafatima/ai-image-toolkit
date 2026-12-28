import type { ComponentType, LazyExoticComponent } from 'react';
import { lazyWithRetry } from '@/lib/lazyWithRetry';
import { ChunkErrorBoundary } from '@/components/layout/ChunkErrorBoundary';
import { useParams } from 'react-router-dom';
import { ToolSeoContent } from '@/seo/ToolSeoContent';
import { NotFound } from '@/pages/NotFound';
import { AdSlot } from '@/ads/AdSlot';
import type { ToolPreset } from '@/seo/content';
import { TOOL_LOADERS } from './toolLoaders';

// Landing pages reuse these with a preset (see src/seo/landings.ts).
export const TOOL_COMPONENTS: Record<string, LazyExoticComponent<ComponentType<ToolPreset>>> =
  Object.fromEntries(Object.entries(TOOL_LOADERS).map(([slug, load]) => [slug, lazyWithRetry(load)]));

export function ToolRouter() {
  const { slug } = useParams();
  const Component = slug ? TOOL_COMPONENTS[slug] : undefined;
  if (!slug || !Component) return <NotFound />;
  return (
    <>
      {/* key: a failed tool doesn't keep its error screen when you switch tools. */}
      <ChunkErrorBoundary key={slug}>
        <Component />
      </ChunkErrorBoundary>
      {/* Below the workspace — never inside it, so users can't mis-click an ad. */}
      <AdSlot placement="afterTool" />
      <ToolSeoContent slug={slug} />
    </>
  );
}
