const CACHE_NAME = 'fun-with-flags-v1';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json',
  '/logo192.png',
  '/logo512.png'
];

// Flag image cache configuration
const FLAG_CACHE_NAME = 'flags-cache-v1';
const FLAG_CACHE_MAX_AGE = 7 * 24 * 60 * 60 * 1000; // 7 days

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }

        return fetch(event.request).then(response => {
          // Check if we received a valid response
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Clone the response
          const responseToCache = response.clone();

          // Cache flag images from flagcdn.com
          if (event.request.url.includes('flagcdn.com')) {
            caches.open(FLAG_CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });
          }
          // Cache other assets
          else if (event.request.url.includes(self.location.origin)) {
            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });
          }

          return response;
        });
      })
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME && cacheName !== FLAG_CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Periodic cleanup of old flag images
self.addEventListener('message', event => {
  if (event.data && event.data.type === 'CLEAN_FLAG_CACHE') {
    cleanOldFlagCache();
  }
});

function cleanOldFlagCache() {
  caches.open(FLAG_CACHE_NAME).then(cache => {
    cache.keys().then(requests => {
      requests.forEach(request => {
        cache.match(request).then(response => {
          if (response) {
            const cachedDate = response.headers.get('date');
            if (cachedDate) {
              const age = Date.now() - new Date(cachedDate).getTime();
              if (age > FLAG_CACHE_MAX_AGE) {
                cache.delete(request);
              }
            }
          }
        });
      });
    });
  });
}