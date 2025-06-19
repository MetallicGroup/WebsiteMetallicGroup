import { useEffect, useState } from 'react';

interface ImagePreloaderOptions {
  images: string[];
  priority?: boolean;
}

export const useImagePreloader = ({ images, priority = false }: ImagePreloaderOptions) => {
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (images.length === 0) {
      setIsLoading(false);
      return;
    }

    const preloadImage = (src: string): Promise<void> => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          setLoadedImages(prev => new Set(prev).add(src));
          resolve();
        };
        img.onerror = reject;
        img.src = src;
        
        // For priority images, set higher priority
        if (priority) {
          img.loading = 'eager';
        }
      });
    };

    const loadImages = async () => {
      try {
        if (priority) {
          // Load priority images first
          await Promise.all(images.slice(0, 3).map(preloadImage));
          // Then load remaining images
          Promise.all(images.slice(3).map(preloadImage));
        } else {
          // Load in batches of 3 to avoid overwhelming the browser
          for (let i = 0; i < images.length; i += 3) {
            const batch = images.slice(i, i + 3);
            await Promise.all(batch.map(preloadImage));
          }
        }
      } catch (error) {
        console.warn('Some images failed to preload:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadImages();
  }, [images, priority]);

  return { loadedImages, isLoading };
};