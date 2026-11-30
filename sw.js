// Zorkina ranná hra – service worker: hra funguje aj bez Wi‑Fi.
//  - hra a otázky (index.html, data.js, art.js): najprv internet (max 4 s), inak pamäť telefónu
//    -> každá oprava sa prejaví hneď pri ďalšom spustení
//  - hlasy (6 MB) a ikony: hneď z pamäte, nová verzia sa stiahne na pozadí (šetrí mobilné dáta)
// Pri zmene zoznamu súborov zvýš verziu CACHE.
const CACHE = 'zorka-v2';
const FILES = ['./', 'index.html', 'data.js', 'art.js', 'hlasy.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const FRESH = /(\/|index\.html|data\.js|art\.js)$/;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const keyOf = url => { const u = new URL(url); return u.pathname.endsWith('/') ? './' : u.origin + u.pathname; };
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const net = fetch(req, { cache: 'no-cache' }).then(res => { if (res && res.ok) cache.put(keyOf(req.url), res.clone()); return res; }).catch(() => null);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (FRESH.test(url.pathname) || req.mode === 'navigate') {
      const timeout = new Promise(r => setTimeout(() => r(null), 4000));
      const res = await Promise.race([net, timeout]);
      if (res) return res;
      if (hit) return hit;
      return (await net) || cache.match('index.html') || Response.error();
    }
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || Response.error();
  }));
});
