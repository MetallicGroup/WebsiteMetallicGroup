const CACHE_NAME = 'metallic-group-v1';
const STATIC_CACHE = 'metallic-static-v1';
const DYNAMIC_CACHE = 'metallic-dynamic-v1';

// Cache different types of assets with different strategies
const CACHE_STRATEGIES = {
  images: 'cache-first',
  pages: 'network-first',
  assets: 'cache-first',
  api: 'network-first'
};

// Assets to cache immediately
const STATIC_ASSETS = [
  '/',
  '/src/index.css',
  '/src/components/Home.tsx',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
];

// Critical images to cache
const CRITICAL_IMAGES = [
  '/hero_1750272098810.webp',
  '/briliant_1750272131871.webp',
  '/fresco_1750272152019.webp',
  '/lustro_1750272188066.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(
    Promise.all([
      caches.open(STATIC_CACHE).then(cache => {
        return cache.addAll(STATIC_ASSETS);
      }),
      caches.open(DYNAMIC_CACHE).then(cache => {
        return cache.addAll(CRITICAL_IMAGES);
      })
    ])
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Handle different types of requests
  if (url.pathname.match(/\.(webp|jpg|jpeg|png|gif|svg)$/)) {
    // Images: Cache first strategy
    event.respondWith(cacheFirstStrategy(request, DYNAMIC_CACHE));
  } else if (url.pathname.match(/\.(js|css|woff2|woff)$/)) {
    // Static assets: Cache first strategy
    event.respondWith(cacheFirstStrategy(request, STATIC_CACHE));
  } else if (url.pathname.startsWith('/api/')) {
    // API: Network first strategy
    event.respondWith(networkFirstStrategy(request, DYNAMIC_CACHE));
  } else {
    // Pages: Network first with offline fallback
    event.respondWith(networkFirstStrategy(request, STATIC_CACHE));
  }
});

// Cache first strategy for static assets
async function cacheFirstStrategy(request, cacheName) {
  try {
    const cache = await caches.open(cacheName);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      // Update cache in background
      fetch(request).then(response => {
        if (response.ok) {
          cache.put(request, response.clone());
        }
      }).catch(() => {});
      
      return cachedResponse;
    }
    
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
    
  } catch (error) {
    // Return offline fallback if available
    const cache = await caches.open(cacheName);
    return cache.match(request) || new Response('Network error', { status: 408 });
  }
}

// Network first strategy for dynamic content
async function networkFirstStrategy(request, cacheName) {
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      const cache = await caches.open(cacheName);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
    
  } catch (error) {
    const cache = await caches.open(cacheName);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    // Return offline page for navigation requests
    if (request.mode === 'navigate') {
      return cache.match('/') || new Response('Offline', { status: 503 });
    }
    
    return new Response('Network error', { status: 408 });
  }
}

// Background sync for prefetching
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'PREFETCH_IMAGES') {
    const images = event.data.images;
    prefetchImages(images);
  }
});

async function prefetchImages(imageUrls) {
  const cache = await caches.open(DYNAMIC_CACHE);
  
  for (const url of imageUrls) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        await cache.put(url, response);
      }
    } catch (error) {
      console.log('Prefetch failed for:', url);
    }
  }
}