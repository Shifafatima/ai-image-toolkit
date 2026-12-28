import { saveAs } from 'file-saver';
import type { ProcessedResult } from '@/types';

/** Trigger a browser download of a single blob. */
export function downloadBlob(blob: Blob, filename: string) {
  saveAs(blob, filename);
}

export function downloadResult(result: ProcessedResult) {
  saveAs(result.blob, result.name);
}

/**
 * Download a set of results: a lone image is saved as-is, several are zipped.
 */
export async function downloadAll(
  results: ProcessedResult[],
  zipName = 'lumacut-export.zip',
  onProgress?: (pct: number) => void,
) {
  if (!results.length) return;
  if (results.length === 1) {
    downloadResult(results[0]);
    return;
  }
  await downloadZip(results, zipName, onProgress);
}

/** Bundle multiple processed results into a ZIP and download it. */
export async function downloadZip(
  results: ProcessedResult[],
  zipName = 'lumacut-export.zip',
  onProgress?: (pct: number) => void,
) {
  // Only bulk downloads need the ZIP library, so it is fetched here.
  const { default: JSZip } = await import('jszip');
  const zip = new JSZip();
  const seen = new Map<string, number>();
  for (const r of results) {
    let name = r.name;
    // Deduplicate identical names.
    if (seen.has(name)) {
      const n = seen.get(name)! + 1;
      seen.set(name, n);
      const dot = name.lastIndexOf('.');
      name = dot > -1 ? `${name.slice(0, dot)}-${n}${name.slice(dot)}` : `${name}-${n}`;
    } else {
      seen.set(name, 0);
    }
    zip.file(name, r.blob);
  }
  const blob = await zip.generateAsync({ type: 'blob' }, (meta) => {
    onProgress?.(meta.percent);
  });
  saveAs(blob, zipName);
}
