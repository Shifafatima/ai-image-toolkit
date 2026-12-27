import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Share2, Download, Package } from 'lucide-react';
import { ToolShell, ToolGrid } from '@/components/layout/ToolShell';
import { Dropzone } from '@/components/ui/Dropzone';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { useImageUpload } from '@/hooks/useImageUpload';
import {
  loadImageElement,
  makeCanvas,
  get2d,
  canvasToBlob,
  blobToResult,
} from '@/lib/image';
import { downloadResult, downloadAll as downloadResults } from '@/lib/download';
import { SOCIAL_PRESETS } from '@/lib/presets';
import { moduleBySlug } from '@/lib/modules';
import { cn } from '@/lib/cn';
import type { ProcessedResult, SocialPreset } from '@/types';

const meta = moduleBySlug('social')!;

/** Cover-fit the source into preset dimensions. */
async function renderPreset(src: string, preset: SocialPreset): Promise<ProcessedResult> {
  const img = await loadImageElement(src);
  const canvas = makeCanvas(preset.width, preset.height);
  const ctx = get2d(canvas);
  const ir = img.naturalWidth / img.naturalHeight;
  const cr = preset.width / preset.height;
  let dw = preset.width;
  let dh = preset.height;
  if (ir > cr) dw = preset.height * ir;
  else dh = preset.width / ir;
  ctx.fillStyle = '#ffffff'; // JPG has no transparency
  ctx.fillRect(0, 0, preset.width, preset.height);
  ctx.drawImage(img, (preset.width - dw) / 2, (preset.height - dh) / 2, dw, dh);
  const blob = await canvasToBlob(canvas, 'jpeg', 0.92);
  const res = await blobToResult(blob, preset.width, preset.height, 'jpeg', preset.label.replace(/\s+/g, '-').toLowerCase());
  return res;
}

export function SocialMedia() {
  const { images, addFiles, clear } = useImageUpload();
  const source = images[0];
  const [previews, setPreviews] = useState<Record<string, ProcessedResult>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!source) {
      setPreviews({});
      return;
    }
    let cancelled = false;
    (async () => {
      setBusy(true);
      const map: Record<string, ProcessedResult> = {};
      for (const p of SOCIAL_PRESETS) {
        map[p.label] = await renderPreset(source.url, p);
      }
      if (!cancelled) {
        setPreviews(map);
        setBusy(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [source]);

  const downloadAll = async () => {
    const all = SOCIAL_PRESETS.map((p) => previews[p.label]).filter(Boolean);
    if (!all.length) return;
    await downloadResults(all, 'social-media-pack.zip');
    toast.success(all.length > 1 ? 'Social media pack downloaded' : 'Image downloaded');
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
              <img src={source.url} alt={source.name} className="w-full rounded-xl" />
              <p className="mt-3 truncate text-sm font-semibold">{source.name}</p>
              <p className="text-xs text-slate-400">
                {source.width}×{source.height}
              </p>
            </GlassCard>
            <Button onClick={downloadAll} disabled={busy} className="w-full">
              <Package className="h-4 w-4" /> Download all sizes (ZIP)
            </Button>
            <Button variant="ghost" onClick={clear}>
              Choose a different image
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {SOCIAL_PRESETS.map((p, i) => {
              const res = previews[p.label];
              return (
                <GlassCard key={p.label} delay={i * 0.03} className="p-4">
                  <div className="mb-3 flex items-start justify-between">
                    <div>
                      <p className="font-display text-sm font-bold">{p.label}</p>
                      <p className="text-xs text-slate-400">
                        {p.width}×{p.height} · {p.description}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'rounded-md px-2 py-0.5 text-[10px] font-bold uppercase text-white',
                        'bg-brand-600',
                      )}
                    >
                      {p.platform}
                    </span>
                  </div>
                  <div
                    className="flex items-center justify-center overflow-hidden rounded-xl bg-slate-100 dark:bg-white/5"
                    style={{ aspectRatio: `${p.width} / ${p.height}`, maxHeight: 180 }}
                  >
                    {res ? (
                      <img src={res.url} alt={p.label} className="h-full w-full object-cover" />
                    ) : (
                      <span className="text-xs text-slate-400">Rendering…</span>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    className="mt-3 w-full"
                    disabled={!res}
                    onClick={() => res && downloadResult(res)}
                  >
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </GlassCard>
              );
            })}
          </div>
        </ToolGrid>
      )}
      {busy && (
        <p className="mt-4 flex items-center justify-center gap-2 text-sm text-slate-400">
          <Share2 className="h-4 w-4 animate-pulse" /> Generating all sizes…
        </p>
      )}
    </ToolShell>
  );
}
