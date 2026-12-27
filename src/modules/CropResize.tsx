import { useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Check } from 'lucide-react';
import { ToolShell, ToolGrid } from '@/components/layout/ToolShell';
import { Dropzone } from '@/components/ui/Dropzone';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { ResultPanel } from '@/components/ui/ResultPanel';
import { useImageUpload } from '@/hooks/useImageUpload';
import { cropImage } from '@/lib/image';
import { ASPECT_PRESETS, SOCIAL_PRESETS } from '@/lib/presets';
import { moduleBySlug } from '@/lib/modules';
import { cn } from '@/lib/cn';
import type { Crop, ProcessedResult } from '@/types';
import type { ToolPreset } from '@/seo/content';

const meta = moduleBySlug('crop-resize')!;

export function CropResize({ width: outW, height: outH, format = 'png' }: ToolPreset = {}) {
  const { images, addFiles, clear } = useImageUpload();
  const source = images[0];
  // A landing page can fix the output size (e.g. 1280×720); the crop is locked to its ratio.
  const fixed = outW && outH ? { width: outW, height: outH } : undefined;
  const [ratio, setRatio] = useState<number | null>(fixed ? fixed.width / fixed.height : null);
  const [crop, setCrop] = useState<Crop>({ x: 0, y: 0, width: 0, height: 0 });
  // Optional output size typed by the visitor. One side alone follows the crop's shape.
  const [size, setSize] = useState({ w: 0, h: 0 });
  const chooseSize = (w: number, h: number) => {
    setSize({ w, h });
    if (w && h) setRatio(w / h);
  };
  const chooseRatio = (r: number | null) => {
    setSize({ w: 0, h: 0 });
    setRatio(r);
  };
  const shape = crop.width && crop.height ? crop.width / crop.height : 1;
  const out =
    fixed ??
    (size.w || size.h
      ? {
          width: size.w || Math.max(1, Math.round(size.h * shape)),
          height: size.h || Math.max(1, Math.round(size.w / shape)),
        }
      : undefined);
  const [result, setResult] = useState<ProcessedResult | null>(null);
  const [busy, setBusy] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const [display, setDisplay] = useState({ w: 0, h: 0 });
  const drag = useRef<{
    mode: string;
    sx: number;
    sy: number;
    start: Crop;
  } | null>(null);

  // Initialize crop to centered 80% when image loads or ratio changes.
  useEffect(() => {
    if (!source) return;
    const { width, height } = source;
    let cw = width * 0.8;
    let ch = height * 0.8;
    if (ratio) {
      if (cw / ch > ratio) cw = ch * ratio;
      else ch = cw / ratio;
    }
    setCrop({
      x: (width - cw) / 2,
      y: (height - ch) / 2,
      width: cw,
      height: ch,
    });
  }, [source, ratio]);

  const scale = useMemo(
    () => (source && display.w ? display.w / source.width : 1),
    [source, display.w],
  );

  const onImgLoad = () => {
    if (imgRef.current) {
      setDisplay({
        w: imgRef.current.clientWidth,
        h: imgRef.current.clientHeight,
      });
    }
  };

  useEffect(() => {
    const handler = () => onImgLoad();
    window.addEventListener('resize', handler);
    return () => window.removeEventListener('resize', handler);
  }, []);

  const startDrag = (mode: string) => (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    drag.current = { mode, sx: e.clientX, sy: e.clientY, start: { ...crop } };
  };

  useEffect(() => {
    const move = (e: PointerEvent) => {
      if (!drag.current || !source) return;
      const { mode, sx, sy, start } = drag.current;
      const dx = (e.clientX - sx) / scale;
      const dy = (e.clientY - sy) / scale;
      let { x, y, width, height } = start;
      const W = source.width;
      const H = source.height;

      if (mode === 'move') {
        x = Math.max(0, Math.min(W - width, start.x + dx));
        y = Math.max(0, Math.min(H - height, start.y + dy));
      } else {
        if (mode.includes('e')) width = start.width + dx;
        if (mode.includes('s')) height = start.height + dy;
        if (mode.includes('w')) {
          width = start.width - dx;
          x = start.x + dx;
        }
        if (mode.includes('n')) {
          height = start.height - dy;
          y = start.y + dy;
        }
        if (ratio) {
          if (mode.includes('e') || mode.includes('w')) height = width / ratio;
          else width = height * ratio;
        }
        width = Math.max(20, width);
        height = Math.max(20, height);
        x = Math.max(0, Math.min(x, W - width));
        y = Math.max(0, Math.min(y, H - height));
      }
      setCrop({ x, y, width, height });
    };
    const up = () => (drag.current = null);
    // Pointer events cover mouse, touch and pen.
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, [scale, ratio, source]);

  const apply = async () => {
    if (!source) return;
    setBusy(true);
    try {
      const res = await cropImage(
        source.url,
        {
          x: Math.round(crop.x),
          y: Math.round(crop.y),
          width: Math.round(crop.width),
          height: Math.round(crop.height),
        },
        format,
        0.92,
        out,
      );
      setResult(res);
      toast.success(out ? `Resized to ${out.width} × ${out.height}` : 'Cropped!');
    } catch {
      toast.error('Crop failed.');
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    clear();
    setResult(null);
  };

  const handles = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];

  return (
    <ToolShell {...meta}>
      {!source ? (
        <GlassCard>
          <Dropzone onFiles={addFiles} />
        </GlassCard>
      ) : result ? (
        <GlassCard className="mx-auto max-w-3xl">
          <ResultPanel result={result} onReset={reset} originalSize={source.size} />
        </GlassCard>
      ) : (
        <ToolGrid>
          <div className="flex flex-col gap-4">
            {/* With a fixed output size the ratio is locked, so ratio pickers would only distort it. */}
            {!fixed && (
              <>
                <GlassCard>
                  <h3 className="label">Aspect ratio</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {ASPECT_PRESETS.map((p) => (
                      <button
                        key={p.label}
                        onClick={() => chooseRatio(p.ratio)}
                        className={cn(
                          'rounded-xl border px-3 py-2 text-sm font-semibold transition',
                          ratio === p.ratio
                            ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                            : 'border-slate-200 hover:bg-slate-500/5 dark:border-white/10',
                        )}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </GlassCard>

                <GlassCard>
                  <h3 className="label">Social presets</h3>
                  <div className="flex flex-wrap gap-2">
                    {SOCIAL_PRESETS.map((s) => (
                      <button
                        key={s.label}
                        onClick={() => chooseSize(s.width, s.height)}
                        className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold transition hover:bg-slate-500/5 dark:border-white/10"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </GlassCard>

                <GlassCard>
                  <h3 className="label">Output size (px, optional)</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {(['w', 'h'] as const).map((k) => (
                      <label key={k} className="label">
                        {k === 'w' ? 'Width' : 'Height'}
                        <input
                          type="number"
                          min={1}
                          max={10000}
                          inputMode="numeric"
                          placeholder="Same as crop"
                          className="input mt-1"
                          value={size[k] || ''}
                          onChange={(e) => {
                            const v = Math.min(10000, Math.max(0, Math.round(Number(e.target.value) || 0)));
                            chooseSize(k === 'w' ? v : size.w, k === 'h' ? v : size.h);
                          }}
                        />
                      </label>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    Fill in both to lock the crop to that shape, or one and the other follows.
                  </p>
                </GlassCard>
              </>
            )}

            <GlassCard>
              <h3 className="label">Crop dimensions (px)</h3>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Width</label>
                  <input
                    type="number"
                    className="input"
                    value={Math.round(crop.width)}
                    onChange={(e) =>
                      setCrop((c) => {
                        const w = Number(e.target.value);
                        return {
                          ...c,
                          width: w,
                          height: ratio ? w / ratio : c.height,
                        };
                      })
                    }
                  />
                </div>
                <div>
                  <label className="label">Height</label>
                  <input
                    type="number"
                    className="input"
                    value={Math.round(crop.height)}
                    onChange={(e) =>
                      setCrop((c) => {
                        const h = Number(e.target.value);
                        return {
                          ...c,
                          height: h,
                          width: ratio ? h * ratio : c.width,
                        };
                      })
                    }
                  />
                </div>
              </div>
              {out && (
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  Output is scaled to exactly{' '}
                  <strong className="text-slate-700 dark:text-slate-200">
                    {out.width} × {out.height} px
                  </strong>
                  . Move the box to choose what stays in frame.
                </p>
              )}
              <Button onClick={apply} loading={busy} className="mt-4 w-full">
                <Check className="h-4 w-4" />{' '}
                {out ? `Crop & resize to ${out.width} × ${out.height}` : 'Apply crop'}
              </Button>
            </GlassCard>
          </div>

          <GlassCard className="flex items-center justify-center">
            <div className="relative inline-block max-w-full">
              <img
                ref={imgRef}
                src={source.url}
                alt={source.name}
                onLoad={onImgLoad}
                className="max-h-[520px] w-auto max-w-full select-none rounded-xl"
                draggable={false}
              />
              {/* Dim overlay: clipped to the image so the shadow never darkens
                  the settings panel or the rest of the page. */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                {/* Four dark strips around the crop box: above, below, left, right. */}
                <div className="absolute inset-x-0 top-0 bg-black/45" style={{ height: crop.y * scale }} />
                <div
                  className="absolute inset-x-0 bottom-0 bg-black/45"
                  style={{ top: (crop.y + crop.height) * scale }}
                />
                <div
                  className="absolute left-0 bg-black/45"
                  style={{ top: crop.y * scale, height: crop.height * scale, width: crop.x * scale }}
                />
                <div
                  className="absolute right-0 bg-black/45"
                  style={{
                    top: crop.y * scale,
                    height: crop.height * scale,
                    left: (crop.x + crop.width) * scale,
                  }}
                />
              </div>
              {/* Crop box */}
              <div
                className="absolute cursor-move touch-none rounded-sm outline-dashed outline-2 outline-white"
                style={{
                  left: crop.x * scale,
                  top: crop.y * scale,
                  width: crop.width * scale,
                  height: crop.height * scale,
                }}
                onPointerDown={startDrag('move')}
              >
                {/* Rule-of-thirds */}
                <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div key={i} className="border border-white/20" />
                  ))}
                </div>
                {/* Handles */}
                {handles.map((h) => (
                  <span
                    key={h}
                    onPointerDown={startDrag(h)}
                    className={cn(
                      'absolute h-3 w-3 touch-none rounded-full border-2 border-brand-500 bg-white',
                      // A larger invisible target, so a finger can grab it.
                      "before:absolute before:-inset-3 before:content-['']",
                      h.includes('n') && '-top-1.5',
                      h.includes('s') && '-bottom-1.5',
                      h.includes('e') && '-right-1.5',
                      h.includes('w') && '-left-1.5',
                      h === 'n' && 'left-1/2 -translate-x-1/2',
                      h === 's' && 'left-1/2 -translate-x-1/2',
                      h === 'e' && 'top-1/2 -translate-y-1/2',
                      h === 'w' && 'top-1/2 -translate-y-1/2',
                      h.length === 2 ? 'cursor-nwse-resize' : 'cursor-ns-resize',
                    )}
                  />
                ))}
              </div>
            </div>
          </GlassCard>
        </ToolGrid>
      )}
    </ToolShell>
  );
}
