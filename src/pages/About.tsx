import { Link } from 'react-router-dom';
import { PageShell, Section } from '@/components/layout/PageShell';
import { MODULES } from '@/lib/modules';
import { GUIDES } from '@/seo/guides';
import { CONTACT_EMAIL } from '@/ads/config';

const link = 'font-semibold text-brand-600 hover:underline dark:text-brand-300';

export function About() {
  return (
    <PageShell
      title="About Lumacut"
      subtitle="Free, private image tools and practical guides, everything runs inside your browser."
    >
      <Section heading="What Lumacut is">
        <p>
          Lumacut is a free toolkit of {MODULES.length} image tools: AI background removal,
          crop and resize, compression to an exact file size, format conversion (JPG, PNG, WEBP),
          AI upscaling, watermarking, batch processing and social-media exports, together with a
          library of <Link className={link} to="/guides">in-depth guides</Link> on getting images
          right.
        </p>
        <p>
          It is built for everyday tasks that should be simple but often are not: shrinking a photo
          to fit a 50 KB upload limit for a job or exam application, putting a product on a clean
          white background for an online store, or converting a WEBP that an old app refuses to
          open.
        </p>
      </Section>

      <Section heading="How it started">
        <p>
          Lumacut started in August 2026 as one tool: a background remover that ran inside the
          browser, so a photo never had to be uploaded to have its background taken off. The
          other tools grew around it, because a cut-out nearly always needs a next step: a crop,
          a smaller file, a different format or a white background for a shop listing.
        </p>
        <p>
          A feedback form came at the end of that month, and in December 2026 the site got its
          name and its own address, lumacuttools.com. The guides followed, written to answer the
          questions people kept running into, like why a form rejects a 52 KB photo or what size an
          Etsy listing photo should be. Every change since then is listed on the{' '}
          <Link className={link} to="/whats-new">what&apos;s new</Link> page.
        </p>
      </Section>

      <Section heading="Who makes Lumacut">
        <p>
          Lumacut is built and run by two developers. Each guide is signed by the one who wrote it,
          with a short bio and a LinkedIn profile at the end.
        </p>
      </Section>

      <Section heading="Why everything runs on your device">
        <p>
          Most online image tools upload your file to a server, process it there and send back a
          link. That means waiting in a queue, file-size caps, and your photos (often ID
          documents, signatures or unreleased products) sitting on someone else&apos;s disk.
        </p>
        <p>
          Lumacut does the processing in your own browser instead, using Canvas, WebAssembly and,
          where available, WebGPU to run the AI models. Your images are never uploaded to us. You
          can read the technical details on{' '}
          <Link className={link} to="/how-it-works">how processing works</Link>.
        </p>
      </Section>

      <Section heading="Our principles">
        <ul className="list-disc space-y-2 pl-5">
          <li>Free to use, with no account, no watermark on your results and no usage limits.</li>
          <li>Private by design: files stay on your device from opening to export.</li>
          <li>Honest advice: our guides explain trade-offs and limits, including what our own tools cannot do.</li>
          <li>Accessible on any modern browser, on desktop and mobile.</li>
        </ul>
      </Section>

      <Section heading="What it does not do well">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            The background remover can struggle with fine hair, fur, glass and subjects that are
            the same colour as the background. The editor lets you paint those parts back or erase
            them by hand.
          </li>
          <li>
            The upscaler makes images bigger and sharper, but it cannot bring back detail that was
            never in the photo. Text and faces from very small images will not come out exact.
          </li>
          <li>
            Because the work happens on your device, an old phone or a large batch can be slow.
            The first use also downloads the AI model, which takes a moment on a weak connection.
          </li>
        </ul>
      </Section>

      <Section heading="How we write our guides">
        <p>
          Our {GUIDES.length} guides are written and reviewed by the two of us, based on hands-on
          testing of image formats, compression settings and editing workflows. Each guide shows
          the date it was last updated, and we revise guides when platform requirements or best
          practices change. If you spot something inaccurate or out of date, please{' '}
          <Link className={link} to="/contact">tell us</Link> and we will correct it.
        </p>
      </Section>

      <Section heading="How Lumacut is funded">
        <p>
          Lumacut is supported by advertising served by Google AdSense. Ads are clearly labelled,
          are never placed inside the editing workspace, and never have access to your images.
          See our <Link className={link} to="/privacy">privacy policy</Link> for how cookies and
          advertising work, and use &ldquo;Privacy &amp; cookie choices&rdquo; in the footer to
          change your consent at any time.
        </p>
      </Section>

      <Section heading="Contact us">
        <p>
          We read every message: bug reports, feature requests, corrections to our guides and
          partnership enquiries. Email{' '}
          <a className={link} href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>{' '}
          or use the <Link className={link} to="/contact">contact form</Link>.
        </p>
      </Section>
    </PageShell>
  );
}
