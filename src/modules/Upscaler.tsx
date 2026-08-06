import { useState } from 'react';
import toast from 'react-hot-toast';
import { Sparkles } from 'lucide-react';
import { ToolShell, ToolGrid } from '@/components/layout/ToolShell';
import { Dropzone } from '@/components/ui/Dropzone';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Slider } from '@/components/ui/Slider';
import { Spinner } from '@/components/ui/Progress';
import { ResultPanel } from '@/components/ui/ResultPanel';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';
import { useImageUpload } from '@/hooks/useImageUpload';
import { upscaleImage } from '@/lib/image';
import { moduleBySlug } from '@/lib/modules';
import { cn } from '@/lib/cn';
import type { ProcessedResult } from '@/types';

const meta = moduleBySlug('upscaler')!;

export function Upscaler() {
  const { images, addFiles, clear } = useImageUpload();
  const source = images[0];
  const [scale, setScale] = useState<2 | 4>(2);
  const [sharpness, setSharpness] = useState(35);
  const [result, setResult] = useState<ProcessedResult | null>(null);
  const [busy, setBusy] = useState(false);

  const run = async () => {
    if (!source) return;
    setBusy(true);
    try {
      // Yield so the spinner paints before the heavy convolution.
      await new Promise((r) => setTimeout(r, 50));
      const res = await upscaleImage(source.url, scale, sharpness / 100);
      setResult(res);
      toast.success(`Upscaled to ${scale}× (${res.width}×${res.height})`);
    } catch {
      toast.error('Upscale failed.');
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    clear();
    setResult(null);
  };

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
              <p className="label">Scale factor</p>
              <div className="grid grid-cols-2 gap-2">
                {([2, 4] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => setScale(s)}
                    className={cn(
                      'rounded-xl border py-3 text-base font-bold transition',
                      scale === s
                        ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                        : 'border-slate-200 hover:bg-slate-500/5 dark:border-white/10',
                    )}
                  >
                    {s}×
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-slate-400">
                {source.width}×{source.height} → {source.width * scale}×
                {source.height * scale}
              </p>
              <div className="mt-5">
                <Slider
                  label="Sharpness"
                  value={sharpness}
                  min={0}
                  max={100}
                  suffix="%"
                  onChange={setSharpness}
                />
              </div>
              <Button onClick={run} loading={busy} className="mt-5 w-full">
                <Sparkles className="h-4 w-4" /> Enhance {scale}×
              </Button>
            </GlassCard>
            <Button variant="ghost" onClick={reset}>
              Choose a different image
            </Button>
          </div>

          <GlassCard>
            {busy ? (
              <Spinner label="Enhancing — applying interpolation & sharpening…" />
            ) : result ? (
              <div className="flex flex-col gap-4">
                <BeforeAfterSlider before={source.url} after={result.url} />
                <ResultPanel result={result} onReset={reset} />
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-slate-100 dark:bg-white/5">
                <img
                  src={source.url}
                  alt={source.name}
                  className="mx-auto max-h-[460px] w-full object-contain"
                />
              </div>
            )}
          </GlassCard>
        </ToolGrid>
      )}
    </ToolShell>
  );
}
