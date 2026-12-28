import { Navigate, useLocation } from 'react-router-dom';
import { LANDINGS, REDIRECTS, pageByPath, type PageSeo } from '@/seo/content';
import { TOOL_LOADERS } from '@/modules/toolLoaders';
import { TOOL_COMPONENTS } from '@/modules/ToolRouter';
import { ToolHeadingContext } from '@/components/layout/ToolHeading';
import { SeoContent } from '@/seo/ToolSeoContent';
import { AdSlot } from '@/ads/AdSlot';
import { NotFound } from './NotFound';

/** An intent landing page: a tool with a preset + the page's own H1, copy and FAQs. */
function LandingPage({ page }: { page: PageSeo }) {
  const Tool = page.tool ? TOOL_COMPONENTS[page.tool] : undefined;
  if (!Tool || !page.tool) return <NotFound />;
  return (
    <ToolHeadingContext.Provider value={{ title: page.h1, description: page.description }}>
      <Tool {...page.preset} />
      <AdSlot placement="afterTool" />
      <SeoContent page={pageByPath(page.path)} toolSlug={page.tool} />
    </ToolHeadingContext.Provider>
  );
}

const trim = (path: string) => path.replace(/\/+$/, '') || '/';
const landingAt = (path: string) => LANDINGS.find((p) => p.path === trim(path));

/** Every address without a route of its own: a landing page, an old link, or not found. */
export function LandingRoute() {
  const { pathname } = useLocation();
  const page = landingAt(pathname);
  if (page) return <LandingPage page={page} />;
  const to = REDIRECTS[trim(pathname)];
  return to ? <Navigate to={to} replace /> : <NotFound />;
}

/** Fetches the tool a landing page embeds. */
export async function preloadLanding(path: string) {
  const tool = landingAt(path)?.tool;
  if (tool) await TOOL_LOADERS[tool]?.();
}
