import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Type, ImageIcon } from 'lucide-react';
import { ToolShell, ToolGrid } from '@/components/layout/ToolShell';
import { Dropzone } from '@/components/ui/Dropzone';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Slider } from '@/components/ui/Slider';
import { ResultPanel } from '@/components/ui/ResultPanel';
import { useImageUpload } from '@/hooks/useImageUpload';
import { addTextWatermark, addLogoWatermark } from '@/lib/image';
import { moduleBySlug } from '@/lib/modules';
import { cn } from '@/lib/cn';
import type { ProcessedResult, WatermarkPosition } from '@/types';

const meta = moduleBySlug('watermark')!;

const POSITIONS: WatermarkPosition[] = [
  'top-left',
  'top-center',
  'top-right',
  'center-left',
  'center',
  'center-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
];

export function Watermark() {
  const { images, addFiles, clear } = useImageUpload();
  const source = images[0];
  const [type, setType] = useState<'text' | 'logo'>('text');
  const [text, setText] = useState('© PixelForge');
  const [color, setColor] = useState('#ffffff');
  const [position, setPosition] = useState<WatermarkPosition>('bottom-right');
  const [opacity, setOpacity] = useState(70);
  const [fontSize, setFontSize] = useState(48);
  const [logoScale, setLogoScale] = useState(20);
  const [logo, setLogo] = useState<string | null>(null);
  const [result, setResult] = useState<ProcessedResult | null>(null);
  const [busy, setBusy] = useState(false);

  // Live preview, debounced.
  useEffect(() => {
    if (!source) return;
    let cancelled = false;
    const t = setTimeout(async () => {
      setBusy(true);
      try {
        let res: ProcessedResult;
        if (type === 'text') {
          res = await addTextWatermark(source.url, {
            text,
            position,
            opacity: opacity / 100,
            fontSize,
            color,
            padding: 30,
          });
        } else {
          if (!logo) {
            setBusy(false);
            return;
          }
          res = await addLogoWatermark(source.url, {
            logoSrc: logo,
            position,
            opacity: opacity / 100,
            scale: logoScale / 100,
            padding: 30,
          });
        }
        if (!cancelled) setResult(res);
      } catch {
        if (!cancelled) toast.error('Watermark failed.');
      } finally {
        if (!cancelled) setBusy(false);
      }
    }, 200);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [source, type, text, color, position, opacity, fontSize, logoScale, logo]);

  const reset = () => {
    clear();
    setResult(null);
    setLogo(null);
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
              <div className="mb-4 grid grid-cols-2 gap-2">
                {(['text', 'logo'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setType(t)}
                    className={cn(
                      'flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-semibold capitalize transition',
                      type === t
                        ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                        : 'border-slate-200 hover:bg-slate-500/5 dark:border-white/10',
                    )}
                  >
                    {t === 'text' ? <Type className="h-4 w-4" /> : <ImageIcon className="h-4 w-4" />}
                    {t}
                  </button>
                ))}
              </div>

              {type === 'text' ? (
                <div className="space-y-3">
                  <div>
                    <label className="label">Watermark text</label>
                    <input
                      className="input"
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                    />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <label className="label">Color</label>
                      <input
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="h-10 w-full cursor-pointer rounded-lg border border-slate-200 dark:border-white/10"
                      />
                    </div>
                  </div>
                  <Slider label="Font size" value={fontSize} min={16} max={140} suffix="px" onChange={setFontSize} />
                </div>
              ) : (
                <div className="space-y-3">
                  <Dropzone onFiles={(f) => setLogo(URL.createObjectURL(f[0]))} compact label="Upload logo (PNG)" />
                  {logo && <img src={logo} alt="logo" className="h-16 rounded-lg bg-slate-500/10 p-2" />}
                  <Slider label="Logo size" value={logoScale} min={5} max={60} suffix="%" onChange={setLogoScale} />
                </div>
              )}
            </GlassCard>

            <GlassCard>
              <p className="label">Position</p>
              <div className="mx-auto grid w-32 grid-cols-3 gap-1.5">
                {POSITIONS.map((p) => (
                  <button
                    key={p}
                    onClick={() => setPosition(p)}
                    className={cn(
                      'aspect-square rounded-md border transition',
                      position === p
                        ? 'border-brand-500 bg-brand-500'
                        : 'border-slate-300 hover:bg-slate-500/10 dark:border-white/15',
                    )}
                  />
                ))}
              </div>
              <div className="mt-4">
                <Slider label="Opacity" value={opacity} min={5} max={100} suffix="%" onChange={setOpacity} />
              </div>
            </GlassCard>
            <Button variant="ghost" onClick={reset}>
              Choose a different image
            </Button>
          </div>

          <GlassCard>
            {result ? (
              <ResultPanel result={result} onReset={reset} />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-white/20 bg-slate-100 dark:bg-white/5">
                <img src={source.url} alt={source.name} className="mx-auto max-h-[460px] w-full object-contain" />
              </div>
            )}
            {busy && <p className="mt-2 text-center text-xs text-slate-400">Rendering preview…</p>}
          </GlassCard>
        </ToolGrid>
      )}
    </ToolShell>
  );
}
