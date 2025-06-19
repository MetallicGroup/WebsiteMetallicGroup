// Advanced caching and preloading system for instant loading
class FastLoader {
  private imageCache = new Map<string, HTMLImageElement>();
  private componentCache = new Map<string, any>();
  private prefetchedRoutes = new Set<string>();

  constructor() {
    this.initServiceWorker();
    this.preloadCriticalImages();
    this.setupIntersectionObserver();
  }

  // Service Worker for aggressive caching
  private async initServiceWorker() {
    if ('serviceWorker' in navigator) {
      try {
        await navigator.serviceWorker.register('/sw.js');
      } catch (error) {
        console.log('SW registration failed');
      }
    }
  }

  // Preload critical above-the-fold images
  private preloadCriticalImages() {
    const criticalImages = [
      '/hero_1750272098810.webp',
      '/briliant_1750272131871.webp',
      '/fresco_1750272152019.webp',
      '/lustro_1750272188066.webp'
    ];

    criticalImages.forEach(src => this.preloadImage(src, true));
  }

  // Intelligent image preloading with priority
  preloadImage(src: string, priority = false): Promise<void> {
    if (this.imageCache.has(src)) {
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const img = new Image();
      
      if (priority) {
        img.fetchPriority = 'high';
        img.loading = 'eager';
      } else {
        img.loading = 'lazy';
      }

      img.onload = () => {
        this.imageCache.set(src, img);
        resolve();
      };
      
      img.onerror = reject;
      img.src = src;
    });
  }

  // Setup intersection observer for smart preloading
  private setupIntersectionObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const element = entry.target;
            const route = element.getAttribute('data-route');
            if (route && !this.prefetchedRoutes.has(route)) {
              this.prefetchRoute(route);
            }
          }
        });
      },
      { rootMargin: '50px' }
    );

    // Observe all navigation links
    document.querySelectorAll('[data-route]').forEach(el => {
      observer.observe(el);
    });
  }

  // Prefetch route components and resources
  private async prefetchRoute(route: string) {
    if (this.prefetchedRoutes.has(route)) return;
    
    this.prefetchedRoutes.add(route);
    
    try {
      // Prefetch the component
      switch (route) {
        case '/garduri-duo':
          await import('../pages/garduri-duo');
          break;
        case '/garduri-mx':
          await import('../pages/garduri-mx');
          break;
        case '/tabla-click-canto':
          await import('../pages/tabla-click-canto');
          break;
        case '/tabla-click-canto-smart':
          await import('../pages/tabla-click-canto-smart');
          break;
        // Add more routes as needed
      }
    } catch (error) {
      console.log('Prefetch failed for:', route);
    }
  }

  // Batch preload images with throttling
  async batchPreloadImages(images: string[], batchSize = 3) {
    for (let i = 0; i < images.length; i += batchSize) {
      const batch = images.slice(i, i + batchSize);
      await Promise.allSettled(
        batch.map(img => this.preloadImage(img))
      );
      
      // Small delay to prevent overwhelming the browser
      await new Promise(resolve => setTimeout(resolve, 10));
    }
  }

  // Get cached image or return original src
  getCachedImage(src: string): string {
    const cached = this.imageCache.get(src);
    return cached ? cached.src : src;
  }

  // Preload next likely pages based on current route
  preloadLikelyRoutes(currentRoute: string) {
    const routeMap: Record<string, string[]> = {
      '/': ['/garduri-duo', '/garduri-mx', '/tabla-click-canto'],
      '/garduri-duo': ['/garduri-mx', '/garduri-casetat'],
      '/tabla-click-canto': ['/tabla-click-canto-smart'],
      '/tigla-briliant': ['/tigla-daily-smart', '/tigla-nobel']
    };

    const likelyRoutes = routeMap[currentRoute] || [];
    likelyRoutes.forEach(route => this.prefetchRoute(route));
  }
}

export const fastLoader = new FastLoader();