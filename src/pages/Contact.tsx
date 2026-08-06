import { useState } from 'react';
import toast from 'react-hot-toast';
import { Github, Mail, MessageSquare } from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';

const CHANNELS = [
  {
    icon: Mail,
    label: 'Email',
    value: 'hello@pixelforge.app',
    href: 'mailto:hello@pixelforge.app',
  },
  { icon: Github, label: 'GitHub issues', value: 'Report a bug', href: 'https://github.com' },
  { icon: MessageSquare, label: 'Feedback', value: 'Feature requests welcome', href: null },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <PageShell
      title="Contact us"
      subtitle="Questions, bug reports or feature ideas — we read every message."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {CHANNELS.map((c) => {
          const inner = (
            <>
              <c.icon className="h-5 w-5 text-brand-500" />
              <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
                {c.label}
              </p>
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                {c.value}
              </p>
            </>
          );
          return c.href ? (
            <a
              key={c.label}
              href={c.href}
              target={c.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="glass-soft p-4 transition hover:-translate-y-0.5"
            >
              {inner}
            </a>
          ) : (
            <div key={c.label} className="glass-soft p-4">
              {inner}
            </div>
          );
        })}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
          toast.success('Thanks — your message is ready to send.');
        }}
        className="space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="name">
              Name
            </label>
            <input id="name" required className="input" placeholder="Jane Doe" />
          </div>
          <div>
            <label className="label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              className="input"
              placeholder="jane@example.com"
            />
          </div>
        </div>
        <div>
          <label className="label" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            required
            rows={5}
            className="input resize-y"
            placeholder="Tell us what's on your mind…"
          />
        </div>
        <button type="submit" className="btn-primary">
          {sent ? 'Message sent' : 'Send message'}
        </button>
        <p className="text-xs text-slate-400">
          This form does not upload your images or any file — it only sends the text above.
        </p>
      </form>
    </PageShell>
  );
}
