import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Scissors, Wand2 } from 'lucide-react';
import { Dropzone } from '@/components/ui/Dropzone';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/Progress';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';
import { ResultInfo, ResultPanel } from '@/components/ui/ResultPanel';
import { CutoutEditor } from '@/components/ui/CutoutEditor';
import { ProcessingOverlay } from '@/components/ui/ProcessingOverlay';
import { useImageUpload } from '@/hooks/useImageUpload';
import { applyBackground, blobToResult, loadImageElement } from '@/lib/image';
import {
  ModelDownloadError,
  preloadBackgroundModel,
  removeImageBackground,
  UnsupportedImageError,
} from '@/lib/bgRemoval';
import { BackgroundPicker, type BgFill } from '@/components/bg/BackgroundPicker';
import type { RefineOptions } from '@/lib/matting';
import { cn } from '@/lib/cn';
import type { ProcessedResult } from '@/types';

export { preloadBackgroundModel };

/**
 * Edge cleanup presets. The model returns a soft, background-tinted edge; these
 * pick how aggressively we snap and de-contaminate it. See @/lib/matting.
 */
const EDGE_PRESETS: {
  id: string;
  label: string;
  note: string;
  value: RefineOptions | false;
}[] = [
  {
    id: 'off',
    label: 'Off',
    note: "The model's raw mask is soft, and its edges keep a tint of the old background.",
    value: false,
  },
  {
    id: 'clean',
    label: 'Clean',
    note: 'Removes background colour bleed but keeps soft edges, so fine hair survives. Best for most photos.',
    value: { hardness: 0.5, shrink: 0, despill: true },
  },
  {
    id: 'sharp',
    label: 'Sharp',
    note: 'Cuts tighter still. Use on solid backdrops; can nibble fine hair.',
    value: { hardness: 0.8, shrink: 2, despill: true },
  },
];

interface Props {
  /**
   * `hero` is the tighter card used on the home page, `page` the full-width tool
   * layout. Once an image is loaded both render the identical workspace.
   */
  variant?: 'page' | 'hero';
  /** Fires when an image is loaded or cleared, so the host page can re-lay-out. */
  onActiveChange?: (active: boolean) => void;
  /** Photos the visitor picked before this code had loaded (home page). */
  initialFiles?: File[];
}

/**
 * The complete background-removal workflow: upload, tune, run, refine, export.
 * Shared by the /tool/background-remover page and the home-page hero so the two
 * stay in sync.
 */
export function BackgroundRemoverWorkspace({ variant = 'page', onActiveChange, initialFiles }: Props) {
  const { images, addFiles, clear } = useImageUpload();
  const pending = useRef(initialFiles);
  useEffect(() => {
    if (!pending.current) return;
    addFiles(pending.current);
    pending.current = undefined;
  }, [addFiles]);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('');
  /** The transparent PNG straight out of the model — never overwritten by a
      background choice, so swatches stay non-destructive. */
  const [cutout, setCutout] = useState<ProcessedResult | null>(null);
  const [bg, setBg] = useState<BgFill>(null);
  const [composited, setComposited] = useState<ProcessedResult | null>(null);
  const [edge, setEdge] = useState('clean');
  const [refining, setRefining] = useState(false);

  const source = images[0];
  /** What the preview and the export panel show: the cutout, or it on a background. */
  const result = composited ?? cutout;

  // Get the model downloading before the visitor clicks "Remove background".
  // On the tool page, start once the page is idle, unless the visitor is on a
  // slow or data-saving connection. The home-page hero waits for a pointer
  // over the card or a picked photo, so casual visitors don't pay ~90 MB.
  useEffect(() => {
    if (source) preloadBackgroundModel();
  }, [source]);
  useEffect(() => {
    if (variant !== 'page') return;
    const conn = (
      navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    if (conn?.saveData || (conn?.effectiveType && conn.effectiveType !== '4g')) return;
    const idle =
      (window as Window & { requestIdleCallback?: (cb: () => void) => number })
        .requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    idle(() => preloadBackgroundModel());
  }, [variant]);

  useEffect(() => {
    onActiveChange?.(Boolean(source));
  }, [source, onActiveChange]);

  const run = async () => {
    if (!source) return;
    setBusy(true);
    setProgress(5);
    setStage('Loading AI model…');
    try {
      const blob = await removeImageBackground(
        source.file,
        (stageLabel, pct) => {
          setStage(stageLabel);
          setProgress(Math.max(5, Math.min(99, pct)));
        },
        'isnet',
        EDGE_PRESETS.find((p) => p.id === edge)!.value,
      );
      const img = await loadImageElement(blob);
      const res = await blobToResult(blob, img.naturalWidth, img.naturalHeight, 'png', source.name);
      setCutout(res);
      setProgress(100);
      toast.success('Background removed!');
    } catch (e) {
      console.error('Background removal failed:', e);
      if (e instanceof UnsupportedImageError) {
        toast.error(e.message);
      } else if (!navigator.onLine) {
        toast.error(
          'You appear to be offline. The AI model needs to load once before it can run.',
        );
      } else if (e instanceof ModelDownloadError) {
        // Finished parts are cached, so another try picks up where this one stopped.
        toast.error(
          'Your connection dropped while loading the AI model. Please click Remove background again to continue.',
        );
      } else {
        toast.error('Background removal failed. Please try again with a different image.');
      }
    } finally {
      setBusy(false);
    }
  };

  // Re-composite whenever the cutout or the chosen background changes. The
  // colour input fires continuously while dragging, so wait for a pause first.
  useEffect(() => {
    if (!cutout) return;
    if (!bg) {
      setComposited((prev) => {
        if (prev) URL.revokeObjectURL(prev.url);
        return null;
      });
      return;
    }
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        const res = await applyBackground(cutout.blob, bg, 'png');
        if (cancelled) {
          URL.revokeObjectURL(res.url);
          return;
        }
        setComposited((prev) => {
          if (prev) URL.revokeObjectURL(prev.url);
          return { ...res, name: cutout.name };
        });
      } catch (e) {
        console.error('Compositing background failed:', e);
        toast.error('Could not apply that background.');
      }
    }, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [cutout, bg]);

  const applyRefined = async (blob: Blob) => {
    if (!source) return;
    const img = await loadImageElement(blob);
    const res = await blobToResult(
      blob,
      img.naturalWidth,
      img.naturalHeight,
      'png',
      source.name,
    );
    setCutout(res);
    setRefining(false);
    toast.success('Cutout updated');
  };

  const reset = () => {
    clear();
    setCutout(null);
    setComposited(null);
    setBg(null);
    setRefining(false);
    setProgress(0);
  };

  if (!source) {
    return (
      <GlassCard
        className={variant === 'hero' ? 'flex h-full flex-col p-4 sm:p-5' : undefined}
      >
        {/* In the hero the card stretches to match the demo beside it, so the
            drop target grows with it instead of leaving dead space below. */}
        <div
          className={variant === 'hero' ? 'flex flex-1 flex-col' : undefined}
          onPointerEnter={() => preloadBackgroundModel()}
        >
          <Dropzone onFiles={addFiles} className={variant === 'hero' ? 'flex-1' : undefined} />
        </div>
      </GlassCard>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
      {/* Both cards stretch to the taller one; the info chips (left) and the
          download buttons (right) sit on the bottom edge so they line up. */}
      <GlassCard className={result && !refining ? 'flex flex-col' : undefined}>
        {refining && result ? (
          <CutoutEditor
            originalUrl={source.url}
            cutoutUrl={cutout!.url}
            onApply={applyRefined}
            onCancel={() => setRefining(false)}
          />
        ) : result ? (
          <>
            <BeforeAfterSlider before={source.url} after={result.url} afterTransparent={!bg} />
            <ResultInfo result={result} className="mt-auto pt-4" />
          </>
        ) : (
          <ProcessingOverlay active={busy} label={stage || 'Removing background…'}>
            <div className="checkerboard overflow-hidden rounded-2xl border border-white/20">
              <img
                src={source.url}
                alt={source.name}
                className="mx-auto max-h-[460px] w-full object-contain"
              />
            </div>
          </ProcessingOverlay>
        )}
      </GlassCard>

      <div className="flex flex-col gap-4">
        <GlassCard className={result ? 'flex flex-1 flex-col' : undefined}>
          <h3 className="mb-3 font-display font-bold text-slate-800 dark:text-slate-100">
            {result ? 'Export' : 'Ready to process'}
          </h3>

          {!result && (
            <div className="mb-4">
              <p className="label flex items-center gap-1.5">
                <Scissors className="h-3.5 w-3.5" /> Edge cleanup
              </p>
              <div className="grid grid-cols-3 gap-1 rounded-xl border border-slate-200 p-1 dark:border-white/10">
                {EDGE_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setEdge(p.id)}
                    disabled={busy}
                    className={cn(
                      'rounded-lg px-2 py-1.5 text-sm font-semibold transition disabled:opacity-50',
                      edge === p.id
                        ? 'bg-brand-500 text-white'
                        : 'text-slate-600 hover:bg-slate-500/10 dark:text-slate-300',
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {EDGE_PRESETS.find((p) => p.id === edge)!.note}
              </p>
            </div>
          )}

          {busy && (
            <div className="mb-4">
              <div className="mb-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Wand2 className="h-4 w-4 animate-pulse text-brand-500" />
                {stage}
              </div>
              <ProgressBar value={progress} />
            </div>
          )}

          {!result ? (
            <Button onClick={() => run()} loading={busy} className="w-full">
              <Scissors className="h-4 w-4" /> Remove background
            </Button>
          ) : (
            <>
              {!refining && (
                <Button
                  variant="ghost"
                  onClick={() => setRefining(true)}
                  className="mb-4 w-full"
                >
                  <Wand2 className="h-4 w-4" /> Refine cutout
                </Button>
              )}
              {!refining && (
                <div className="mb-4">
                  <BackgroundPicker value={bg} onChange={setBg} />
                </div>
              )}
              <div className="mt-auto">
                <ResultPanel
                  result={result}
                  transparent={!bg}
                  compact
                  formats={bg ? ['png', 'jpeg', 'webp'] : ['png', 'webp']}
                  onReset={reset}
                />
              </div>
            </>
          )}
        </GlassCard>

        {!result && (
          <Button variant="ghost" onClick={reset}>
            Choose a different image
          </Button>
        )}
      </div>
    </div>
  );
}
