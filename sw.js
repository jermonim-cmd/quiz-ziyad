// Quiz Family — Service Worker v4
const CACHE_NAME = 'quiz-family-v4';

const ASSETS = [
  './',
  './accueil.html',
  './index.html',
  './decimaux.html',
  './science.html',
  './univers_social.html',
  './elyes_maths.html',
  './elyes_francais.html',
  './elyes_sciences.html',
  './manifest.json',
  './icon.svg',
];

// ── Install: cache all app files ──────────────────────────────
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

// ── Activate: clean up old caches ────────────────────────────
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

// ── Fetch: Network First strategy ────────────────────────────
self.addEventListener('fetch', event => {
  if (!event.request.url.startsWith(self.location.origin) &&
      !event.request.url.startsWith('file://')) return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response && response.status === 200 && response.type !== 'opaque') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request).then(cached =>
        cached || (event.request.mode === 'navigate' ? caches.match('./accueil.html') : undefined)
      ))
  );
});
