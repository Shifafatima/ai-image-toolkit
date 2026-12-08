import { useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Link2, Share2 } from 'lucide-react';
import { SITE_URL } from '@/seo/Seo';
import { SITE } from '@/seo/content';

/**
 * Lightweight share links (plain URLs — no third-party scripts, no tracking
 * pixels, nothing that hurts page speed). Word of mouth is the cheapest promo.
 */
export function ShareBar({ title }: { title: string }) {
  const { pathname } = useLocation();
  // Use the live origin in the browser so links work before VITE_SITE_URL is set.
  const base = typeof window !== 'undefined' && !SITE_URL.includes('example.com') ? SITE_URL : window.location.origin;
  const url = base.replace(/\/+$/, '') + pathname;
  const text = `${title} — free & private, runs in your browser (${SITE.name})`;
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(text);

  const links = [
    { name: 'X', href: `https://twitter.com/intent/tweet?url=${u}&text=${t}` },
    { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: 'WhatsApp', href: `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}` },
    { name: 'Reddit', href: `https://www.reddit.com/submit?url=${u}&title=${t}` },
    { name: 'Pinterest', href: `https://pinterest.com/pin/create/button/?url=${u}&description=${t}` },
  ];

  const nativeShare = async () => {
    try {
      if (navigator.share) await navigator.share({ title, text, url });
      else {
        await navigator.clipboard.writeText(url);
        toast.success('Link copied');
      }
    } catch {
      /* user cancelled */
    }
  };

  const btn =
    'inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-brand-500 hover:text-brand-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-brand-300';

  return (
    <div className="glass flex flex-wrap items-center gap-2 p-4">
      <span className="mr-1 flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
        <Share2 className="h-4 w-4 text-brand-500" /> Found it useful? Share it:
      </span>
      {links.map((l) => (
        <a key={l.name} className={btn} href={l.href} target="_blank" rel="noopener noreferrer nofollow">
          {l.name}
        </a>
      ))}
      <button type="button" className={btn} onClick={nativeShare}>
        <Link2 className="h-3.5 w-3.5" /> Copy link
      </button>
    </div>
  );
}
