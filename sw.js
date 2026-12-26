// Service worker de Créneau — généré par scripts/build-sw.mjs, ne pas modifier à la main.
const CACHE = 'creneau-89e3ac5d4b66';
const SHELL = ["./","./assets/MapView-B7JyqDY4.js","./assets/MapView-Ds4Udj8m.css","./assets/b612-extra-400-normal-gBR9FnPe.woff2","./assets/b612-extra-700-normal-Bc1Hs2Yg.woff2","./assets/b612-latin-400-normal-JZn14utl.woff2","./assets/b612-latin-700-normal-B9geDliz.woff2","./assets/index-BJngrPNx.js","./assets/index-D1-rQJMq.css","./icons/apple-touch-icon.png","./icons/favicon.svg","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('creneau-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Les prévisions et les tuiles de carte passent par le réseau : l'app garde elle-même la dernière prévision.
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // page : réseau d'abord pour recevoir les mises à jour, copie locale hors ligne
    event.respondWith(fetch(req).catch(() => caches.match('./index.html').then((r) => r || caches.match('./'))));
    return;
  }
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
