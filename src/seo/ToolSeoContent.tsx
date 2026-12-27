import { fmtLongDate } from './changelog';
import { Link } from 'react-router-dom';
import { LANDINGS, pageByPath, type PageSeo } from './content';
import type { Block } from './guides';
import { guideLinkFor, popularExcept } from './popular';
import { MODULES } from '@/lib/modules';
import { AdSlot } from '@/ads/AdSlot';
import { ShareBar } from '@/components/marketing/ShareBar';

const h2 = 'font-display text-xl font-bold text-slate-900 dark:text-white';
const chip =
  'inline-block rounded-full border border-slate-200 px-3 py-1 hover:border-brand-500 hover:text-brand-600 dark:border-white/10 dark:hover:text-brand-300';

function DetailBlock({ b }: { b: Block }) {
  switch (b.type) {
    case 'h2':
      return <h2 className={`${h2} !mt-10 first:!mt-0`}>{b.text}</h2>;
    case 'p':
      return <p>{b.text}</p>;
    case 'tip':
      return (
        <p className="border-l-2 border-brand-500 pl-4">
          <strong>Tip:</strong> {b.text}
        </p>
      );
    case 'ul':
      return (
        <ul className="list-disc space-y-2 pl-5">
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <caption className="pb-2 text-left text-xs text-slate-500 dark:text-slate-400">
              {b.caption}
            </caption>
            <thead>
              <tr className="border-b border-slate-300 dark:border-white/20">
                {b.head.map((c) => (
                  <th key={c} scope="col" className="py-2 pr-4 font-semibold text-slate-900 dark:text-white">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r) => (
                <tr key={r[0]} className="border-b border-slate-200 dark:border-white/10">
                  {r.map((c, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="py-2 pr-4 font-medium text-slate-900 dark:text-white">
                        {c}
                      </th>
                    ) : (
                      <td key={i} className="py-2 pr-4">
                        {c}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null; // figures and buttons are only used in guides
  }
}

/**
 * Visible, crawlable copy under each tool or landing page: what it is, how to
 * use it, FAQs and internal links. Gives every page unique text (needed both
 * for ranking and for AdSense approval — thin pages get rejected).
 */
export function SeoContent({ page, toolSlug }: { page: Pick<PageSeo, 'h1' | 'intro' | 'steps' | 'faqs' | 'details' | 'path' | 'checked'>; toolSlug: string }) {
  const related = MODULES.filter((m) => m.slug !== toolSlug).slice(0, 5);
  // Same-tool landings first (most relevant), then a few others.
  const tasks = [
    ...LANDINGS.filter((l) => l.tool === toolSlug),
    ...LANDINGS.filter((l) => l.tool !== toolSlug),
  ]
    .filter((l) => l.path !== page.path)
    .slice(0, 8);
  const isLanding = page.path !== `/tool/${toolSlug}`;
  const mainTool = MODULES.find((m) => m.slug === toolSlug);
  const guide = guideLinkFor(page.path);
  const popular = popularExcept(page.path);

  return (
    <section className="mx-auto mt-14 w-full max-w-4xl space-y-10 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
      <ShareBar title={page.h1} />

      <div>
        <h2 className={h2}>{isLanding ? `About this tool` : `About the ${page.h1}`}</h2>
        <p className="mt-3">{page.intro}</p>
        {page.checked && (
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Sizes last checked against the platform’s own help pages on{' '}
            <time dateTime={page.checked}>{fmtLongDate(page.checked)}</time>. Platforms change
            these now and then, so if something looks off, <Link className="underline" to="/contact">tell us</Link>.
          </p>
        )}
        {isLanding && mainTool && (
          <p className="mt-3">
            Need more control? Open the full{' '}
            <Link className="font-semibold text-brand-600 dark:text-brand-300" to={`/tool/${toolSlug}`}>
              {mainTool.title}
            </Link>
            .
          </p>
        )}
        {guide && (
          <p className="mt-3">
            Want the full details? Read our guide:{' '}
            <Link className="font-semibold text-brand-600 dark:text-brand-300" to={guide.href}>
              {guide.label}
            </Link>
            .
          </p>
        )}
      </div>

      {page.steps && (
        <div>
          <h2 className={h2}>How to use it</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            {page.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      )}

      {page.details && (
        <div className="space-y-4">
          {page.details.map((b, i) => (
            <DetailBlock key={i} b={b} />
          ))}
        </div>
      )}

      <AdSlot placement="inContent" className="!my-0" />

      {page.faqs && (
        <div>
          <h2 className={h2}>Frequently asked questions</h2>
          <dl className="mt-3 space-y-4">
            {page.faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-slate-900 dark:text-white">{f.q}</dt>
                <dd className="mt-1">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      <nav aria-label="Popular tasks">
        <h2 className={h2}>Popular tasks</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {tasks.map((l) => (
            <li key={l.path}>
              <Link to={l.path} className={chip}>
                {l.h1}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Popular guides and tools">
        <h2 className={h2}>Popular guides and tools</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {popular.map((l) => (
            <li key={l.href}>
              <Link to={l.href} className={chip}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <nav aria-label="Related tools">
        <h2 className={h2}>More free image tools</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {related.map((m) => (
            <li key={m.slug}>
              <Link to={`/tool/${m.slug}`} className={chip}>
                {m.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

export function ToolSeoContent({ slug }: { slug: string }) {
  const page = pageByPath(`/tool/${slug}`);
  if (page.noindex) return null;
  return <SeoContent page={page} toolSlug={slug} />;
}
