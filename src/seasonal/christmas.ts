/**
 * Seasonal Christmas / New Year theme.
 *
 * The whole theme lives in src/seasonal/. It switches itself on and off by the
 * visitor's local date, so no redeploy is needed when the season ends. To drop it
 * for good, delete this folder and the two lines marked "seasonal" in
 * components/layout/DashboardLayout.tsx and components/layout/Navbar.tsx.
 *
 * Preview any day with ?season=christmas (or turn it off with ?season=off).
 * The choice sticks for the browser tab, so you can click around the site.
 */

/** First and last day of the theme, inclusive. Month is 1–12. */
export const CHRISTMAS_WINDOW = {
  start: { month: 12, day: 17 },
  end: { month: 1, day: 1 },
};

/** From this December day the greeting says Merry Christmas. */
const CHRISTMAS_EVE_DAY = 24;

/** From this December day the greeting switches to New Year. */
const NEW_YEAR_FROM_DAY = 27;

const OVERRIDE_KEY = 'lumacut-season';

function inWindow(d: Date): boolean {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const { start, end } = CHRISTMAS_WINDOW;
  // The window wraps the year end: Dec 17 … Dec 31, then Jan 1 … end.
  const afterStart = m > start.month || (m === start.month && day >= start.day);
  const beforeEnd = m < end.month || (m === end.month && day <= end.day);
  return afterStart || beforeEnd;
}

function readOverride(): 'on' | 'off' | null {
  if (typeof window === 'undefined') return null;
  try {
    const q = new URLSearchParams(window.location.search).get('season');
    if (q === 'christmas' || q === 'on') sessionStorage.setItem(OVERRIDE_KEY, 'on');
    else if (q === 'off') sessionStorage.setItem(OVERRIDE_KEY, 'off');
    else if (q === 'auto') sessionStorage.removeItem(OVERRIDE_KEY);
    const v = sessionStorage.getItem(OVERRIDE_KEY);
    return v === 'on' || v === 'off' ? v : null;
  } catch {
    return null;
  }
}

export function isChristmasSeason(now: Date = new Date()): boolean {
  const o = readOverride();
  if (o) return o === 'on';
  return inWindow(now);
}

export type Greeting = 'soon' | 'christmas' | 'new-year';

/**
 * Dec 17–23: Christmas is coming. Dec 24–26: Merry Christmas.
 * Dec 27 – Jan 1: Happy New Year.
 */
export function currentGreeting(now: Date = new Date()): Greeting {
  if (now.getMonth() === 0) return 'new-year';
  const day = now.getDate();
  if (day >= NEW_YEAR_FROM_DAY) return 'new-year';
  if (day >= CHRISTMAS_EVE_DAY) return 'christmas';
  // Outside December only happens with the ?season=christmas preview.
  return now.getMonth() === 11 ? 'soon' : 'christmas';
}
