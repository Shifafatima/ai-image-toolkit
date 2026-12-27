import { useState } from 'react';
import toast from 'react-hot-toast';
import { ImagePlus, Layers, Package, Trash2, Image as ImageIcon } from 'lucide-react';
import { ToolShell, ToolGrid } from '@/components/layout/ToolShell';
import { Dropzone } from '@/components/ui/Dropzone';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Slider } from '@/components/ui/Slider';
import { ProgressBar } from '@/components/ui/Progress';
import { useImageUpload } from '@/hooks/useImageUpload';
import { compressImage, resizeImage, addTextWatermark, formatBytes } from '@/lib/image';
import { downloadAll } from '@/lib/download';
import { moduleBySlug } from '@/lib/modules';
import { cn } from '@/lib/cn';
import type { ImageFormat, ProcessedResult } from '@/types';

const meta = moduleBySlug('batch')!;

export function BatchProcessing() {
  const { images, addFiles, remove, clear } = useImageUpload({ multiple: true });
  const [format, setFormat] = useState<ImageFormat>('jpeg');
  const [quality, setQuality] = useState(80);
  const [resize, setResize] = useState(false);
  const [maxWidth, setMaxWidth] = useState(1920);
  const [watermark, setWatermark] = useState(false);
  const [wmText, setWmText] = useState('© Lumacut');
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(0);

  const process = async () => {
    if (!images.length) return;
    setBusy(true);
    setProgress(0);
    setDone(0);
    const results: ProcessedResult[] = [];
    try {
      for (let i = 0; i < images.length; i++) {
        let src: string | Blob = images[i].url;
        if (resize && images[i].width > maxWidth) {
          // PNG between steps, so the picture is compressed only once, at the end.
          const r = await resizeImage(src, { width: maxWidth, maintainAspect: true, format: 'png' });
          src = r.blob;
        }
        if (watermark) {
          const w = await addTextWatermark(src, {
            text: wmText,
            position: 'bottom-right',
            opacity: 0.7,
            fontSize: 42,
            color: '#ffffff',
            padding: 30,
          }, 'png');
          src = w.blob;
        }
        const compressed = await compressImage(src, quality / 100, format);
        compressed.name = images[i].name.replace(/\.[^.]+$/, '') + '.' + (format === 'jpeg' ? 'jpg' : format);
        results.push(compressed);
        setDone(i + 1);
        setProgress(((i + 1) / images.length) * 100);
      }
      if (results.length > 1) toast.success('Building ZIP…');
      await downloadAll(results, 'lumacut-batch.zip');
      toast.success(
        results.length > 1
          ? `Processed & zipped ${results.length} images`
          : 'Processed 1 image',
      );
    } catch {
      toast.error('Batch processing failed.');
    } finally {
      setBusy(false);
    }
  };

  const totalSize = images.reduce((a, b) => a + b.size, 0);

  return (
    <ToolShell {...meta}>
      {!images.length ? (
        <GlassCard>
          <Dropzone onFiles={addFiles} multiple />
        </GlassCard>
      ) : (
        <ToolGrid>
          <div className="flex flex-col gap-4">
            <GlassCard>
              <p className="label">Output format</p>
              <div className="grid grid-cols-3 gap-2">
                {(['jpeg', 'webp', 'png'] as ImageFormat[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFormat(f)}
                    className={cn(
                      'rounded-xl border px-3 py-2 text-sm font-bold uppercase transition',
                      format === f
                        ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                        : 'border-slate-200 hover:bg-slate-500/5 dark:border-white/10',
                    )}
                  >
                    {f === 'jpeg' ? 'jpg' : f}
                  </button>
                ))}
              </div>
              <div className="mt-4">
                <Slider label="Quality" value={quality} min={10} max={100} suffix="%" onChange={setQuality} />
              </div>
            </GlassCard>

            <GlassCard>
              <label className="flex cursor-pointer items-center justify-between">
                <span className="text-sm font-semibold">Resize to max width</span>
                <input type="checkbox" checked={resize} onChange={(e) => setResize(e.target.checked)} className="h-4 w-4 accent-brand-500" />
              </label>
              {resize && (
                <div className="mt-3">
                  <Slider label="Max width" value={maxWidth} min={320} max={4000} step={80} suffix="px" onChange={setMaxWidth} />
                </div>
              )}
            </GlassCard>

            <GlassCard>
              <label className="flex cursor-pointer items-center justify-between">
                <span className="text-sm font-semibold">Add watermark</span>
                <input type="checkbox" checked={watermark} onChange={(e) => setWatermark(e.target.checked)} className="h-4 w-4 accent-brand-500" />
              </label>
              {watermark && (
                <input className="input mt-3" value={wmText} onChange={(e) => setWmText(e.target.value)} />
              )}
            </GlassCard>

            {busy ? (
              <GlassCard>
                <p className="mb-2 text-sm font-semibold">
                  Processing {done}/{images.length}…
                </p>
                <ProgressBar value={progress} />
              </GlassCard>
            ) : (
              <Button onClick={process} className="w-full">
                <Package className="h-4 w-4" /> Process & download ZIP
              </Button>
            )}
          </div>

          <GlassCard>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold">
                <ImageIcon className="mr-1 inline h-4 w-4" />
                {images.length} images · {formatBytes(totalSize)}
              </p>
              <label className="btn-ghost cursor-pointer px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-brand-500">
                <ImagePlus className="h-4 w-4" /> Add more photos
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  onChange={(e) => {
                    const files = Array.from(e.target.files ?? []);
                    if (files.length) addFiles(files);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {images.map((img) => (
                <div key={img.id} className="group relative aspect-square overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
                  <img src={img.url} alt={img.name} className="h-full w-full object-cover" />
                  <button
                    onClick={() => remove(img.id)}
                    className="absolute right-1 top-1 rounded-md bg-black/60 p-1 text-white opacity-0 transition group-hover:opacity-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
            <Button variant="ghost" onClick={clear} className="mt-4 w-full">
              <Layers className="h-4 w-4" /> Clear all
            </Button>
          </GlassCard>
        </ToolGrid>
      )}
    </ToolShell>
  );
}
