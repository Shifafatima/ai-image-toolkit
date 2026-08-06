import { PageShell } from '@/components/layout/PageShell';

const QA = [
  {
    q: 'Are my images uploaded anywhere?',
    a: 'No. Every tool runs in your browser. Your files stay on your device from open to export.',
  },
  {
    q: 'Do I need an account?',
    a: 'No sign-up, no email, no limits on how many images you process.',
  },
  {
    q: 'Is there a file size limit?',
    a: "Only whatever your device can hold in memory. Very large images may be slower on phones.",
  },
  {
    q: 'Why is the first AI run slow?',
    a: 'The model file downloads once on first use, then stays cached. Later runs start instantly.',
  },
  {
    q: 'Which formats can I export?',
    a: 'PNG, JPG and WEBP. Background removal exports transparent PNG by default.',
  },
  {
    q: 'Can I process many images at once?',
    a: 'Yes — the Batch tool applies an operation across a whole set and gives you one ZIP back.',
  },
  {
    q: 'Does it work offline?',
    a: 'Once the page and any model you need are cached, the tools keep working without a connection.',
  },
];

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
