import { useState } from 'react';
import toast from 'react-hot-toast';
import { Repeat, Download, Trash2, Package, X } from 'lucide-react';
import { ToolShell, ToolGrid } from '@/components/layout/ToolShell';
import { Dropzone } from '@/components/ui/Dropzone';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { useImageUpload } from '@/hooks/useImageUpload';
import { convertImage, formatBytes, formatLabel } from '@/lib/image';
import { downloadResult, downloadAll } from '@/lib/download';
import { moduleBySlug } from '@/lib/modules';
import { cn } from '@/lib/cn';
import type { ImageFormat, ProcessedResult } from '@/types';

const meta = moduleBySlug('converter')!;

export function Converter({ format: initialFormat = 'png' }: { format?: ImageFormat } = {}) {
  const { images, addFiles, remove, clear } = useImageUpload({ multiple: true });
  const [format, setFormat] = useState<ImageFormat>(initialFormat);
  const [results, setResults] = useState<ProcessedResult[]>([]);
  const [busy, setBusy] = useState(false);

  const convertAll = async () => {
    if (!images.length) return;
    setBusy(true);
    try {
      const out = await Promise.all(
        images.map((img) => convertImage(img.url, format, img.name)),
      );
      setResults(out);
      toast.success(`Converted ${out.length} image${out.length > 1 ? 's' : ''} to ${formatLabel(format)}`);
    } catch {
      toast.error('Conversion failed.');
    } finally {
      setBusy(false);
    }
  };

  const reset = () => {
    clear();
    setResults([]);
  };

  /** Match a converted result back to the image it came from. */
  const baseName = (name: string) => name.replace(/\.[^.]+$/, '');

  const removeImage = (id: string, name: string) => {
    remove(id);
    setResults((prev) => prev.filter((r) => !r.name.startsWith(baseName(name))));
  };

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
              <p className="label">Convert to</p>
              <div className="grid grid-cols-3 gap-2">
                {(['png', 'jpeg', 'webp'] as ImageFormat[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFormat(f)}
                    className={cn(
                      'rounded-xl border px-3 py-2.5 text-sm font-bold uppercase transition',
                      format === f
                        ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                        : 'border-slate-200 hover:bg-slate-500/5 dark:border-white/10',
                    )}
                  >
                    {f === 'jpeg' ? 'jpg' : f}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-xs text-slate-400">
                {format === 'jpeg'
                  ? 'Transparency is flattened onto white for JPG.'
                  : 'Alpha transparency is preserved.'}
              </p>
              <Button onClick={convertAll} loading={busy} className="mt-4 w-full">
                <Repeat className="h-4 w-4" /> Convert {images.length} image
                {images.length > 1 ? 's' : ''}
              </Button>
            </GlassCard>

            {results.length > 0 && (
              <GlassCard>
                <Button
                  className="w-full"
                  onClick={() => downloadAll(results, `converted-${format}.zip`)}
                >
                  {results.length > 1 ? (
                    <>
                      <Package className="h-4 w-4" /> Download all as ZIP
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4" /> Download image
                    </>
                  )}
                </Button>
              </GlassCard>
            )}

            <Dropzone onFiles={addFiles} multiple compact label="Add more" />
            <Button variant="ghost" onClick={reset}>
              <Trash2 className="h-4 w-4" /> Clear all
            </Button>
          </div>

          <GlassCard>
            <div className="grid gap-3 sm:grid-cols-2">
              {images.map((img) => {
                const res = results.find((r) => r.name.startsWith(baseName(img.name)));
                return (
                  <div
                    key={img.id}
                    className="relative flex items-center gap-3 rounded-xl border border-slate-200 p-2 dark:border-white/10"
                  >
                    <button
                      onClick={() => removeImage(img.id, img.name)}
                      title={`Remove ${img.name}`}
                      aria-label={`Remove ${img.name}`}
                      className="absolute -right-2 -top-2 z-10 rounded-full border border-slate-200 bg-white p-1 text-slate-500 shadow-sm transition hover:border-rose-400 hover:bg-rose-500 hover:text-white dark:border-white/15 dark:bg-slate-800 dark:text-slate-300"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <img
                      src={img.url}
                      alt={img.name}
                      className="h-14 w-14 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{img.name}</p>
                      <p className="text-xs text-slate-400">
                        {formatBytes(img.size)}
                        {res && (
                          <>
                            {' → '}
                            <span className="font-semibold text-emerald-500">
                              {formatBytes(res.size)} · {formatLabel(format)}
                            </span>
                          </>
                        )}
                      </p>
                    </div>
                    {res && (
                      <button
                        onClick={() => downloadResult(res)}
                        title={`Download ${res.name}`}
                        aria-label={`Download ${res.name}`}
                        className="rounded-lg p-2 text-brand-600 hover:bg-brand-500/10 dark:text-brand-300"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </ToolGrid>
      )}
    </ToolShell>
  );
}
