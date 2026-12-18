import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { MODULES } from '@/lib/modules';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/cn';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/guides', label: 'Guides' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact us' },
  { to: '/privacy', label: 'Privacy' },
];

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2.5">
      <div className="brand-mark flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow">
        <Sparkles className="h-5 w-5" />
      </div>
      <div>
        <p className="font-display text-lg font-extrabold leading-none text-slate-900 dark:text-white">
          Lumacut
        </p>
        <p className="text-[11px] font-medium text-slate-400">AI Image Toolkit</p>
      </div>
    </Link>
  );
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'rounded-lg px-3 py-2 text-sm font-semibold transition',
    isActive
      ? 'bg-brand-500/10 text-brand-700 dark:text-brand-200'
      : 'text-slate-600 hover:bg-slate-500/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white',
  );

/** Desktop "Tools" trigger + mega-menu listing every module. */
function ToolsMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const isToolRoute = location.pathname.startsWith('/tool/');

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={cn(
          'flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition',
          open || isToolRoute
            ? 'bg-brand-500/10 text-brand-700 dark:text-brand-200'
            : 'text-slate-600 hover:bg-slate-500/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white',
        )}
      >
        Tools
        <ChevronDown className={cn('h-4 w-4 transition', open && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-full z-50 mt-2 w-[620px] rounded-2xl border border-slate-200 bg-white p-3 shadow-2xl dark:border-white/10 dark:bg-[#141626]"
          >
            <div className="grid grid-cols-2 gap-1">
              {MODULES.map((m) => (
                <Link
                  key={m.slug}
                  to={`/tool/${m.slug}`}
                  className="group flex items-start gap-3 rounded-xl p-2.5 transition hover:bg-slate-500/5 dark:hover:bg-white/5"
                >
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm transition group-hover:scale-105',
                      m.gradient,
                    )}
                  >
                    <m.icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-slate-900 dark:text-white">
                      {m.title}
                    </span>
                    <span className="block truncate text-xs text-slate-500 dark:text-slate-400">
                      {m.description}
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0b14]/70">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 lg:px-6">
        <Brand />

        <nav className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <ToolsMenu />
          {LINKS.filter((l) => l.to !== '/').map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}

          <span className="mx-2 h-6 w-px bg-slate-200 dark:bg-white/10" />

          <button onClick={toggle} className="btn-ghost !px-2.5" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <button onClick={toggle} className="btn-ghost !px-2.5" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="btn-ghost !px-2.5"
            aria-label="Open menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-slate-200/70 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#0a0b14]/95 lg:hidden"
          >
            <div className="max-h-[70vh] overflow-y-auto px-4 py-4">
              <div className="flex flex-col gap-1">
                {LINKS.map((l) => (
                  <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
                    {l.label}
                  </NavLink>
                ))}
              </div>

              <p className="mb-2 mt-5 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Tools
              </p>
              <div className="flex flex-col gap-1">
                {MODULES.map((m) => (
                  <Link
                    key={m.slug}
                    to={`/tool/${m.slug}`}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-500/5 dark:text-slate-300 dark:hover:bg-white/5"
                  >
                    <span
                      className={cn(
                        'flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br text-white shadow-sm',
                        m.gradient,
                      )}
                    >
                      <m.icon className="h-4 w-4" />
                    </span>
                    {m.title}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
