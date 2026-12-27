import { PageShell, Section } from '@/components/layout/PageShell';

const STEPS = [
  {
    title: 'You pick a file',
    body: 'The browser hands the tool a local file handle. Nothing is copied off your device.',
  },
  {
    title: 'It decodes in memory',
    body: 'The image is decoded into a canvas buffer, the same mechanism a webpage uses to draw an <img>.',
  },
  {
    title: 'The tool transforms it',
    body: 'Resizing, compression and conversion run on Canvas, the drawing surface built into every browser. Background removal runs an AI model through WebGPU, or WebAssembly where WebGPU is missing.',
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
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">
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
          No file-size limit beyond your available memory, no queue and no expiring links. The
          cost is that your own device does the work, so an old phone takes longer than a new
          laptop.
        </p>
      </Section>

      <Section heading="Inside the background remover">
        <p>
          The model is ISNet (isnet-general-use), released under the Apache 2.0 licence. We
          converted it to half precision, which brings it to about 87 MB. It is stored on this
          website in 8 MB pieces, and each piece is checked and kept by your browser as it
          arrives, so a dropped connection does not mean starting again.
        </p>
        <p>
          Your photo is copied to a 1024 × 1024 square for the model, which returns a map of how
          likely each point is to be part of the subject. We scale that map back to your photo,
          use it as the transparency, tighten the soft band along the edge, and take out the tint
          the old background left there.
        </p>
      </Section>

      <Section heading="Inside the other tools">
        <p>
          The compressor hits a target size by trial: it saves the picture several times at
          different quality settings and keeps the largest one that fits. If none fits, it makes
          the picture 20% smaller and repeats. The upscaler doubles the picture with smooth
          resampling and then sharpens it. It does not use AI, and it does not invent detail.
        </p>
      </Section>

      <Section heading="Check it yourself">
        <p>
          You do not have to take our word for the privacy part. Open your browser’s developer
          tools, choose the Network tab, and run any tool on a photo. You will see the page, its
          scripts, the ads and the AI model being downloaded. You will not see your picture being
          sent.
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
