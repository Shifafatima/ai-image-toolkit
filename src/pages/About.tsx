import { Link } from 'react-router-dom';
import { PageShell, Section } from '@/components/layout/PageShell';
import { MODULES } from '@/lib/modules';

export function About() {
  return (
    <PageShell
      title="About"
      subtitle="A full image studio that runs entirely inside your browser."
    >
      <Section heading="What this is">
        <p>
          PixelForge is a set of {MODULES.length} image tools — background removal, cropping,
          compression, format conversion, upscaling, watermarking, batch processing and social
          exports — bundled into one interface. Everything happens on your own machine.
        </p>
      </Section>

      <Section heading="Why on-device">
        <p>
          Most online image tools upload your file to a server, process it there and hand back a
          link. That means waiting on a queue, size caps, and your photos sitting on someone
          else's disk. Running in the browser removes all three at once.
        </p>
      </Section>

      <Section heading="How it's built">
        <p>
          The interface is React and Tailwind. The heavy lifting uses the browser's own Canvas
          and WebAssembly, with WebGPU acceleration for the AI models where your browser
          supports it.
        </p>
      </Section>

      <Section heading="Get started">
        <p>
          Browse the <Link className="text-brand-600 dark:text-brand-300" to="/tools">full tool
          list</Link>, or read{' '}
          <Link className="text-brand-600 dark:text-brand-300" to="/how-it-works">
            how processing works
          </Link>
          .
        </p>
      </Section>
    </PageShell>
  );
}
