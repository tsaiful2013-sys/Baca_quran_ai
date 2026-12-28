const CACHE_NAME = 'mushaf-ai-v1.5';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png',
  './fonts/KFGQPC%20Hafs%20V30.ttf',
  './fonts/UthmanicHafs1Ver18.woff2',
  './fonts/UthmanicHafs1Ver18.ttf'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(event.request).then((cached) => cached || fetch(event.request))
    );
  }
});
