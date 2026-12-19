import { useState, type FormEvent } from 'react';
import toast from 'react-hot-toast';
import { Github, Mail, MessageSquare } from 'lucide-react';
import { PageShell } from '@/components/layout/PageShell';
import { submitToWeb3Forms } from '@/lib/web3forms';
import { CONTACT_EMAIL } from '@/ads/config';

const CHANNELS = [
  {
    icon: Mail,
    label: 'Email',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
  { icon: Github, label: 'GitHub issues', value: 'Report a bug', href: 'https://github.com/Shifafatima/ai-image-toolkit/issues' },
  { icon: MessageSquare, label: 'Feedback', value: 'Feature requests welcome', href: null },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setSending(true);
    try {
      await submitToWeb3Forms({
        subject: `Lumacut contact: ${data.name || 'no name'}`,
        from_name: 'Lumacut contact form',
        name: String(data.name ?? ''),
        email: String(data.email ?? ''),
        message: String(data.message ?? ''),
        botcheck: String(data.botcheck ?? ''),
      });
      setSent(true);
      form.reset();
      toast.success("Message sent. We'll get back to you.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'That did not go through.');
    } finally {
      setSending(false);
    }
  };

  return (
    <PageShell
      title="Contact us"
      subtitle="Questions, bug reports or feature ideas? We read every message."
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

      {/* Typing again means a new message, so drop the "sent" confirmation. */}
      <form
        onSubmit={submit}
        onInput={() => sent && setSent(false)}
        className="space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="name">
              Name
            </label>
            <input id="name" name="name" required className="input" placeholder="Jane Doe" />
          </div>
          <div>
            <label className="label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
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
            name="message"
            required
            rows={5}
            className="input resize-y"
            placeholder="Tell us what's on your mind…"
          />
        </div>

        {/* Honeypot: invisible to people, irresistible to bots. */}
        <input
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />

        <button type="submit" disabled={sending} className="btn-primary">
          {sending ? 'Sending…' : sent ? 'Message sent' : 'Send message'}
        </button>
        <p className="text-xs text-slate-400">
          This form does not upload your images or any file. It only sends the text above.
        </p>
      </form>
    </PageShell>
  );
}
