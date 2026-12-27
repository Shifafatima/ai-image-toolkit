import { Suspense } from 'react';
import { pageByPath, type PageSeo } from '@/seo/content';
import { TOOL_COMPONENTS } from '@/modules/ToolRouter';
import { ToolHeadingContext } from '@/components/layout/ToolHeading';
import { SeoContent } from '@/seo/ToolSeoContent';
import { AdSlot } from '@/ads/AdSlot';
import { NotFound } from './NotFound';

/** An intent landing page: a tool with a preset + the page's own H1, copy and FAQs. */
export function LandingPage({ page }: { page: PageSeo }) {
  const Tool = page.tool ? TOOL_COMPONENTS[page.tool] : undefined;
  if (!Tool || !page.tool) return <NotFound />;
  return (
    <ToolHeadingContext.Provider value={{ title: page.h1, description: page.description }}>
      <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
        <Tool {...page.preset} />
      </Suspense>
      <AdSlot placement="afterTool" />
      <SeoContent page={pageByPath(page.path)} toolSlug={page.tool} />
    </ToolHeadingContext.Provider>
  );
}
