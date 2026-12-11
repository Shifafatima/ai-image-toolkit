import { PageShell, Section } from '@/components/layout/PageShell';
import { CHANGELOG, fmtLongDate } from '@/seo/changelog';

export function WhatsNew() {
  return (
    <PageShell
      title="What's new"
      subtitle="Changes to Lumacut, newest first. Small fixes are left out."
    >
      {CHANGELOG.map((e) => (
        <Section key={e.date} heading={fmtLongDate(e.date)}>
          <ul className="list-disc space-y-1.5 pl-5">
            {e.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </Section>
      ))}
    </PageShell>
  );
}
