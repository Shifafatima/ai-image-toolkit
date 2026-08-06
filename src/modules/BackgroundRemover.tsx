import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Scissors, SlidersHorizontal, Wand2 } from 'lucide-react';
import { ToolShell } from '@/components/layout/ToolShell';
import { Dropzone } from '@/components/ui/Dropzone';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { ProgressBar } from '@/components/ui/Progress';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';
import { ResultPanel } from '@/components/ui/ResultPanel';
import { CutoutEditor } from '@/components/ui/CutoutEditor';
import { useImageUpload } from '@/hooks/useImageUpload';
import { blobToResult, loadImageElement } from '@/lib/image';
import {
  detectDevice,
  removeImageBackground,
  UnsupportedImageError,
  type BgQuality,
} from '@/lib/bgRemoval';
import { moduleBySlug } from '@/lib/modules';
import { cn } from '@/lib/cn';
import type { ProcessedResult } from '@/types';

const meta = moduleBySlug('background-remover')!;

const QUALITIES: { id: BgQuality; label: string; note: string }[] = [
  { id: 'fast', label: 'Fast', note: 'Quantized model, ~44 MB. Quickest, weakest masks.' },
  { id: 'balanced', label: 'Balanced', note: 'fp16 model, ~88 MB. Best speed-to-quality trade.' },
  {
    id: 'best',
    label: 'Best',
    note: 'Full-precision model, ~176 MB downloaded on first use. Handles dark, low-contrast subjects better.',
  },
];

export function BackgroundRemover() {
  const { images, addFiles, clear } = useImageUpload();
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState('');
  const [result, setResult] = useState<ProcessedResult | null>(null);
  const [quality, setQuality] = useState<BgQuality>('balanced');
  const [refining, setRefining] = useState(false);

  const source = images[0];

  // Default to the model that suits this browser's inference backend.
  useEffect(() => {
    detectDevice().then((device) => setQuality(device === 'gpu' ? 'balanced' : 'fast'));
  }, []);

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
        quality,
      );
      const img = await loadImageElement(blob);
      const res = await blobToResult(blob, img.naturalWidth, img.naturalHeight, 'png', source.name);
      setResult(res);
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
      } else {
        toast.error('Background removal failed. Please try again with a different image.');
      }
    } finally {
      setBusy(false);
    }
  };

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
    setResult(res);
    setRefining(false);
    toast.success('Cutout updated');
  };

  const reset = () => {
    clear();
    setResult(null);
    setRefining(false);
    setProgress(0);
  };

  return (
    <ToolShell {...meta}>
      {!source ? (
        <GlassCard>
          <Dropzone onFiles={addFiles} />
          <p className="mt-4 text-center text-xs text-slate-400">
            The first run downloads a small AI model and caches it for instant
            reuse. Nothing ever leaves your device.
          </p>
        </GlassCard>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <GlassCard>
            {refining && result ? (
              <CutoutEditor
                originalUrl={source.url}
                cutoutUrl={result.url}
                onApply={applyRefined}
                onCancel={() => setRefining(false)}
              />
            ) : result ? (
              <BeforeAfterSlider before={source.url} after={result.url} afterTransparent />
            ) : (
              <div className="checkerboard overflow-hidden rounded-2xl border border-white/20">
                <img
                  src={source.url}
                  alt={source.name}
                  className="mx-auto max-h-[460px] w-full object-contain"
                />
              </div>
            )}
          </GlassCard>

          <div className="flex flex-col gap-4">
            <GlassCard>
              <h3 className="mb-3 font-display font-bold text-slate-800 dark:text-slate-100">
                {result ? 'Export' : 'Ready to process'}
              </h3>

              {!result && (
                <div className="mb-4">
                  <p className="label flex items-center gap-1.5">
                    <SlidersHorizontal className="h-3.5 w-3.5" /> Mask quality
                  </p>
                  <div className="grid grid-cols-3 gap-1 rounded-xl border border-slate-200 p-1 dark:border-white/10">
                    {QUALITIES.map((q) => (
                      <button
                        key={q.id}
                        onClick={() => setQuality(q.id)}
                        disabled={busy}
                        className={cn(
                          'rounded-lg px-2 py-1.5 text-sm font-semibold transition disabled:opacity-50',
                          quality === q.id
                            ? 'bg-brand-500 text-white'
                            : 'text-slate-600 hover:bg-slate-500/10 dark:text-slate-300',
                        )}
                      >
                        {q.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {QUALITIES.find((q) => q.id === quality)!.note}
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
                <Button onClick={run} loading={busy} className="w-full">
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
                  <ResultPanel
                    result={result}
                    transparent
                    formats={['png', 'webp']}
                    onReset={reset}
                  />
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
      )}
    </ToolShell>
  );
}
