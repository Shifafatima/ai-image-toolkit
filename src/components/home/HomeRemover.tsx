import { Suspense, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { Dropzone } from '@/components/ui/Dropzone';
import { GlassCard } from '@/components/ui/GlassCard';
import { ChunkErrorBoundary } from '@/components/layout/ChunkErrorBoundary';
import { lazyWithRetry } from '@/lib/lazyWithRetry';

const loadWorkspace = () => import('@/components/bg/BackgroundRemoverWorkspace');
const Workspace = lazyWithRetry(() =>
  loadWorkspace().then((m) => ({ default: m.BackgroundRemoverWorkspace })),
);

const CARD = 'flex h-full flex-col p-4 sm:p-5';

/**
 * The background remover on the home page. Only the drop target is part of the
 * first load; the editor behind it is fetched when the page is idle, or as soon
 * as the visitor points at the card or picks a photo.
 */
export function HomeRemover({ onActiveChange }: { onActiveChange: (active: boolean) => void }) {
  const [files, setFiles] = useState<File[] | null>(null);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (conn?.saveData) return;
    const fetchIt = () => void loadWorkspace().catch(() => {});
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(fetchIt, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(fetchIt, 1500);
    return () => clearTimeout(id);
  }, []);

  if (files) {
    return (
      <ChunkErrorBoundary>
        <Suspense
          fallback={
            <GlassCard className={CARD}>
              <p
                role="status"
                className="m-auto flex flex-col items-center gap-3 py-16 text-sm text-slate-500 dark:text-slate-400"
              >
                <Loader2 className="h-8 w-8 animate-spin text-brand-500" />
                Opening your photo…
              </p>
            </GlassCard>
          }
        >
          <Workspace variant="hero" initialFiles={files} onActiveChange={onActiveChange} />
        </Suspense>
      </ChunkErrorBoundary>
    );
  }

  return (
    <GlassCard className={CARD}>
      <div
        className="flex flex-1 flex-col"
        onPointerEnter={() => {
          // The AI model starts downloading here too, as it did before.
          loadWorkspace()
            .then((m) => m.preloadBackgroundModel())
            .catch(() => {});
        }}
      >
        <Dropzone onFiles={setFiles} className="flex-1" />
      </div>
    </GlassCard>
  );
}
