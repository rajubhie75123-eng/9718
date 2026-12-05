const CACHE_NAME = 'streamhub-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/watch.html',
  '/videos.js',
  '/icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
