'use strict';
// Cache only the app shell; never manuscript content or arbitrary requests.
const PREFIX = 'nattredaktoren-shell-' + self.registration.scope + '-';
const CACHE = PREFIX + '1.3.1';
const assets = ["./","./index.html","./manifest.webmanifest","./manifest.webmanifest?v=1.3.1","./pwa.js","./icons/icon-192-v1.3.1-any.svg","./icons/icon-192-v1.3.1-maskable.svg","./icons/icon-512-v1.3.1-any.svg","./icons/icon-512-v1.3.1-maskable.svg"];
const urls = new Set(assets.map(path => new URL(path, self.registration.scope).href));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(assets.map(path => new Request(new URL(path, self.registration.scope), {cache:'reload'})))));
  // No skipWaiting: an update must not interrupt an open editor.
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !urls.has(event.request.url)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(event.request.url);
    return cached || fetch(event.request);
  })());
});
