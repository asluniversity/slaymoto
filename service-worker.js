
/* =====================================================
   SLAY RACING — SERVICE WORKER
   ===================================================== */

const CACHE_NAME = 'slay-racing-v26';

const CORE_FILES = [
  './',
  './index.html',
  './styles.css',
  './premium.css',
  './manifest.webmanifest'
];

/* INSTALL */

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CORE_FILES))
      .then(() => self.skipWaiting())
  );
});

/* ACTIVATE */

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

/* FETCH */

self.addEventListener('fetch', event => {
  const request = event.request;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Only handle same-origin requests.
  if (url.origin !== self.location.origin) return;

  // HTML navigation: network first.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();

          caches.open(CACHE_NAME)
            .then(cache => cache.put(
              request,
              copy
            ));

          return response;
        })
        .catch(async () => {
          return (
            await caches.match(request)
          ) || (
            await caches.match('./index.html')
          );
        })
    );

    return;
  }

  // Other files: network first, cache fallback.
  event.respondWith(
    fetch(request)
      .then(response => {
        if (
          response &&
          response.status === 200 &&
          response.type === 'basic'
        ) {
          const copy = response.clone();

          caches.open(CACHE_NAME)
            .then(cache => cache.put(
              request,
              copy
            ));
        }

        return response;
      })
      .catch(async () => {
        return await caches.match(request);
      })
  );
});
