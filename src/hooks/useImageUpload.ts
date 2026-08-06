import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { fileToLoadedImage } from '@/lib/image';
import type { LoadedImage } from '@/types';

interface Options {
  multiple?: boolean;
  maxFiles?: number;
}

/** Manage a list of uploaded images with object-URL cleanup. */
export function useImageUpload({ multiple = false, maxFiles = 50 }: Options = {}) {
  const [images, setImages] = useState<LoadedImage[]>([]);
  const [loading, setLoading] = useState(false);

  const addFiles = useCallback(
    async (files: File[]) => {
      const valid = files.filter((f) => f.type.startsWith('image/'));
      if (valid.length === 0) {
        toast.error('Please drop image files only.');
        return;
      }
      setLoading(true);
      try {
        const loaded = await Promise.all(valid.map(fileToLoadedImage));
        setImages((prev) => {
          const next = multiple ? [...prev, ...loaded] : loaded;
          if (!multiple) prev.forEach((p) => URL.revokeObjectURL(p.url));
          return next.slice(0, maxFiles);
        });
        toast.success(
          loaded.length > 1 ? `${loaded.length} images added` : 'Image loaded',
        );
      } catch {
        toast.error('Failed to load one or more images.');
      } finally {
        setLoading(false);
      }
    },
    [multiple, maxFiles],
  );

  const remove = useCallback((id: string) => {
    setImages((prev) => {
      const found = prev.find((p) => p.id === id);
      if (found) URL.revokeObjectURL(found.url);
      return prev.filter((p) => p.id !== id);
    });
  }, []);

  const clear = useCallback(() => {
    setImages((prev) => {
      prev.forEach((p) => URL.revokeObjectURL(p.url));
      return [];
    });
  }, []);

  useEffect(() => {
    return () => {
      images.forEach((p) => URL.revokeObjectURL(p.url));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { images, loading, addFiles, remove, clear, setImages };
}
