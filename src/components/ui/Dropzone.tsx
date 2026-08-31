import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { UploadCloud, ImagePlus } from 'lucide-react';
import { cn } from '@/lib/cn';

interface Props {
  onFiles: (files: File[]) => void;
  multiple?: boolean;
  compact?: boolean;
  label?: string;
  hint?: string;
  /** Extra classes on the drop target — e.g. `flex-1` to fill a taller card. */
  className?: string;
}

export function Dropzone({
  onFiles,
  multiple = false,
  compact = false,
  label,
  hint,
  className,
}: Props) {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'image/*': [] },
    multiple,
    onDrop: (accepted) => accepted.length && onFiles(accepted),
  });

  return (
    <div
      {...getRootProps()}
      className={cn(
        'group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed text-center transition',
        compact ? 'p-6' : 'p-10',
        isDragActive
          ? 'border-brand-500 bg-brand-500/10 shadow-glow'
          : 'border-slate-300 bg-white/40 hover:border-brand-400 hover:bg-white/60 dark:border-white/15 dark:bg-white/[0.02] dark:hover:border-brand-400/60',
        className,
      )}
    >
      <input {...getInputProps()} />
      <motion.div
        animate={{ y: isDragActive ? -6 : 0, scale: isDragActive ? 1.05 : 1 }}
        className={cn(
          'mb-3 flex items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-glow',
          compact ? 'h-12 w-12' : 'h-16 w-16',
        )}
      >
        {isDragActive ? (
          <ImagePlus className={compact ? 'h-6 w-6' : 'h-8 w-8'} />
        ) : (
          <UploadCloud className={compact ? 'h-6 w-6' : 'h-8 w-8'} />
        )}
      </motion.div>
      <p className="font-display text-base font-bold text-slate-800 dark:text-slate-100">
        {label ?? (isDragActive ? 'Drop to upload' : 'Drag & drop or click to upload')}
      </p>
      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
        {hint ?? (multiple ? 'PNG, JPG, WEBP — multiple files supported' : 'PNG, JPG, WEBP up to 30MB')}
      </p>
    </div>
  );
}
