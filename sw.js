/* Digital Chitti service worker - network-first (fresh data), offline fallback cache */
const CACHE = 'digital-chitti-v1';
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  e.respondWith(
    fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => { if (res.ok) c.put(req, copy); }).catch(() => {});
      return res;
    }).catch(() => caches.match(req))
  );
});
