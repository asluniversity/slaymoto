const CACHE = 'slay-moto-v17';

const CORE = [
  './',
  './index.html',
  './styles.css',
  './premium.css',

  './app.js',
  './guidance.js',
  './shape.js',
  './pro.js',
  './drag.js',
  './welcome.js',
  './Conditions.js',
  './Records.js',
  './share.js',
  './units.js',
  './cockpit.js',
  './gate.js',

  './device-id.js',
  './storage.js',
  './subscription.js',
  './access-control.js',
  './premium-ui.js',

  './manifest.webmanifest',
  './assets/logo.png',
  './assets/hero.webp',
  './assets/car1.webp',
  './assets/car2.webp',
  './assets/hoodie.webp',
  './assets/paddock.webp'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(async cache => {
        await Promise.all(
          CORE.map(async path => {
            try {
              await cache.add(path);
            } catch (error) {
              console.warn('Cache item skipped:', path);
            }
          })
        );
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);

  if (
    event.request.method !== 'GET' ||
    url.origin !== self.location.origin
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();

          caches.open(CACHE).then(cache => {
            cache.put(event.request, copy);
          });
        }

        return response;
      })
      .catch(() =>
        caches.match(event.request)
          .then(response =>
            response || caches.match('./index.html')
          )
      )
  );
});
