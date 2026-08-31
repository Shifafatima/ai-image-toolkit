import { useState, type FormEvent } from 'react';
import toast from 'react-hot-toast';
import { Heart, Send, Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import { submitToWeb3Forms } from '@/lib/web3forms';

/* ────────────────────────────────────────────────────────────────────────────
 * CONFIGURE ME
 * ──────────────────────────────────────────────────────────────────────────── */

/** Shown as a direct fallback if the form itself ever fails to send. */
const FEEDBACK_EMAIL = 'shifaarif586@gmail.com';

/**
 * Your tipping page — a Payoneer payment request, Ko-fi, or anything else that
 * accepts money. Leave it empty and the tip card is hidden from visitors.
 */
const TIP_URL = '';

/* ──────────────────────────────────────────────────────────────────────────── */

export function FeedbackSection() {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4',
        TIP_URL && 'lg:grid-cols-[1.4fr_1fr] lg:items-start',
      )}
    >
      <FeedbackForm />
      <TipCard />
    </div>
  );
}

function FeedbackForm() {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!message.trim()) {
      toast.error('Please write a short message first.');
      return;
    }

    setSending(true);
    try {
      await submitToWeb3Forms({
        subject: `PixelForge feedback${rating ? ` — ${rating}/5` : ''}`,
        from_name: 'PixelForge feedback form',
        name: name.trim() || 'Anonymous',
        email: email.trim() || undefined,
        rating: rating ? `${rating}/5` : 'not rated',
        message: message.trim(),
        botcheck,
      });
      setSent(true);
      toast.success('Thanks — feedback received.');
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'That did not go through.');
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="glass flex flex-col items-center justify-center gap-3 p-10 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow">
          <Heart className="h-6 w-6" />
        </span>
        <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
          Thank you
        </h3>
        <p className="max-w-sm text-sm text-slate-500 dark:text-slate-400">
          Your feedback is in. It genuinely helps decide what gets built next.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setMessage('');
            setRating(0);
            setName('');
            setEmail('');
          }}
          className="btn-ghost mt-1"
        >
          Write another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="glass p-6 sm:p-7">
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
        Leave your feedback
      </h3>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        Found a bug, or something that could be better? Tell us.
      </p>

      <div className="mt-5">
        <span className="label">How did it go?</span>
        <div className="flex items-center gap-1" onMouseLeave={() => setHovered(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              onMouseEnter={() => setHovered(n)}
              aria-label={`${n} out of 5`}
              aria-pressed={rating === n}
              className="rounded-lg p-1 transition hover:scale-110"
            >
              <Star
                className={cn(
                  'h-6 w-6 transition',
                  n <= (hovered || rating)
                    ? 'fill-amber-400 text-amber-400'
                    : 'text-slate-300 dark:text-white/20',
                )}
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="fb-message" className="label">
          Your message
        </label>
        <textarea
          id="fb-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="What worked, what didn't, what you wish it did…"
          className="input resize-y"
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fb-name" className="label">
            Your name <span className="font-normal normal-case">(optional)</span>
          </label>
          <input
            id="fb-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="So we know who to thank"
            className="input"
          />
        </div>
        <div>
          <label htmlFor="fb-email" className="label">
            Your email <span className="font-normal normal-case">(optional)</span>
          </label>
          <input
            id="fb-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Only if you want a reply"
            className="input"
          />
        </div>
      </div>

      {/* Honeypot: invisible to people, irresistible to bots. */}
      <input
        type="text"
        name="botcheck"
        value={botcheck}
        onChange={(e) => setBotcheck(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button type="submit" disabled={sending} className="btn-primary mt-5 w-full sm:w-auto">
        <Send className="h-4 w-4" />
        {sending ? 'Sending…' : 'Send feedback'}
      </button>
      <p className="mt-3 text-xs text-slate-400">
        Goes straight to our inbox. No images or files are sent — only the text above. Or
        email{' '}
        <a href={`mailto:${FEEDBACK_EMAIL}`} className="underline hover:text-brand-500">
          {FEEDBACK_EMAIL}
        </a>{' '}
        directly.
      </p>
    </form>
  );
}

/**
 * Hidden entirely when TIP_URL is unset, so visitors never meet a dead button.
 * During development it shows a reminder instead of vanishing silently.
 */
function TipCard() {
  if (!TIP_URL) {
    if (!import.meta.env.DEV) return null;
    return (
      <div className="glass border-dashed p-6 text-sm text-slate-500 dark:text-slate-400">
        <p className="font-display text-base font-bold text-slate-900 dark:text-white">
          Tip card (hidden)
        </p>
        <p className="mt-2">
          Set <code className="font-mono text-xs">TIP_URL</code> in{' '}
          <code className="font-mono text-xs">FeedbackSection.tsx</code> to show this to
          visitors. This notice only appears while running <code>npm run dev</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="glass flex h-full flex-col items-start gap-3 p-6 sm:p-7">
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow">
        <Heart className="h-5 w-5" />
      </span>
      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
        Buy me a coffee
      </h3>
      <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        This tool is free, has no ads and no account. If it saved you time, a small tip
        keeps it that way.
      </p>
      <a
        href={TIP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary mt-auto w-full"
      >
        <Heart className="h-4 w-4" /> Send a tip
      </a>
    </div>
  );
}
