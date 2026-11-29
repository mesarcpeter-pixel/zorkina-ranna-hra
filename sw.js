// Zorkina ranná hra – service worker: hra funguje aj bez Wi‑Fi.
// Stratégia "stale-while-revalidate": hra sa spustí hneď z pamäte telefónu a na pozadí si stiahne novú verziu
// (tá sa prejaví pri ďalšom spustení). Pri zmene zoznamu súborov zvýš verziu CACHE.
const CACHE = 'zorka-v1';
const FILES = ['./', 'index.html', 'data.js', 'art.js', 'hlasy.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => {
      if (res && res.ok) cache.put(new URL(req.url).pathname.endsWith('/') ? './' : req.url.split('?')[0], res.clone());
      return res;
    }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const res = await net;
    return res || (req.mode === 'navigate' ? cache.match('index.html') : Response.error());
  }));
});
