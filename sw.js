/* Cielo Radar Yumbo · service worker
   - Precarga la carcasa de la app (HTML, manifest, iconos).
   - Cache-first para estaticos propios y librerias CDN (Leaflet, fuentes).
   - Las APIs meteorologicas y las teselas del mapa SIEMPRE van a la red. */
const V = 'cielo-yumbo-v1';
const SHELL = ['./', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
const CDN = /cdn\.jsdelivr\.net|unpkg\.com/;

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(V)
      .then(c => c.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (url.origin === location.origin) {
    if (req.mode === 'navigate') {
      e.respondWith(
        fetch(req).then(r => {
          const cp = r.clone();
          caches.open(V).then(c => c.put('./', cp)).catch(() => {});
          return r;
        }).catch(() => caches.match('./'))
      );
      return;
    }
    e.respondWith(caches.match(req).then(m => m || fetch(req)));
    return;
  }

  if (CDN.test(url.hostname)) {
    e.respondWith(
      caches.open(V).then(async c => {
        const m = await c.match(req);
        if (m) {
          fetch(req).then(r => { if (r.ok) c.put(req, r.clone()) }).catch(() => {});
          return m;
        }
        try {
          const r = await fetch(req);
          if (r.ok) c.put(req, r.clone());
          return r;
        } catch (err) { return m; }
      })
    );
  }
  /* open-meteo, rainviewer, arcgis, openstreetmap, bigdatacloud: solo red */
});
