import { Suspense, lazy, useState } from 'react';
import type { SceneId } from './showcaseArt';
import { cn } from '@/lib/cn';

const Artwork = lazy(() => import('./ShowcaseArtwork'));

interface Props {
  scene: SceneId;
  title: string;
  body: string;
  /** Optional real photo pair; falls back to the illustration if either fails. */
  before?: string;
  after?: string;
  /** Wide cards put the picture beside the copy instead of above it. */
  wide?: boolean;
  className?: string;
}

/**
 * A use-case card that demonstrates the cutout instead of describing it: the
 * background layer wipes away on hover (or keyboard focus), leaving the subject
 * on the transparency checkerboard. The wipe itself is CSS — see the
 * `.cutout-*` rules in index.css — so it costs nothing to run and degrades to a
 * static split view on touch devices.
 */
export function ShowcaseCard({
  scene,
  title,
  body,
  before,
  after,
  wide = false,
  className,
}: Props) {
  const [photosBroken, setPhotosBroken] = useState(false);

  const usePhotos = Boolean(before && after) && !photosBroken;

  const frame = (
    <div className="checkerboard relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/40 dark:border-white/10">
      {/* Background layer — erased by the wipe */}
      <div className="cutout-wipe absolute inset-0">
        {usePhotos ? (
          <img
            src={before}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
            onError={() => setPhotosBroken(true)}
          />
        ) : (
          <Suspense>
            <Artwork scene={scene} layer="bg" />
          </Suspense>
        )}
      </div>

      {/* Subject layer — what the tool keeps */}
      {usePhotos ? (
        <img
          src={after}
          alt={title}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
          onError={() => setPhotosBroken(true)}
        />
      ) : (
        <Suspense>
          <Artwork scene={scene} layer="subject" />
        </Suspense>
      )}

      {/* Cutting edge, swept across while the wipe runs */}
      <div className="cutout-edge absolute inset-y-0 w-0.5 bg-cyan-300/90 shadow-glow-cyan" />

      <span className="cutout-before absolute left-2 top-2 rounded-full bg-slate-900/65 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
        Before
      </span>
      <span className="cutout-after absolute right-2 top-2 rounded-full bg-brand-600/85 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
        After
      </span>
      <span className="cutout-hint absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-900/60 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur">
        Hover to erase the background
      </span>
    </div>
  );

  return (
    <div
      tabIndex={0}
      aria-label={`${title}: hover or focus to compare the photo with its background removed`}
      className={cn(
        'cutout-card glass h-full overflow-hidden p-3 outline-none transition hover:-translate-y-1 hover:shadow-glow focus-visible:ring-2 focus-visible:ring-brand-400',
        className,
      )}
    >
      <div className={cn(wide && 'grid h-full grid-cols-1 gap-4 sm:grid-cols-2 sm:items-center')}>
        {frame}
        <div className={cn('px-2 pb-1', wide ? 'pt-2 sm:pt-0' : 'pt-4')}>
          <h3
            className={cn(
              'font-display font-bold text-slate-900 dark:text-white',
              wide ? 'text-lg sm:text-xl' : 'text-base',
            )}
          >
            {title}
          </h3>
          <p
            className={cn(
              'mt-1.5 leading-relaxed text-slate-500 dark:text-slate-400',
              wide ? 'text-sm sm:text-base' : 'text-sm',
            )}
          >
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}
