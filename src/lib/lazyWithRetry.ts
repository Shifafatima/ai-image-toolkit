import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

const RELOAD_KEY = 'lumacut-chunk-reload';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * React.lazy that survives a dropped connection while a tool's chunk downloads.
 * It tries the import again after a short wait; if that also fails it reloads
 * the page once (a fresh page load also picks up a newer deploy). If the page
 * was already reloaded for this in the last minute, it gives up and throws, and
 * ChunkErrorBoundary shows a "Reload" message instead of a blank page.
 */
export function lazyWithRetry<T extends ComponentType<any>>(
  load: () => Promise<{ default: T }>,
): LazyExoticComponent<T> {
  return lazy(async () => {
    try {
      return await load();
    } catch {
      await wait(800);
      try {
        return await load();
      } catch (err) {
        let last = 0;
        try {
          last = Number(sessionStorage.getItem(RELOAD_KEY)) || 0;
          if (Date.now() - last > 60_000) {
            sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
            window.location.reload();
            return new Promise<never>(() => {}); // keep the loader up while the page reloads
          }
        } catch {
          /* storage blocked: fall through to the error screen */
        }
        throw err;
      }
    }
  });
}
