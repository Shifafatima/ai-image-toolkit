import { Download, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { formatBytes, convertImage } from '@/lib/image';
import { downloadResult } from '@/lib/download';
import type { ImageFormat, ProcessedResult } from '@/types';
import toast from 'react-hot-toast';

interface Props {
  result: ProcessedResult;
  transparent?: boolean;
  /** Offer re-export in alternate formats. */
  formats?: ImageFormat[];
  onReset?: () => void;
  originalSize?: number;
}

export function ResultPanel({
  result,
  transparent,
  formats = ['png', 'jpeg', 'webp'],
  onReset,
  originalSize,
}: Props) {
  const handleDownload = async (format: ImageFormat) => {
    if (format === result.format) {
      downloadResult(result);
      return;
    }
    const converted = await convertImage(result.blob, format, result.name);
    downloadResult(converted);
    toast.success(`Exported as ${format.toUpperCase()}`);
  };

  const delta =
    originalSize && originalSize > 0
      ? Math.round(((originalSize - result.size) / originalSize) * 100)
      : null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col gap-4"
    >
      <div
        className={`overflow-hidden rounded-2xl border border-white/20 ${transparent ? 'checkerboard' : 'bg-slate-100 dark:bg-white/5'}`}
      >
        <img
          src={result.url}
          alt="Result"
          className="mx-auto max-h-[420px] w-full object-contain"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
        <span className="rounded-lg bg-slate-500/10 px-2.5 py-1 font-semibold">
          {result.width} × {result.height}
        </span>
        <span className="rounded-lg bg-slate-500/10 px-2.5 py-1 font-semibold">
          {formatBytes(result.size)}
        </span>
        <span className="rounded-lg bg-slate-500/10 px-2.5 py-1 font-semibold uppercase">
          {result.format}
        </span>
        {delta !== null && (
          <span
            className={`rounded-lg px-2.5 py-1 font-bold ${delta >= 0 ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' : 'bg-rose-500/15 text-rose-600'}`}
          >
            {delta >= 0 ? `−${delta}% smaller` : `+${-delta}% larger`}
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {formats.map((f) => (
          <Button
            key={f}
            variant={f === result.format ? 'primary' : 'ghost'}
            onClick={() => handleDownload(f)}
          >
            <Download className="h-4 w-4" />
            {f.toUpperCase()}
          </Button>
        ))}
        {onReset && (
          <Button variant="ghost" onClick={onReset} className="ml-auto">
            <RefreshCw className="h-4 w-4" />
            New image
          </Button>
        )}
      </div>
    </motion.div>
  );
}
