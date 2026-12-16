import { useEffect, useState, type ReactNode } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';

interface Props {
  /** While true the content is dimmed and a scan bar sweeps over it. */
  active: boolean;
  /** Short status line shown in a chip over the image, e.g. "Removing background…". */
  label?: string;
  children: ReactNode;
  className?: string;
  /**
   * Wait this long (ms) before showing the effect. Live previews that usually
   * finish in a blink use it so quick re-renders don't flash.
   */
  delay?: number;
}

/**
 * Wraps an image preview and, while a tool is working, dims it and sweeps a
 * glowing scan bar across it so the visitor can see something is happening.
 * Shared by every tool so they all show progress the same way.
 */
export function ProcessingOverlay({ active: busy, label, children, className, delay = 0 }: Props) {
  const [active, setActive] = useState(busy && delay === 0);
  useEffect(() => {
    if (!busy) {
      setActive(false);
      return;
    }
    if (delay === 0) {
      setActive(true);
      return;
    }
    const t = window.setTimeout(() => setActive(true), delay);
    return () => window.clearTimeout(t);
  }, [busy, delay]);

  return (
    <div className={cn('relative', className)} aria-busy={active}>
      <div
        className={cn(
          'transition-[opacity,filter] duration-300',
          active && 'pointer-events-none opacity-50 saturate-50',
        )}
      >
        {children}
      </div>
      {active && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
          {/* Soft shimmer over the whole image, like a skeleton loader. */}
          <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/25 to-transparent dark:via-white/10" />
          {/* The scan band: a bright line with a soft glow either side, sweeping
              top to bottom and back so the whole image gets "scanned". */}
          <div className="processing-scan">
            <div className="h-1/2 w-full bg-gradient-to-b from-transparent to-accent-400/35" />
            <div className="h-[3px] w-full -translate-y-1/2 bg-accent-400 shadow-[0_0_18px_4px_rgba(34,211,238,0.7)]" />
            <div className="-mt-[3px] h-1/2 w-full bg-gradient-to-t from-transparent to-accent-400/35" />
          </div>
          {label && (
            <div className="absolute inset-x-0 bottom-4 flex justify-center px-4">
              <span
                role="status"
                className="flex items-center gap-2 rounded-full bg-slate-900/75 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur"
              >
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                {label}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
