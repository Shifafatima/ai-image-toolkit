import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Image as ImageIcon, Palette, Upload, Droplets, Wand2 } from 'lucide-react';
import { ToolShell, ToolGrid } from '@/components/layout/ToolShell';
import { Dropzone } from '@/components/ui/Dropzone';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Slider } from '@/components/ui/Slider';
import { ProcessingOverlay } from '@/components/ui/ProcessingOverlay';
import { ResultPanel } from '@/components/ui/ResultPanel';
import { useImageUpload } from '@/hooks/useImageUpload';
import { applyBackground, loadImageElement } from '@/lib/image';
import { removeImageBackground } from '@/lib/bgRemoval';
import { GRADIENT_PRESETS, SOLID_COLORS } from '@/lib/presets';
import { moduleBySlug } from '@/lib/modules';
import { cn } from '@/lib/cn';
import type { BackgroundMode, ProcessedResult } from '@/types';

const meta = moduleBySlug('background-editor')!;

export function BackgroundEditor({ color: initialColor = '#6366f1' }: { color?: string } = {}) {
  const { images, addFiles, clear } = useImageUpload();
  const source = images[0];
  const [mode, setMode] = useState<BackgroundMode>('color');
  const [color, setColor] = useState(initialColor);
  const [gradient, setGradient] = useState(GRADIENT_PRESETS[0]);
  const [angle, setAngle] = useState(135);
  const [blur, setBlur] = useState(16);
  const [bgImage, setBgImage] = useState<string | null>(null);
  const [cutout, setCutout] = useState<string | null>(null);
  const [stage, setStage] = useState('');
  const [result, setResult] = useState<ProcessedResult | null>(null);
  const [busy, setBusy] = useState(false);

  // Generate the transparent cutout once per source.
  useEffect(() => {
    if (!source) return;
    setCutout(null);
    setResult(null);
    let cancelled = false;
    (async () => {
      setBusy(true);
      setStage('Isolating subject with AI…');
      try {
        // Go through the shared pipeline, not the model directly: it self-hosts
        // the model and — critically here — refines the cutout's edges. A soft
        // halo is far more obvious once you composite onto a new background.
        const blob = await removeImageBackground(source.file, (label) => setStage(label));
        if (!cancelled) setCutout(URL.createObjectURL(blob));
      } catch {
        if (!cancelled) toast.error('Could not isolate subject.');
      } finally {
        if (!cancelled) setBusy(false);
      }
    })();
  }, [source]);

  const render = async () => {
    if (!cutout || !source) return;
    setBusy(true);
    setStage('Compositing background…');
    try {
      let res: ProcessedResult;
      if (mode === 'color') {
        res = await applyBackground(cutout, { kind: 'color', color });
      } else if (mode === 'gradient') {
        res = await applyBackground(cutout, {
          kind: 'gradient',
          from: gradient.from,
          to: gradient.to,
          angle,
        });
      } else if (mode === 'blur') {
        res = await applyBackground(cutout, { kind: 'blur', src: source.url, radius: blur });
      } else {
        if (!bgImage) {
          toast.error('Upload a background image first.');
          setBusy(false);
          return;
        }
        res = await applyBackground(cutout, { kind: 'image', src: bgImage });
      }
      setResult(res);
    } catch {
      toast.error('Render failed.');
    } finally {
      setBusy(false);
    }
  };

  const onBgUpload = async (files: File[]) => {
    const img = await loadImageElement(files[0]);
    void img;
    setBgImage(URL.createObjectURL(files[0]));
    setMode('image');
  };

  const reset = () => {
    clear();
    setResult(null);
    setCutout(null);
    setBgImage(null);
  };

  const tabs: { id: BackgroundMode; label: string; icon: typeof Palette }[] = [
    { id: 'color', label: 'Color', icon: Palette },
    { id: 'gradient', label: 'Gradient', icon: Droplets },
    { id: 'image', label: 'Image', icon: Upload },
    { id: 'blur', label: 'Blur', icon: Wand2 },
  ];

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
              <div className="mb-4 grid grid-cols-4 gap-1.5">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setMode(t.id)}
                    className={cn(
                      'flex flex-col items-center gap-1 rounded-xl border px-2 py-2.5 text-xs font-semibold transition',
                      mode === t.id
                        ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                        : 'border-slate-200 hover:bg-slate-500/5 dark:border-white/10',
                    )}
                  >
                    <t.icon className="h-4 w-4" />
                    {t.label}
                  </button>
                ))}
              </div>

              {mode === 'color' && (
                <div>
                  <p className="label">Background color</p>
                  <div className="mb-3 flex flex-wrap gap-2">
                    {SOLID_COLORS.map((c) => (
                      <button
                        key={c}
                        onClick={() => setColor(c)}
                        style={{ background: c }}
                        className={cn(
                          'h-8 w-8 rounded-lg border-2 transition',
                          color === c ? 'border-brand-500 scale-110' : 'border-white/40',
                        )}
                      />
                    ))}
                  </div>
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="h-10 w-full cursor-pointer rounded-lg border border-slate-200 dark:border-white/10"
                  />
                </div>
              )}

              {mode === 'gradient' && (
                <div>
                  <p className="label">Gradient preset</p>
                  <div className="mb-3 grid grid-cols-3 gap-2">
                    {GRADIENT_PRESETS.map((g) => (
                      <button
                        key={g.name}
                        onClick={() => setGradient(g)}
                        style={{ backgroundImage: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
                        className={cn(
                          'h-12 rounded-lg border-2 text-[10px] font-bold text-white transition',
                          gradient.name === g.name ? 'border-brand-500 scale-105' : 'border-transparent',
                        )}
                      >
                        {g.name}
                      </button>
                    ))}
                  </div>
                  <Slider label="Angle" value={angle} min={0} max={360} suffix="°" onChange={setAngle} />
                </div>
              )}

              {mode === 'image' && (
                <div>
                  <Dropzone onFiles={onBgUpload} compact label="Upload background" />
                  {bgImage && (
                    <img src={bgImage} alt="bg" className="mt-3 h-24 w-full rounded-lg object-cover" />
                  )}
                </div>
              )}

              {mode === 'blur' && (
                <Slider label="Blur radius" value={blur} min={2} max={40} suffix="px" onChange={setBlur} />
              )}

              <Button onClick={render} loading={busy} disabled={!cutout} className="mt-5 w-full">
                <ImageIcon className="h-4 w-4" /> Apply background
              </Button>
            </GlassCard>
            <Button variant="ghost" onClick={reset}>
              Choose a different image
            </Button>
          </div>

          <GlassCard>
            {result ? (
              <ProcessingOverlay active={busy} label={stage}>
                <ResultPanel result={result} onReset={reset} />
              </ProcessingOverlay>
            ) : (
              <ProcessingOverlay active={busy || !cutout} label={stage || 'Preparing…'}>
                <div className="checkerboard overflow-hidden rounded-2xl border border-white/20">
                  <img
                    src={cutout ?? source.url}
                    alt={cutout ? 'cutout' : source.name}
                    className="mx-auto max-h-[460px] w-full object-contain"
                  />
                </div>
              </ProcessingOverlay>
            )}
          </GlassCard>
        </ToolGrid>
      )}
    </ToolShell>
  );
}
