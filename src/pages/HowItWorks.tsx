import { PageShell, Section } from '@/components/layout/PageShell';

const STEPS = [
  {
    title: 'You pick a file',
    body: 'The browser hands the tool a local file handle. Nothing is copied off your device.',
  },
  {
    title: 'It decodes in memory',
    body: 'The image is decoded into a canvas buffer — the same mechanism a webpage uses to draw an <img>.',
  },
  {
    title: 'The tool transforms it',
    body: 'Resizing, compression and conversion run on Canvas. AI tools run a model through WebAssembly, accelerated by WebGPU when available.',
  },
  {
    title: 'You export',
    body: 'The result is encoded to PNG, JPG or WEBP and saved through a normal browser download. Batch jobs are zipped locally first.',
  },
];

export function HowItWorks() {
  return (
    <PageShell
      title="How processing works"
      subtitle="From file picker to download, without a server in between."
    >
      <ol className="space-y-4">
        {STEPS.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">
              {i + 1}
            </span>
            <div>
              <p className="font-display font-bold text-slate-900 dark:text-white">{s.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {s.body}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <Section heading="What that means for you">
        <p>
          No file-size limit beyond your available memory, no queue, no expiring links, and the
          tools keep working if your connection drops mid-session.
        </p>
      </Section>

      <Section heading="Browser support">
        <p>
          Any modern Chromium, Firefox or Safari release works. WebGPU-capable browsers run the
          AI tools noticeably faster; without it they fall back to WebAssembly.
        </p>
      </Section>
    </PageShell>
  );
}
