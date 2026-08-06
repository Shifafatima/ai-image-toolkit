import { useCallback, useEffect, useRef, useState } from 'react';
import { Brush, Check, Eraser, RotateCcw, Undo2, X } from 'lucide-react';
import { Button } from './Button';
import { canvasToBlob, get2d, loadImageElement, makeCanvas } from '@/lib/image';
import { cn } from '@/lib/cn';

type Mode = 'restore' | 'erase';

interface Props {
  /** The untouched source image — the pixels a restore stroke paints back. */
  originalUrl: string;
  /** The model's cutout; its alpha channel seeds the mask. */
  cutoutUrl: string;
  onApply: (blob: Blob) => void;
  onCancel: () => void;
}

/** Max mask snapshots kept for undo (each is a full-size canvas). */
const UNDO_LIMIT = 12;

/**
 * Manual refinement for an AI cutout.
 *
 * The model does salient-object detection, so it sometimes drops a real part of
 * the subject (a dark bag against a dark background is the classic case). This
 * lets you paint those regions back — and erase anything it wrongly kept.
 *
 * Internally the mask is a canvas whose ALPHA channel is the cutout mask. The
 * exported image is `original` masked by it via `destination-in`, so restored
 * pixels come from the true source rather than the model's output.
 */
export function CutoutEditor({ originalUrl, cutoutUrl, onApply, onCancel }: Props) {
  const viewRef = useRef<HTMLCanvasElement>(null);
  const maskRef = useRef<HTMLCanvasElement | null>(null);
  const originalRef = useRef<HTMLImageElement | null>(null);
  const undoRef = useRef<HTMLCanvasElement[]>([]);
  const drawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const frameRef = useRef<number | null>(null);

  const [mode, setMode] = useState<Mode>('restore');
  const [brush, setBrush] = useState(48);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [canUndo, setCanUndo] = useState(false);

  /** Repaint the visible canvas: original masked by the current alpha mask. */
  const render = useCallback(() => {
    const view = viewRef.current;
    const mask = maskRef.current;
    const original = originalRef.current;
    if (!view || !mask || !original) return;
    const ctx = get2d(view);
    ctx.clearRect(0, 0, view.width, view.height);
    ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(original, 0, 0, view.width, view.height);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(mask, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
  }, []);

  const scheduleRender = useCallback(() => {
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      render();
    });
  }, [render]);

  // Load both images and seed the mask from the cutout's alpha channel.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [original, cutout] = await Promise.all([
        loadImageElement(originalUrl),
        loadImageElement(cutoutUrl),
      ]);
      if (cancelled) return;

      const w = cutout.naturalWidth;
      const h = cutout.naturalHeight;

      const mask = makeCanvas(w, h);
      get2d(mask).drawImage(cutout, 0, 0);
      maskRef.current = mask;
      originalRef.current = original;

      const view = viewRef.current;
      if (view) {
        view.width = w;
        view.height = h;
      }
      setReady(true);
      render();
    })();
    return () => {
      cancelled = true;
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [originalUrl, cutoutUrl, render]);

  const pushUndo = () => {
    const mask = maskRef.current;
    if (!mask) return;
    const snap = makeCanvas(mask.width, mask.height);
    get2d(snap).drawImage(mask, 0, 0);
    undoRef.current.push(snap);
    if (undoRef.current.length > UNDO_LIMIT) undoRef.current.shift();
    setCanUndo(true);
  };

  const undo = () => {
    const prev = undoRef.current.pop();
    if (!prev) return;
    maskRef.current = prev;
    setCanUndo(undoRef.current.length > 0);
    render();
  };

  const resetMask = async () => {
    pushUndo();
    const cutout = await loadImageElement(cutoutUrl);
    const mask = makeCanvas(cutout.naturalWidth, cutout.naturalHeight);
    get2d(mask).drawImage(cutout, 0, 0);
    maskRef.current = mask;
    render();
  };

  /** Map a pointer event to mask-space pixel coordinates. */
  const toCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const view = viewRef.current!;
    const rect = view.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * view.width,
      y: ((e.clientY - rect.top) / rect.height) * view.height,
    };
  };

  const strokeTo = (pt: { x: number; y: number }) => {
    const mask = maskRef.current;
    if (!mask) return;
    const ctx = get2d(mask);
    const from = lastPtRef.current ?? pt;

    // Restore paints opaque pixels into the mask; erase cuts them back out.
    ctx.globalCompositeOperation = mode === 'restore' ? 'source-over' : 'destination-out';
    ctx.strokeStyle = '#ffffff';
    ctx.fillStyle = '#ffffff';
    ctx.lineWidth = brush;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
    ctx.globalCompositeOperation = 'source-over';

    lastPtRef.current = pt;
    scheduleRender();
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!ready) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pushUndo();
    drawingRef.current = true;
    lastPtRef.current = null;
    strokeTo(toCanvasPoint(e));
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    strokeTo(toCanvasPoint(e));
  };

  const endStroke = () => {
    drawingRef.current = false;
    lastPtRef.current = null;
  };

  const apply = async () => {
    const mask = maskRef.current;
    const original = originalRef.current;
    if (!mask || !original) return;
    setBusy(true);
    try {
      const out = makeCanvas(mask.width, mask.height);
      const ctx = get2d(out);
      ctx.drawImage(original, 0, 0, out.width, out.height);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(mask, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      onApply(await canvasToBlob(out, 'png'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="inline-flex rounded-xl border border-slate-200 p-1 dark:border-white/10">
          <button
            onClick={() => setMode('restore')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition',
              mode === 'restore'
                ? 'bg-brand-500 text-white'
                : 'text-slate-600 hover:bg-slate-500/10 dark:text-slate-300',
            )}
          >
            <Brush className="h-4 w-4" /> Restore
          </button>
          <button
            onClick={() => setMode('erase')}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition',
              mode === 'erase'
                ? 'bg-brand-500 text-white'
                : 'text-slate-600 hover:bg-slate-500/10 dark:text-slate-300',
            )}
          >
            <Eraser className="h-4 w-4" /> Erase
          </button>
        </div>

        <label className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          Brush
          <input
            type="range"
            min={8}
            max={200}
            value={brush}
            onChange={(e) => setBrush(Number(e.target.value))}
            className="w-32"
          />
          <span className="w-10 font-semibold tabular-nums">{brush}</span>
        </label>

        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" onClick={undo} disabled={!canUndo}>
            <Undo2 className="h-4 w-4" /> Undo
          </Button>
          <Button variant="ghost" onClick={resetMask}>
            <RotateCcw className="h-4 w-4" /> Reset
          </Button>
        </div>
      </div>

      <div className="checkerboard overflow-hidden rounded-2xl border border-white/20">
        <canvas
          ref={viewRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endStroke}
          onPointerLeave={endStroke}
          className="mx-auto max-h-[460px] w-full touch-none object-contain"
          style={{ cursor: 'crosshair' }}
        />
      </div>

      <p className="text-xs text-slate-400">
        Paint over anything the AI wrongly removed to bring it back from the original —
        or switch to Erase to cut away what it wrongly kept.
      </p>

      <div className="flex items-center gap-2">
        <Button onClick={apply} loading={busy} disabled={!ready}>
          <Check className="h-4 w-4" /> Apply changes
        </Button>
        <Button variant="ghost" onClick={onCancel}>
          <X className="h-4 w-4" /> Cancel
        </Button>
      </div>
    </div>
  );
}
