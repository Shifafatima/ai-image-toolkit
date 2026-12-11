import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { GUIDES, GUIDE_AUTHOR, guideBySlug, readMinutes, type Block } from '@/seo/guides';
import { AdSlot } from '@/ads/AdSlot';
import { NotFound } from './NotFound';

const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

/** /guides — index of every article. */
export function Guides() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Image guides
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          Practical, in-depth guides on getting images right — file sizes, formats, product
          photos, resizing, upscaling, watermarks and website speed. Written by {GUIDE_AUTHOR}.
        </p>
      </header>
      <div className="grid gap-5 sm:grid-cols-2">
        {GUIDES.map((g) => (
          <Link
            key={g.slug}
            to={`/guides/${g.slug}`}
            className="glass group flex flex-col p-6 transition hover:-translate-y-0.5"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
              {g.category}
            </span>
            <h2 className="mt-2 font-display text-lg font-bold leading-snug text-slate-900 dark:text-white">
              {g.h1}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {g.description}
            </p>
            <span className="mt-4 flex items-center gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {readMinutes(g)} min read
              </span>
              <time dateTime={g.updated}>{fmtDate(g.updated)}</time>
              <ArrowRight className="ml-auto h-4 w-4 text-brand-500 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'h2':
      return (
        <h2 className="pt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
          {b.text}
        </h2>
      );
    case 'p':
      return <p>{b.text}</p>;
    case 'tip':
      return (
        <p className="rounded-xl border border-brand-500/20 bg-brand-500/5 p-4 text-slate-700 dark:text-slate-200">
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
    case 'ol':
      return (
        <ol className="list-decimal space-y-2 pl-5">
          {b.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-white/10">
          <table className="w-full text-left text-sm">
            <caption className="px-4 pt-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
              {b.caption}
            </caption>
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10">
                {b.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-2 font-semibold text-slate-900 dark:text-white">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri} className="border-b border-slate-100 last:border-0 dark:border-white/5">
                  {r.map((c, ci) =>
                    ci === 0 ? (
                      <th key={ci} scope="row" className="px-4 py-2 font-medium text-slate-800 dark:text-slate-100">
                        {c}
                      </th>
                    ) : (
                      <td key={ci} className="px-4 py-2">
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
  }
}

/** /guides/:slug — one article. */
export function GuidePage() {
  const { slug = '' } = useParams();
  const g = guideBySlug(slug);
  if (!g) return <NotFound />;
  // Same-topic guides first, then the rest — keeps readers moving through the site.
  const others = GUIDES.filter((x) => x.slug !== g.slug);
  const related = [
    ...others.filter((x) => x.category === g.category),
    ...others.filter((x) => x.category !== g.category),
  ].slice(0, 3);
  const half = Math.ceil(g.body.length / 2);
  // Put the in-content ad at a section boundary near the middle, never mid-list.
  const adAt = g.body.findIndex((b, i) => i >= half && b.type === 'h2');

  return (
    <article className="mx-auto w-full max-w-3xl">
      <nav aria-label="Breadcrumb" className="mb-4 text-xs text-slate-400">
        <Link to="/" className="hover:text-slate-700 dark:hover:text-white">Home</Link> /{' '}
        <Link to="/guides" className="hover:text-slate-700 dark:hover:text-white">Guides</Link>
      </nav>
      <header className="mb-8">
        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-300">
          {g.category}
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {g.h1}
        </h1>
        <p className="mt-3 flex flex-wrap gap-x-3 text-xs text-slate-400">
          <span>By {GUIDE_AUTHOR}</span>
          <span>
            Updated <time dateTime={g.updated}>{fmtDate(g.updated)}</time>
          </span>
          <span>{readMinutes(g)} min read</span>
        </p>
      </header>

      <div className="glass space-y-4 p-6 text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:p-8">
        <p className="text-base font-medium text-slate-800 dark:text-slate-100">{g.intro}</p>
        {g.body.map((b, i) => (
          <div key={i}>
            {i === adAt && <AdSlot placement="inContent" />}
            <BlockView b={b} />
          </div>
        ))}
        {g.faqs?.length ? (
          <section className="pt-4">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Frequently asked questions
            </h2>
            <dl className="mt-3 space-y-4">
              {g.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold text-slate-900 dark:text-white">{f.q}</dt>
                  <dd className="mt-1">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
        <div className="pt-4">
          <Link to={`/tool/${g.tool}`} className="btn-primary inline-flex items-center gap-2">
            <BookOpen className="h-4 w-4" /> {g.toolLabel}
          </Link>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          More guides
        </h2>
        <ul className="mt-3 space-y-2">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                to={`/guides/${r.slug}`}
                className="text-sm font-semibold text-brand-600 hover:underline dark:text-brand-300"
              >
                {r.h1}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
