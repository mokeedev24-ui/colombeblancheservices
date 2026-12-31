/* Colombe Blanche Services : service de l'application (hors ligne + mises à jour automatiques) */
const VERSION = 'cb-2026-12-31-1';
const CORE = ['./', 'index.html', 'app.js', 'styles.css', 'content.js', 'supa-config.js', 'manifest.webmanifest',
  'img/logo-light.png', 'img/logo-dark.png', 'img/icon-192.png', 'img/icon-512.png', 'img/fil-chantier.svg', 'img/fil-transport.svg', 'img/fil-ouvrages.svg', 'img/p3.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (/supabase\.co$/.test(url.hostname)) return;                       // données et connexion : toujours en direct
  const sameOrigin = url.origin === location.origin;
  const isImage = req.destination === 'image' || /\.(jpe?g|png|svg|webp|gif)$/i.test(url.pathname);
  const isLib = /fonts\.(googleapis|gstatic)\.com$|cdn\.jsdelivr\.net$/.test(url.hostname);
  if (sameOrigin && !isImage) {                                          // pages, code, styles : le réseau d'abord (mises à jour immédiates)
    e.respondWith(fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return r; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
    return;
  }
  if ((sameOrigin && isImage) || isLib) {                                // images, polices, bibliothèques : la copie locale d'abord, rafraîchie en arrière-plan
    e.respondWith(caches.match(req).then(hit => { const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(VERSION).then(c => c.put(req, cp)); } return r; }).catch(() => hit); return hit || net; }));
  }
});
