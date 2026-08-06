import { useRef, useState, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface Props {
  before: string;
  after: string;
  /** Show a checkerboard behind the "after" image (for transparency). */
  afterTransparent?: boolean;
}

export function BeforeAfterSlider({ before, after, afterTransparent }: Props) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }, []);

  return (
    <div
      ref={ref}
      className="relative aspect-video w-full select-none overflow-hidden rounded-2xl border border-white/20"
      onMouseMove={(e) => dragging.current && update(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchMove={(e) => update(e.touches[0].clientX)}
    >
      {/* After (full, underneath) */}
      <div className={afterTransparent ? 'checkerboard absolute inset-0' : 'absolute inset-0'}>
        <img
          src={after}
          alt="After"
          className="h-full w-full object-contain"
          draggable={false}
        />
      </div>
      <span className="absolute right-3 top-3 rounded-md bg-black/60 px-2 py-1 text-xs font-semibold text-white backdrop-blur">
        After
      </span>

      {/* Before (clipped) */}
      <div
        className="absolute inset-0 overflow-hidden bg-slate-900/5"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={before}
          alt="Before"
          className="h-full w-full object-contain"
          draggable={false}
        />
        <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2 py-1 text-xs font-semibold text-white backdrop-blur">
          Before
        </span>
      </div>

      {/* Handle */}
      <div
        className="absolute inset-y-0 z-10 w-0.5 cursor-ew-resize bg-white shadow-glow"
        style={{ left: `${pos}%` }}
        onMouseDown={() => (dragging.current = true)}
        onTouchStart={() => (dragging.current = true)}
      >
        <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand-600 shadow-lg">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-x-0 bottom-2 z-20 mx-auto w-2/3 opacity-0"
        aria-label="Comparison slider"
      />
    </div>
  );
}
