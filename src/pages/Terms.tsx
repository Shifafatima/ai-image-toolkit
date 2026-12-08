import { Link } from 'react-router-dom';
import { PageShell, Section } from '@/components/layout/PageShell';
import { ContactLine } from '@/components/legal/ContactLine';

export function Terms() {
  return (
    <PageShell title="Terms" subtitle="The ground rules for using this toolkit.">
      <Section heading="Use of the service">
        <p>
          The toolkit is provided free of charge for personal and commercial use. You keep every
          right to the images you process — because processing happens locally, we never receive
          or claim anything.
        </p>
      </Section>

      <Section heading="Your responsibility">
        <p>
          You are responsible for having the rights to the images you edit and for how you use
          the exported results. Do not use the toolkit for unlawful content.
        </p>
      </Section>

      <Section heading="Advertising and third-party links">
        <p>
          The toolkit is free because it shows advertising from Google AdSense and its partners.
          Ads and any links to other websites are provided by third parties; we do not endorse and
          are not responsible for their content, products or practices. How advertising cookies are
          used is explained in our{' '}
          <Link className="text-brand-600 dark:text-brand-300" to="/privacy#advertising">
            Privacy Policy
          </Link>
          . Please do not click ads deliberately to generate revenue — this violates the ad
          networks' policies.
        </p>
      </Section>

      <Section heading="Acceptable use">
        <p>
          Do not attempt to disrupt the site, scrape it at scale, or use automated tools to
          interact with ads.
        </p>
      </Section>

      <Section heading="No warranty">
        <p>
          The tools are supplied "as is", without warranty of any kind. Browser-based processing
          depends on your device and browser; results and performance may vary. Always keep a
          copy of your originals.
        </p>
      </Section>

      <Section heading="Limitation of liability">
        <p>
          To the fullest extent permitted by law, we are not liable for any loss of data or
          other damages arising from use of the toolkit.
        </p>
      </Section>

      <Section heading="Changes">
        <p>
          These terms may be updated as the toolkit evolves. Continuing to use the site after a
          change means you accept the revised terms. Questions? Reach us via <ContactLine />.
        </p>
      </Section>
    </PageShell>
  );
}
