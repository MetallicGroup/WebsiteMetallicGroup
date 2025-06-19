// Simplified caching and preloading system
class FastLoader {
  private imageCache = new Map<string, HTMLImageElement>();
  private prefetchedRoutes = new Set<string>();

  constructor() {
    // Only initialize in production
    if (typeof window !== 'undefined') {
      this.initOptimizations();
    }
  }

  private initOptimizations() {
    // Initialize with delay to avoid blocking
    setTimeout(() => {
      this.preloadCriticalImages();
    }, 100);
  }

  // Preload critical images safely
  private preloadCriticalImages() {
    const criticalImages = [
      '/hero_1750272098810.webp',
      '/briliant_1750272131871.webp',
      '/fresco_1750272152019.webp',
      '/lustro_1750272188066.webp'
    ];

    criticalImages.forEach(src => {
      this.preloadImageSafe(src);
    });
  }

  private preloadImageSafe(src: string) {
    try {
      const img = new Image();
      img.onload = () => {
        this.imageCache.set(src, img);
      };
      img.onerror = () => {
        // Silent fail
      };
      img.src = src;
    } catch (error) {
      // Silent fail
    }
  }

  // Simple batch preload with error handling
  async batchPreloadImages(images: string[], batchSize = 2) {
    try {
      for (let i = 0; i < images.length; i += batchSize) {
        const batch = images.slice(i, i + batchSize);
        batch.forEach(src => this.preloadImageSafe(src));
        
        // Small delay between batches
        await new Promise(resolve => setTimeout(resolve, 50));
      }
    } catch (error) {
      // Silent fail
    }
  }

  // Simple route preloading
  preloadLikelyRoutes(currentRoute: string) {
    // Simplified - just preload images for current route context
    const routeImages: Record<string, string[]> = {
      '/': ['/hero_1750272098810.webp', '/briliant_1750272131871.webp'],
      '/garduri-duo': ['/fresco_1750272152019.webp'],
      '/tabla-click-canto': ['/lustro_1750272188066.webp']
    };

    const images = routeImages[currentRoute] || [];
    images.forEach(src => this.preloadImageSafe(src));
  }
}

export const fastLoader = new FastLoader();