import { PageShell, Section } from '@/components/layout/PageShell';

export function Privacy() {
  return (
    <PageShell
      title="Privacy"
      subtitle="Short version: your images never leave your device."
    >
      <Section heading="No uploads">
        <p>
          Every tool in this toolkit runs inside your browser using WebAssembly and WebGPU.
          Images you open are read straight from your disk into browser memory — they are never
          transmitted to a server, ours or anyone else's.
        </p>
      </Section>

      <Section heading="What we store">
        <p>
          Only your interface preferences, kept in your browser's local storage: the light/dark
          theme choice and the last settings used by a tool. Clearing site data removes them.
        </p>
      </Section>

      <Section heading="No accounts, no tracking">
        <p>
          There is no sign-up, so we hold no name, email or password. We do not run advertising
          networks, third-party analytics or cross-site trackers.
        </p>
      </Section>

      <Section heading="Model downloads">
        <p>
          AI features (background removal, upscaling) fetch a model file the first time you use
          them. That request carries nothing about your images — it is a plain static file
          download, and the model is cached for later visits.
        </p>
      </Section>

      <Section heading="Contact">
        <p>
          Questions about this policy? Reach us at{' '}
          <a className="text-brand-600 dark:text-brand-300" href="mailto:hello@pixelforge.app">
            hello@pixelforge.app
          </a>
          .
        </p>
      </Section>
    </PageShell>
  );
}
