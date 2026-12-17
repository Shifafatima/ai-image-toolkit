import { useEffect, useState } from 'react';
import { Snowflake, X } from 'lucide-react';
import { currentGreeting, isChristmasSeason, type Greeting } from './christmas';
import { Snowfall } from './Snowfall';
import './christmas.css';

const BANNER_KEY = 'lumacut-xmas-banner-closed';
const SNOW_KEY = 'lumacut-xmas-snow';

const THEME_COLOR = '#b91c1c';

/** Banner text. Phones show the emoji and title only, so it fits on one line. */
const MESSAGES: Record<Greeting, { emoji: string; title: string; more: string }> = {
  soon: {
    emoji: '🎄',
    title: 'Christmas is almost here!',
    more: 'Every Lumacut tool is free, all season long.',
  },
  christmas: {
    emoji: '🎅',
    title: 'Merry Christmas from Lumacut!',
    more: 'Every tool is free, all season long.',
  },
  'new-year': {
    emoji: '🎉',
    title: 'Happy New Year from Lumacut!',
    more: 'Thanks for creating with us this year.',
  },
};

function useLocalFlag(key: string, initial: boolean) {
  const [value, setValue] = useState<boolean>(() => {
    try {
      const v = localStorage.getItem(key);
      return v === null ? initial : v === '1';
    } catch {
      return initial;
    }
  });
  const set = (v: boolean) => {
    setValue(v);
    try {
      localStorage.setItem(key, v ? '1' : '0');
    } catch {
      /* storage blocked: keep it for this visit only */
    }
  };
  return [value, set] as const;
}

/**
 * Turns on the seasonal look while it is the holiday window: a class on <html>
 * that the CSS keys off, a small greeting bar and soft snow behind the content.
 * Outside the window it renders nothing and leaves the page untouched.
 */
export function ChristmasLayer() {
  const [active] = useState(isChristmasSeason);
  const [bannerClosed, setBannerClosed] = useLocalFlag(`${BANNER_KEY}-${new Date().getFullYear()}`, false);
  const [snow, setSnow] = useLocalFlag(SNOW_KEY, true);

  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.classList.add('christmas');
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    const prev = meta?.content;
    if (meta) meta.content = THEME_COLOR;
    return () => {
      root.classList.remove('christmas');
      if (meta && prev) meta.content = prev;
    };
  }, [active]);

  if (!active) return null;

  const greeting = currentGreeting();

  return (
    <>
      {!bannerClosed && (
        <div className="xmas-banner relative z-50 text-white">
          <div className="mx-auto flex min-h-[38px] w-full max-w-7xl items-center justify-center gap-3 px-10 py-1.5 text-center text-xs font-semibold sm:text-sm">
            <p className="leading-snug">
              <span aria-hidden="true" className="mr-1.5">
                {MESSAGES[greeting].emoji}
              </span>
              {MESSAGES[greeting].title}
              <span className="hidden sm:inline"> {MESSAGES[greeting].more}</span>
            </p>
            <button
              type="button"
              onClick={() => setSnow(!snow)}
              className="hidden items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold transition hover:bg-white/25 sm:inline-flex"
              aria-pressed={snow}
            >
              <Snowflake className="h-3 w-3" />
              {snow ? 'Snow on' : 'Snow off'}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setBannerClosed(true)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-white/80 transition hover:bg-white/15 hover:text-white"
            aria-label="Close holiday message"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
      {snow && <Snowfall />}
    </>
  );
}
