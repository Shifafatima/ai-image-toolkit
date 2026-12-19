import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { ArrowRight } from 'lucide-react';
import { ToolShell, ToolGrid } from '@/components/layout/ToolShell';
import { Dropzone } from '@/components/ui/Dropzone';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Slider } from '@/components/ui/Slider';
import { ResultPanel } from '@/components/ui/ResultPanel';
import { useImageUpload } from '@/hooks/useImageUpload';
import { compressImage, compressToTarget, formatBytes } from '@/lib/image';
import { moduleBySlug } from '@/lib/modules';
import { cn } from '@/lib/cn';
import type { ImageFormat, ProcessedResult } from '@/types';

const meta = moduleBySlug('compressor')!;

/** Target-size presets in KB (0 = off, use the quality slider). */
const TARGETS = [0, 20, 30, 50, 100, 200, 500, 1024];
const targetLabel = (kb: number) => (kb === 0 ? 'Off' : kb >= 1024 ? `${kb / 1024} MB` : `${kb} KB`);

interface Props {
  /** Pre-select a target size, e.g. 50 for "compress image to 50KB". */
  targetKB?: number;
  format?: ImageFormat;
}

export function Compressor({ targetKB: initialTarget = 0, format: initialFormat = 'jpeg' }: Props = {}) {
  const { images, addFiles, clear } = useImageUpload();
  const source = images[0];
  const [quality, setQuality] = useState(70);
  const [format, setFormat] = useState<ImageFormat>(initialFormat);
  const [targetKB, setTargetKB] = useState(initialTarget);
  const [missedTarget, setMissedTarget] = useState(false);
  const [maxWidth, setMaxWidth] = useState(0);
  const [result, setResult] = useState<ProcessedResult | null>(null);
  const [busy, setBusy] = useState(false);

  // Live preview — debounced recompress whenever controls change.
  useEffect(() => {
    if (!source) return;
    let cancelled = false;
    setBusy(true);
    const t = setTimeout(async () => {
      try {
        if (targetKB > 0) {
          const res = await compressToTarget(source.url, targetKB * 1024, format, maxWidth || undefined);
          if (!cancelled) {
            setResult(res);
            setMissedTarget(!res.hitTarget);
          }
        } else {
          const res = await compressImage(source.url, quality / 100, format, maxWidth || undefined);
          if (!cancelled) {
            setResult(res);
            setMissedTarget(false);
          }
        }
      } catch {
        if (!cancelled) toast.error('Compression failed.');
      } finally {
        if (!cancelled) setBusy(false);
      }
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [source, quality, format, maxWidth, targetKB]);

  const reset = () => {
    clear();
    setResult(null);
  };

  const savings =
    source && result ? Math.round(((source.size - result.size) / source.size) * 100) : 0;

  return (
    <ToolShell {...meta}>
      {!source ? (
        <GlassCard>
          <Dropzone onFiles={addFiles} />
        </GlassCard>
      ) : (
        <ToolGrid>
          <div className="flex flex-col gap-4">
            <GlassCard>
              <p className="label">Target file size</p>
              <div className="mb-5 grid grid-cols-4 gap-2">
                {TARGETS.map((kb) => (
                  <button
                    key={kb}
                    onClick={() => setTargetKB(kb)}
                    className={cn(
                      'rounded-xl border px-2 py-2 text-xs font-semibold transition',
                      targetKB === kb
                        ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                        : 'border-slate-200 hover:bg-slate-500/5 dark:border-white/10',
                    )}
                  >
                    {targetLabel(kb)}
                  </button>
                ))}
              </div>
              {targetKB === 0 ? (
                <Slider
                  label="Quality"
                  value={quality}
                  min={10}
                  max={100}
                  suffix="%"
                  onChange={setQuality}
                />
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Quality is chosen automatically to stay under {targetLabel(targetKB)}.
                </p>
              )}
              <div className="mt-5">
                <p className="label">Output format</p>
                <div className="grid grid-cols-3 gap-2">
                  {(['jpeg', 'webp', 'png'] as ImageFormat[]).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFormat(f)}
                      className={cn(
                        'rounded-xl border px-3 py-2 text-sm font-semibold uppercase transition',
                        format === f
                          ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                          : 'border-slate-200 hover:bg-slate-500/5 dark:border-white/10',
                      )}
                    >
                      {f === 'jpeg' ? 'jpg' : f}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-5">
                <Slider
                  label="Max width (0 = original)"
                  value={maxWidth}
                  min={0}
                  max={Math.max(4000, source.width)}
                  step={100}
                  suffix="px"
                  onChange={setMaxWidth}
                />
              </div>
            </GlassCard>

            <GlassCard>
              <p className="label">Size comparison</p>
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 rounded-xl bg-slate-500/5 p-3 text-center">
                  <p className="text-xs text-slate-400">Original</p>
                  <p className="font-display text-lg font-bold text-slate-700 dark:text-slate-200">
                    {formatBytes(source.size)}
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-slate-400" />
                <div className="flex-1 rounded-xl bg-emerald-500/10 p-3 text-center">
                  <p className="text-xs text-emerald-500">Compressed</p>
                  <p className="font-display text-lg font-bold text-emerald-600 dark:text-emerald-400">
                    {result ? formatBytes(result.size) : '…'}
                  </p>
                </div>
              </div>
              {result && (
                <p className="mt-3 text-center text-sm font-bold text-emerald-600 dark:text-emerald-400">
                  {savings >= 0 ? `You saved ${savings}%` : `${-savings}% larger, try a lower quality`}
                </p>
              )}
              {result && targetKB > 0 && (
                <p
                  className={cn(
                    'mt-2 text-center text-xs font-semibold',
                    missedTarget ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400',
                  )}
                >
                  {missedTarget
                    ? `Couldn't reach ${targetLabel(targetKB)}. Try JPG or WEBP, or crop the image.`
                    : `✓ Under ${targetLabel(targetKB)}`}
                </p>
              )}
            </GlassCard>
            <Button variant="ghost" onClick={reset}>
              Choose a different image
            </Button>
          </div>

          <GlassCard>
            {result && (
              <ResultPanel
                result={result}
                formats={[format]}
                originalSize={source.size}
              />
            )}
            {busy && !result && (
              <p className="py-12 text-center text-sm text-slate-400">Compressing…</p>
            )}
          </GlassCard>
        </ToolGrid>
      )}
    </ToolShell>
  );
}
