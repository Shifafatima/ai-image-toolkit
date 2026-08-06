import { motion } from 'framer-motion';

export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500"
        animate={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        transition={{ ease: 'easeOut', duration: 0.3 }}
      />
    </div>
  );
}

export function Spinner({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-4 border-brand-500/20" />
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-brand-500" />
      </div>
      {label && (
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      )}
    </div>
  );
}

/** Shimmer skeleton block. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-slate-200/60 dark:bg-white/5 ${className ?? ''}`}
    >
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/40 to-transparent dark:via-white/10" />
    </div>
  );
}
