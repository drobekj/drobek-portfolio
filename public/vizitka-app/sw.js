/* global self, caches, URL, Request, fetch */
/* Independent static entry layer. Never cache or intercept the portfolio or the business card. */
const CACHE_PREFIX = "jd-vizitka-app-";
const CACHE = CACHE_PREFIX + "v1";
const SCOPE = self.registration.scope;
const ASSETS = ["index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png"].map(path => new URL(path,SCOPE).href);
const ALLOWED = new Set(ASSETS);

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url => new Request(url, {cache:"reload"})));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(CACHE_PREFIX) && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !ALLOWED.has(request.url)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(request.url)) || fetch(request);
  })());
});
