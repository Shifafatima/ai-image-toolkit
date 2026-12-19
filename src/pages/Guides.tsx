import { Fragment } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { GUIDES, guideBySlug, readMinutes, type Block, type Guide } from '@/seo/guides';
import { authorOf, type Author } from '@/seo/authors';
import { AdSlot } from '@/ads/AdSlot';
import { popularExcept } from '@/seo/popular';
import { NotFound } from './NotFound';

/*
 * Guides are styled as plain long-form reading pages (think Medium or a print
 * magazine): a serif body at a comfortable measure, a sans headline, a clear
 * byline and dates, and the sources each guide was checked against. The layout
 * drops the app's aurora/grid background on /guides (see .paper in index.css).
 */

const fmtDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });

const INK = 'text-[#242424] dark:text-neutral-100';
const MUTED = 'text-[#6b6b6b] dark:text-neutral-400';
const RULE = 'border-neutral-200 dark:border-white/10';

function Avatar({ author, size = 'sm' }: { author: Author; size?: 'sm' | 'lg' }) {
  const dim = size === 'lg' ? 'h-14 w-14 text-lg' : 'h-10 w-10 text-sm';
  return (
    <span
      aria-hidden
      className={`${dim} flex shrink-0 items-center justify-center rounded-full bg-[#242424] font-serif font-semibold text-white dark:bg-neutral-200 dark:text-[#121212]`}
    >
      {author.initials}
    </span>
  );
}

function Dateline({ g }: { g: Guide }) {
  return (
    <>
      {readMinutes(g)} min read <span aria-hidden>·</span>{' '}
      {g.updated !== g.published ? 'Updated ' : ''}
      <time dateTime={g.updated}>{fmtDate(g.updated)}</time>
    </>
  );
}

/** /guides — index of every article. */
export function Guides() {
  return (
    <div className="mx-auto w-full max-w-[720px]">
      <header className={`border-b pb-8 ${RULE}`}>
        <h1 className={`font-sans text-[34px] font-bold tracking-[-0.02em] sm:text-[42px] ${INK}`}>
          Image guides
        </h1>
        <p className={`mt-3 font-serif text-lg leading-relaxed ${MUTED}`}>
          Practical, in-depth guides on getting images right: file sizes, formats, product
          photos, printing, ID photos and website speed.
        </p>
      </header>
      <ul>
        {GUIDES.map((g) => (
          <li key={g.slug} className={`border-b ${RULE}`}>
            <Link to={`/guides/${g.slug}`} className="group block py-7">
              <span className={`text-[13px] font-medium ${MUTED}`}>{g.category}</span>
              <h2
                className={`mt-1.5 font-sans text-xl font-bold leading-snug tracking-[-0.01em] group-hover:underline sm:text-[22px] ${INK}`}
              >
                {g.h1}
              </h2>
              <p className={`mt-2 line-clamp-2 font-serif text-base leading-relaxed ${MUTED}`}>
                {g.description}
              </p>
              <p className={`mt-3 text-[13px] ${MUTED}`}>
                <Dateline g={g} />
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Lead photo: loads eagerly (it is the largest thing above the fold), credit underneath. */
function Cover({ c }: { c: NonNullable<Guide['cover']> }) {
  return (
    <figure className="mt-10">
      <img
        src={c.src}
        alt={c.alt}
        width={c.width}
        height={c.height}
        fetchPriority="high"
        className="h-auto w-full rounded-md object-cover"
      />
      {c.credit ? (
        <figcaption className={`mt-2 text-center font-sans text-[13px] ${MUTED}`}>
          Photo:{' '}
          {c.creditUrl ? (
            <a href={c.creditUrl} rel="noopener nofollow" target="_blank" className="hover:underline">
              {c.credit}
            </a>
          ) : (
            c.credit
          )}
        </figcaption>
      ) : null}
    </figure>
  );
}

function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case 'h2':
      return (
        <h2
          className={`!mt-12 font-sans text-[22px] font-bold leading-snug tracking-[-0.012em] sm:text-2xl ${INK}`}
        >
          {b.text}
        </h2>
      );
    case 'p':
      return <p>{b.text}</p>;
    case 'cta':
      return (
        <aside className="not-italic rounded-2xl border border-neutral-200 bg-neutral-50 p-5 font-sans dark:border-white/10 dark:bg-white/5 sm:p-6">
          <p className={`text-[16px] leading-relaxed sm:text-[17px] ${INK}`}>{b.text}</p>
          <Link
            to={b.href}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-[15px] font-semibold text-white transition hover:bg-brand-700"
          >
            {b.label} <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      );
    case 'tip':
      return (
        <blockquote className="border-l-[3px] border-[#242424] pl-5 italic dark:border-neutral-300">
          {b.text}
        </blockquote>
      );
    case 'ul':
      return (
        <ul className="list-disc space-y-3 pl-7 marker:text-[#242424] dark:marker:text-neutral-300">
          {b.items.map((i) => (
            <li key={i} className="pl-1">
              {i}
            </li>
          ))}
        </ul>
      );
    case 'ol':
      return (
        <ol className="list-decimal space-y-3 pl-7">
          {b.items.map((i) => (
            <li key={i} className="pl-1">
              {i}
            </li>
          ))}
        </ol>
      );
    case 'figure':
      return (
        <figure className="!my-10">
          <img
            src={b.src}
            alt={b.alt}
            width={b.width}
            height={b.height}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-md border border-[#e6e6e6] bg-white dark:border-neutral-700"
          />
          <figcaption className={`mt-3 text-center font-sans text-sm leading-snug ${MUTED}`}>
            {b.caption}
          </figcaption>
        </figure>
      );
    case 'table':
      return (
        <figure className="overflow-x-auto">
          <table className="w-full border-collapse text-left font-sans text-[15px] leading-snug">
            <caption className={`pb-3 text-left text-sm ${MUTED}`}>{b.caption}</caption>
            <thead>
              <tr className={`border-b-2 border-[#242424] dark:border-neutral-300`}>
                {b.head.map((h) => (
                  <th key={h} scope="col" className={`py-2 pr-4 font-semibold ${INK}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri} className={`border-b ${RULE}`}>
                  {r.map((c, ci) =>
                    ci === 0 ? (
                      <th key={ci} scope="row" className={`py-2.5 pr-4 font-medium ${INK}`}>
                        {c}
                      </th>
                    ) : (
                      <td key={ci} className="py-2.5 pr-4">
                        {c}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      );
  }
}

/**
 * Where in-article ads go: before a section heading (never mid-list or mid-table),
 * skipping the first section so the reader gets content before any ad. Two for
 * shorter guides, three when there are six or more later sections.
 * Together with the ad after the article, every guide gets at least three.
 */
function articleAdPositions(body: Block[]): Set<number> {
  const heads = body.flatMap((b, i) => (b.type === 'h2' && i > 0 ? [i] : []));
  if (heads.length === 0) return new Set();
  const want = Math.min(heads.length, heads.length >= 6 ? 3 : 2);
  // Evenly spaced from the second section on, stopping short of the last one so
  // the final in-article ad never sits right on top of the after-article ad.
  return new Set(
    Array.from({ length: want }, (_, k) => heads[Math.floor((k * heads.length) / want)]),
  );
}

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
  const adAt = articleAdPositions(g.body);
  const author = authorOf(g.author);

  return (
    <article className="mx-auto w-full max-w-[680px]">
      <nav aria-label="Breadcrumb" className={`mb-6 text-sm ${MUTED}`}>
        <Link to="/guides" className="hover:underline">
          Guides
        </Link>{' '}
        <span aria-hidden>/</span> {g.category}
      </nav>

      <header>
        <h1
          className={`font-sans text-[32px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[42px] ${INK}`}
        >
          {g.h1}
        </h1>
        <p className={`mt-4 font-serif text-[20px] leading-[1.5] sm:text-[22px] ${MUTED}`}>
          {g.description}
        </p>
        <div className="mt-8 flex items-center gap-3">
          <Avatar author={author} />
          <div className="text-[15px] leading-tight">
            <a href="#author" className={`font-medium hover:underline ${INK}`}>
              {author.name}
            </a>
            <p className={`mt-1 text-sm ${MUTED}`}>
              <Dateline g={g} />
            </p>
          </div>
        </div>
        <div className={`mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 border-y py-3 text-[13px] ${RULE} ${MUTED}`}>
          {g.updated !== g.published ? (
            <span>
              First published <time dateTime={g.published}>{fmtDate(g.published)}</time>
            </span>
          ) : null}
          {g.sources?.length ? (
            <a href="#sources" className="hover:underline">
              Checked against {g.sources.length} official source{g.sources.length > 1 ? 's' : ''}
            </a>
          ) : null}
          <Link to="/about" className="hover:underline">
            How we write our guides
          </Link>
        </div>
      </header>

      {g.cover ? <Cover c={g.cover} /> : null}

      <div
        className={`mt-10 space-y-7 font-serif text-[18px] leading-[1.65] sm:text-[20px] sm:leading-[1.6] ${INK} [&_p]:text-pretty`}
      >
        <p>{g.intro}</p>
        {g.body.map((b, i) => (
          <Fragment key={i}>
            {adAt.has(i) && <AdSlot placement="article" className="!my-12 font-sans" />}
            <BlockView b={b} />
          </Fragment>
        ))}

        {g.faqs?.length ? (
          <section>
            <h2 className={`!mt-12 font-sans text-[22px] font-bold tracking-[-0.012em] sm:text-2xl ${INK}`}>
              Frequently asked questions
            </h2>
            <dl className="mt-6 space-y-6">
              {g.faqs.map((f) => (
                <div key={f.q}>
                  <dt className={`font-sans text-[17px] font-semibold sm:text-lg ${INK}`}>{f.q}</dt>
                  <dd className="mt-2">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
      </div>

      <div className="mt-12">
        <Link
          to={g.toolHref ?? `/tool/${g.tool}`}
          className="inline-flex items-center gap-2 rounded-full bg-[#242424] px-5 py-2.5 font-sans text-[15px] font-medium text-white transition hover:bg-black dark:bg-neutral-100 dark:text-[#121212] dark:hover:bg-white"
        >
          {g.toolLabel} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {g.sources?.length ? (
        <section id="sources" className={`mt-12 scroll-mt-24 border-t pt-8 ${RULE}`}>
          <h2 className={`font-sans text-base font-bold ${INK}`}>Sources</h2>
          <ol className={`mt-3 list-decimal space-y-2 pl-5 font-sans text-[15px] ${MUTED}`}>
            {g.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline decoration-neutral-300 underline-offset-2 hover:text-[#242424] dark:decoration-neutral-600 dark:hover:text-white"
                >
                  {s.title} <ExternalLink aria-hidden className="h-3.5 w-3.5" />
                </a>
              </li>
            ))}
          </ol>
          <p className={`mt-4 font-sans text-[13px] ${MUTED}`}>
            Specs change. We re-check these sources when we update a guide; the date at the top
            shows the last review.
          </p>
        </section>
      ) : null}

      <AdSlot placement="article" className="font-sans" />

      <section id="author" className={`mt-4 scroll-mt-24 border-t pt-8 ${RULE}`}>
        <div className="flex gap-4">
          <Avatar author={author} size="lg" />
          <div>
            <h2 className={`font-sans text-lg font-bold ${INK}`}>Written by {author.name}</h2>
            <p className={`mt-1 font-serif text-base leading-relaxed ${MUTED}`}>{author.bio}</p>
            {author.linkedin ? (
              <a
                href={author.linkedin}
                target="_blank"
                rel="noopener"
                aria-label={`${author.name} on LinkedIn`}
                className={`mt-1 inline-block font-sans text-sm underline underline-offset-2 ${MUTED}`}
              >
                LinkedIn
              </a>
            ) : null}
          </div>
        </div>
        <p className={`mt-5 font-serif text-base leading-relaxed ${MUTED}`}>
          Found something out of date?{' '}
          <Link to="/contact" className="underline underline-offset-2 hover:text-[#242424] dark:hover:text-white">
            Tell us
          </Link>
          .
        </p>
      </section>

      <nav aria-label="Popular guides and tools" className={`mt-12 border-t pt-8 ${RULE}`}>
        <h2 className={`font-sans text-base font-bold ${INK}`}>Popular guides and tools</h2>
        <ul className="mt-4 flex flex-wrap gap-2 font-sans text-[14px]">
          {popularExcept(`/guides/${g.slug}`).map((l) => (
            <li key={l.href}>
              <Link
                to={l.href}
                className={`inline-block rounded-full border px-3 py-1 hover:border-neutral-500 ${RULE} ${MUTED} hover:text-[#242424] dark:hover:text-white`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <section className={`mt-12 border-t pt-8 ${RULE}`}>
        <h2 className={`font-sans text-base font-bold ${INK}`}>More from Lumacut</h2>
        <ul>
          {related.map((r) => (
            <li key={r.slug} className={`border-b last:border-0 ${RULE}`}>
              <Link to={`/guides/${r.slug}`} className="group block py-5">
                <span className={`font-sans text-lg font-bold leading-snug group-hover:underline ${INK}`}>
                  {r.h1}
                </span>
                <span className={`mt-1 block font-sans text-[13px] ${MUTED}`}>
                  <Dateline g={r} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
