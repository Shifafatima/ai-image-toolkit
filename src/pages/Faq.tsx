import { PageShell } from '@/components/layout/PageShell';
import { pageByPath } from '@/seo/content';

/** Same list as the page’s FAQ schema and prerendered HTML. */
const QA = pageByPath('/faq').faqs ?? [];

export function Faq() {
  return (
    <PageShell title="FAQ" subtitle="Quick answers to the questions we get most.">
      <div className="divide-y divide-slate-200 dark:divide-white/10">
        {QA.map((item) => (
          <details key={item.q} className="group py-4 first:pt-0">
            <summary className="cursor-pointer list-none font-display font-bold text-slate-900 marker:hidden dark:text-white">
              {item.q}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </PageShell>
  );
}
