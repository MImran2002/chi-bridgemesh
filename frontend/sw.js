const cacheName = 'bridgemesh-core-v1';
const scope = self.registration.scope;
const core = [
  "./index.html",
  "./css/city.css",
  "./js/city.js?v=indexeddb",
  "./js/profile.js?v=indexeddb",
  "./js/pwa.js",
  "./manifest.webmanifest",
  "./vendor/three.min.js",
  "./vendor/GLTFLoader.js",
  "./assets/appIcon.svg",
  "./assets/pwa-icon-192.png",
  "./assets/pwa-icon-512.png",
  "./assets/data/chi-catalog.json",
  "./assets/models/towers/catalog.json"
].map(path => new URL(path, scope).href);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(core.map(url => new Request(url, { cache: 'reload' })))
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key =>
      key.startsWith('bridgemesh-core-') && key !== cacheName
    ).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const {request} = event;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () => {
      const cache = await caches.open(cacheName);
      return cache.match(new URL('./index.html', scope).href);
    }));
  } else if (core.includes(request.url)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      return (await cache.match(request)) || fetch(request);
    })());
  }
});
