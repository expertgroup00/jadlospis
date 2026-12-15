// Zmień numer wersji (v4, v5...) przy większych zmianach, stary cache zostanie usunięty.
const CACHE_NAME = 'jadlospis-offline-v4';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './recipes.js',
  './app.js',
  './manifest.json',
  './icon-180.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const oldKeys = keys.filter((k) => k !== CACHE_NAME);
    await Promise.all(oldKeys.map((k) => caches.delete(k)));
    await self.clients.claim();
    if (oldKeys.length > 0) {
      await new Promise((r) => setTimeout(r, 800));
      const clients = await self.clients.matchAll({ type: 'window' });
      clients.forEach((c) => c.postMessage({ type: 'UPDATE_AVAILABLE' }));
    }
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) {
        const isCoreAsset =
          event.request.mode === 'navigate' ||
          /\/(index\.html|style\.css|recipes\.js|app\.js)?$/.test(url.pathname);
        const cachedCopy = cached.clone();
        const refresh = fetch(event.request, { cache: 'no-cache' }).then(async (fresh) => {
          if (!(fresh && fresh.ok)) return;
          let changed = false;
          if (isCoreAsset) {
            try {
              const [a, b] = await Promise.all([cachedCopy.text(), fresh.clone().text()]);
              changed = a !== b;
            } catch (_) {}
          }
          const cache = await caches.open(CACHE_NAME);
          await cache.put(event.request, fresh);
          if (changed) {
            await new Promise((r) => setTimeout(r, 1500));
            const clients = await self.clients.matchAll({ type: 'window' });
            clients.forEach((c) => c.postMessage({ type: 'UPDATE_AVAILABLE' }));
          }
        }).catch(() => {});
        event.waitUntil(refresh);
        return cached;
      }
      return fetch(event.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
