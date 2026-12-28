import { Link, useNavigate } from 'react-router-dom';
import { openConsentSettings } from '@/ads/AdSlot';
import { Scissors } from 'lucide-react';

const FEATURED = [
  [
    { to: '/tool/compressor', label: 'Compress' },
    { to: '/tool/upscaler', label: 'Upscale' },
    { to: '/tool/watermark', label: 'Watermark' },
  ],
  [
    { to: '/tool/crop-resize', label: 'Resize' },
    { to: '/tool/converter', label: 'Convert' },
    { to: '/tool/background-editor', label: 'Photo editor' },
  ],
];

const LEGAL = [
  { to: '/guides', label: 'Guides' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
  { to: '/whats-new', label: "What's new" },
  { to: '/how-it-works', label: 'How processing works' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/terms', label: 'Terms' },
];

const muted =
  'text-sm text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white';

export function Footer() {
  const navigate = useNavigate();
  const cookieChoices = () => {
    // Google's CMP (AdSense Privacy & messaging) handles the choices UI when ads are live;
    // otherwise send people to the cookie section of the privacy policy.
    if (!openConsentSettings()) navigate('/privacy#cookies');
  };
  return (
    <footer className="mt-16 border-t border-slate-200/70 bg-white dark:border-white/10 dark:bg-white/[0.02]">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-6">
        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-glow">
              <Scissors className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-extrabold text-slate-900 dark:text-white">
              Luma<span className="text-brand-500">cut</span>
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            Free image tools that run on your own computer. Cut out, compress, resize and
            convert photos without sending them anywhere.
          </p>
        </div>

        {/* Featured tools */}
        <div>
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Featured tools
          </p>
          <div className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
            {FEATURED.map((col, i) => (
              <div key={i} className="flex flex-col gap-3">
                {col.map((l) => (
                  <Link key={l.to} to={l.to} className={muted}>
                    {l.label}
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <Link
            to="/tools"
            className="mt-6 inline-block text-sm font-bold text-slate-900 dark:text-white"
          >
            View all tools
          </Link>
        </div>

        {/* Legal & help */}
        <div>
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            Legal &amp; help
          </p>
          <p
            className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500 dark:text-slate-400"
            suppressHydrationWarning // the year may have changed since the build
          >
            © {new Date().getFullYear()} Lumacut. All processing runs on your device.
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {LEGAL.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-sm font-bold text-slate-900 transition hover:text-brand-600 dark:text-white dark:hover:text-brand-300"
              >
                {l.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={cookieChoices}
              className="text-left text-sm font-bold text-slate-900 transition hover:text-brand-600 dark:text-white dark:hover:text-brand-300"
            >
              Privacy &amp; cookie choices
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
