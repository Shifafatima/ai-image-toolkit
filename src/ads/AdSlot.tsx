import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ADS_ENABLED, ADSENSE_CLIENT, AD_SLOTS, SHOW_AD_PLACEHOLDERS, type AdPlacement } from './config';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
    googlefc?: { callbackQueue: unknown[]; showRevocationMessage?: () => void };
  }
}

interface Props {
  placement: AdPlacement;
  className?: string;
}

/**
 * A responsive AdSense unit that is safe for Core Web Vitals and UX:
 *  - reserves its height up-front (no layout shift / CLS)
 *  - only requests an ad when scrolled near the viewport (lazy)
 *  - re-mounts per route so SPA navigations get a fresh ad
 *  - clearly labelled "Advertisement" (AdSense policy: don't disguise ads)
 * Never place it inside an upload / editing workspace.
 */
export function AdSlot(props: Props) {
  const { pathname } = useLocation();
  if (!ADS_ENABLED && !SHOW_AD_PLACEHOLDERS) return null;
  // No ad-unit ID yet for this placement: render nothing rather than an empty labelled box
  // (Auto ads, switched on in the AdSense dashboard, can fill the page meanwhile).
  if (ADS_ENABLED && !AD_SLOTS[props.placement]) return null;
  return <AdUnit key={pathname + props.placement} {...props} />;
}

function AdUnit({ placement, className = '' }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const pushed = useRef(false);
  const [visible, setVisible] = useState(false);
  const slot = AD_SLOTS[placement];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || !ADS_ENABLED || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blocked or not ready — fail silently */
    }
  }, [visible]);

  return (
    <aside
      ref={ref}
      aria-label="Advertisement"
      className={`mx-auto my-10 w-full max-w-5xl ${className}`}
      data-ad-placement={placement}
    >
      <p className="mb-1.5 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
        Advertisement
      </p>
      <div className="min-h-[280px] overflow-hidden rounded-2xl sm:min-h-[250px]">
        {ADS_ENABLED && visible ? (
          <ins
            className="adsbygoogle"
            style={{ display: 'block', minHeight: 250 }}
            data-ad-client={ADSENSE_CLIENT}
            {...(slot ? { 'data-ad-slot': slot } : {})}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        ) : SHOW_AD_PLACEHOLDERS ? (
          <div className="flex h-[280px] items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 text-xs font-medium text-slate-400 dark:border-white/15 sm:h-[250px]">
            Ad slot · {placement} · set VITE_ADSENSE_CLIENT to serve ads
          </div>
        ) : null}
      </div>
    </aside>
  );
}

/** Re-opens the Google consent (CMP) message so users can change their choices. */
export function openConsentSettings() {
  const fc = window.googlefc;
  if (fc?.callbackQueue && typeof fc.showRevocationMessage === 'function') {
    fc.callbackQueue.push(fc.showRevocationMessage);
    return true;
  }
  return false;
}
