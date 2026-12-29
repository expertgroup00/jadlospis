// Zmień numer wersji (v20, v21...) przy większych zmianach, stary cache zostanie usunięty.
const CACHE_NAME = 'jadlospis-offline-v21';
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './recipes.js',
  './app.js',
  './zxing.min.js',
  './manifest.json',
  './icon-180.png',
  './icon-512.png'
];
const CORE = /\/(index\.html|style\.css|recipes\.js|app\.js|manifest\.json|zxing\.min\.js)?$/;

// Jeden klucz cache na plik (bez ?query), żeby nie powstawały duplikaty wpisów
function keyFor(url) {
  return new Request(url.origin + url.pathname);
}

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
  const key = keyFor(url);

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(key);
      if (cached) {
        const isCore = event.request.mode === 'navigate' || CORE.test(url.pathname);
        const refresh = fetch(key.url, { cache: 'no-cache' }).then(async (fresh) => {
          if (!(fresh && fresh.ok)) return;
          let changed = false;
          if (isCore) {
            try {
              const eA = cached.headers.get('etag');
              const eB = fresh.headers.get('etag');
              const lmA = cached.headers.get('last-modified');
              const lmB = fresh.headers.get('last-modified');
              const clA = cached.headers.get('content-length');
              const clB = fresh.headers.get('content-length');
              if (eA && eB && eA === eB) {
                changed = false;
              } else if (lmA && lmB && clA && clB && lmA === lmB && clA === clB) {
                changed = false;
              } else if (clA && clB && clA !== clB) {
                changed = true;
              } else {
                const [a, b] = await Promise.all([cached.clone().text(), fresh.clone().text()]);
                changed = a !== b;
              }
            } catch (_) {}
          }
          await cache.put(key, fresh);
          if (changed) {
            await new Promise((r) => setTimeout(r, 1500));
            const clients = await self.clients.matchAll({ type: 'window' });
            clients.forEach((c) => c.postMessage({ type: 'UPDATE_AVAILABLE' }));
          }
        }).catch(() => {});
        event.waitUntil(refresh);
        return cached;
      }
      try {
        const res = await fetch(event.request);
        if (res && res.ok) await cache.put(key, res.clone());
        return res;
      } catch (_) {
        return (await cache.match(new Request(self.location.origin + new URL('./index.html', self.location).pathname))) || Response.error();
      }
    })
  );
});
