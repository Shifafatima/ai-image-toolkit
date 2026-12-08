import { PageShell, Section } from '@/components/layout/PageShell';
import { ContactLine } from '@/components/legal/ContactLine';
import { openConsentSettings } from '@/ads/AdSlot';

/** Update when the policy changes (shown to users and expected by ad networks). */
const LAST_UPDATED = 'December 8, 2026';

const a = 'text-brand-600 underline-offset-2 hover:underline dark:text-brand-300';

export function Privacy() {
  return (
    <PageShell
      title="Privacy Policy"
      subtitle={`Short version: your images never leave your device. Last updated ${LAST_UPDATED}.`}
    >
      <Section heading="Your images are never uploaded">
        <p>
          Every tool on PixelForge runs inside your browser using WebAssembly and WebGPU. Images
          you open are read straight from your disk into browser memory — they are never
          transmitted to our servers or anyone else's, and we cannot see them.
        </p>
      </Section>

      <Section heading="What we store on your device">
        <p>
          Your interface preferences (light/dark theme and the last settings used by a tool) are
          kept in your browser's local storage. AI model files are cached by your browser so the
          tools load faster next time. Clearing site data removes all of it.
        </p>
      </Section>

      <Section heading="Advertising" id="advertising">
        <p>
          PixelForge is free because it is supported by advertising. We use Google AdSense to
          show ads. Google and its partners may use cookies, device identifiers and similar
          technologies to serve ads based on your visits to this and other websites, to limit how
          often you see an ad and to measure ad performance.
        </p>
        <p>
          Google's use of advertising cookies enables it and its partners to serve ads based on
          your visits to PixelForge and/or other sites on the Internet. You can learn{' '}
          <a className={a} href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">
            how Google uses information from sites that use its services
          </a>
          , opt out of personalized advertising in{' '}
          <a className={a} href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          , or opt out of many third-party vendors' personalized ads at{' '}
          <a className={a} href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
            aboutads.info
          </a>
          {' '}and{' '}
          <a className={a} href="https://www.youronlinechoices.eu/" target="_blank" rel="noopener noreferrer">
            youronlinechoices.eu
          </a>
          .
        </p>
        <p>Ads are never placed inside the image upload or editing area.</p>
      </Section>

      <Section heading="Cookies and your consent" id="cookies">
        <p>
          Visitors in the European Economic Area, the United Kingdom and Switzerland are shown a
          consent message from a Google-certified consent management platform before any
          advertising or analytics cookies are set. If you decline, you may still see
          non-personalized ads, which use cookies only for things like frequency capping and fraud
          prevention.
        </p>
        <p>
          You can change your choice at any time:{' '}
          <button
            type="button"
            className={`${a} font-semibold`}
            onClick={() => {
              if (!openConsentSettings())
                alert('Consent settings are not available right now — ad blockers or region may hide them. You can also clear this site\'s cookies in your browser.');
            }}
          >
            open privacy &amp; cookie choices
          </button>
          . You can also block or delete cookies in your browser settings.
        </p>
      </Section>

      <Section heading="Analytics">
        <p>
          We measure aggregate traffic (pages visited, country, device type, referrer) to
          understand which tools are useful. We may use Cloudflare Web Analytics, which is
          cookieless and does not track you across sites, and/or Google Analytics, which only sets
          cookies after consent where consent is required. Analytics never receive your images.
        </p>
      </Section>

      <Section heading="Contact form">
        <p>
          If you send us a message through the contact form, the name, email address and message
          you enter are delivered to us via Web3Forms, a form-to-email service, and used only to
          reply to you. We do not add you to any mailing list.
        </p>
      </Section>

      <Section heading="AI model downloads">
        <p>
          AI features (background removal, upscaling) fetch a model file from a public CDN the
          first time you use them. That request carries nothing about your images — it is a plain
          static file download.
        </p>
      </Section>

      <Section heading="Children">
        <p>
          PixelForge is not directed at children under 13 (or under 16 in the EEA), and we do not
          knowingly collect personal information from them.
        </p>
      </Section>

      <Section heading="Your rights">
        <p>
          Depending on where you live (for example under the GDPR, UK GDPR or California's CCPA/
          CPRA), you may have the right to access, correct or delete personal data, to object to
          or restrict processing, and to opt out of the "sale" or "sharing" of personal
          information for targeted advertising. Because we hold no accounts and never receive your
          images, the main data involved is advertising and analytics cookies — which you can
          control with the cookie choices link above and your browser settings. For anything else,
          contact us.
        </p>
      </Section>

      <Section heading="Changes and contact">
        <p>
          We will update this page if our practices change and revise the date at the top.
          Questions about this policy? Reach us via <ContactLine />.
        </p>
      </Section>
    </PageShell>
  );
}
