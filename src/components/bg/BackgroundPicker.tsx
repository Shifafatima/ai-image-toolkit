import { useRef } from 'react';
import { Ban, Droplets, Palette } from 'lucide-react';
import { Slider } from '@/components/ui/Slider';
import { BG_SWATCHES, GRADIENT_PRESETS } from '@/lib/presets';
import { cn } from '@/lib/cn';

/** What sits behind the cutout. `null` keeps the transparent PNG. */
export type BgFill =
  | { kind: 'color'; color: string }
  | { kind: 'gradient'; from: string; to: string; angle: number }
  | null;

interface Props {
  value: BgFill;
  onChange: (fill: BgFill) => void;
  disabled?: boolean;
}

const swatchBase =
  'h-9 w-9 rounded-lg border-2 transition disabled:opacity-50 disabled:cursor-not-allowed';

/**
 * Swatch grid shown once the background has been removed, so the cutout can be
 * dropped straight onto a solid colour or gradient without leaving the tool.
 */
export function BackgroundPicker({ value, onChange, disabled }: Props) {
  const colorInput = useRef<HTMLInputElement>(null);
  const mode = value?.kind ?? 'color';
  const activeColor = value?.kind === 'color' ? value.color : null;
  const activeGradient = value?.kind === 'gradient' ? value : null;
  // Remember the last angle so switching gradients doesn't reset it.
  const angle = activeGradient?.angle ?? 135;

  return (
    <div>
      <p className="label flex items-center gap-1.5">
        <Palette className="h-3.5 w-3.5" /> Background
      </p>

      <div className="mb-3 grid grid-cols-2 gap-1 rounded-xl border border-slate-200 p-1 dark:border-white/10">
        {(
          [
            { id: 'color', label: 'Color', icon: Palette },
            { id: 'gradient', label: 'Gradient', icon: Droplets },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            onClick={() =>
              onChange(
                t.id === 'color'
                  ? { kind: 'color', color: activeColor ?? BG_SWATCHES[0] }
                  : {
                      kind: 'gradient',
                      from: GRADIENT_PRESETS[0].from,
                      to: GRADIENT_PRESETS[0].to,
                      angle,
                    },
              )
            }
            disabled={disabled}
            className={cn(
              'flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-semibold transition disabled:opacity-50',
              mode === t.id
                ? 'bg-brand-500 text-white'
                : 'text-slate-600 hover:bg-slate-500/10 dark:text-slate-300',
            )}
          >
            <t.icon className="h-3.5 w-3.5" />
            {t.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {/* Keep the transparent PNG. */}
        <button
          onClick={() => onChange(null)}
          disabled={disabled}
          title="Transparent"
          className={cn(
            swatchBase,
            'checkerboard flex items-center justify-center',
            value === null ? 'border-brand-500 scale-110' : 'border-slate-300 dark:border-white/30',
          )}
        >
          <Ban className="h-4 w-4 text-slate-500" />
        </button>

        {/* Custom colour — the native picker, behind a hue-wheel tile. */}
        <button
          onClick={() => colorInput.current?.click()}
          disabled={disabled}
          title="Custom colour"
          style={{
            backgroundImage:
              'conic-gradient(#ef4444,#f59e0b,#84cc16,#06b6d4,#3b82f6,#8b5cf6,#ec4899,#ef4444)',
          }}
          className={cn(
            swatchBase,
            activeColor && !BG_SWATCHES.includes(activeColor)
              ? 'border-brand-500 scale-110'
              : 'border-white/60',
          )}
        />
        <input
          ref={colorInput}
          type="color"
          value={activeColor ?? '#6366f1'}
          onChange={(e) => onChange({ kind: 'color', color: e.target.value })}
          className="sr-only"
          tabIndex={-1}
          aria-label="Custom background colour"
        />

        {mode === 'color'
          ? BG_SWATCHES.map((c) => (
              <button
                key={c}
                onClick={() => onChange({ kind: 'color', color: c })}
                disabled={disabled}
                title={c}
                style={{ background: c }}
                className={cn(
                  swatchBase,
                  activeColor === c
                    ? 'border-brand-500 scale-110'
                    : 'border-slate-200 dark:border-white/20',
                )}
              />
            ))
          : null}
      </div>

      {mode === 'gradient' && (
        <div className="mt-3">
          <div className="mb-3 grid grid-cols-3 gap-2">
            {GRADIENT_PRESETS.map((g) => (
              <button
                key={g.name}
                onClick={() => onChange({ kind: 'gradient', from: g.from, to: g.to, angle })}
                disabled={disabled}
                style={{ backgroundImage: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
                className={cn(
                  'h-11 rounded-lg border-2 text-[10px] font-bold text-white transition disabled:opacity-50',
                  activeGradient?.from === g.from && activeGradient?.to === g.to
                    ? 'border-brand-500 scale-105'
                    : 'border-transparent',
                )}
              >
                {g.name}
              </button>
            ))}
          </div>
          <Slider
            label="Angle"
            value={angle}
            min={0}
            max={360}
            suffix="°"
            onChange={(a) =>
              activeGradient && onChange({ ...activeGradient, angle: a })
            }
          />
        </div>
      )}
    </div>
  );
}
