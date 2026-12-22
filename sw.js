// guarda só a casca (esta página e o ícone); o app em si sempre vem atualizado do Google
const CASCA = 'mb-casca-v3';
self.addEventListener('install', e => { e.waitUntil(caches.open(CASCA).then(c => c.addAll(['./', 'manifest.webmanifest', 'logo-192.png', 'logo-512.png'])).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CASCA).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => { const c = r.clone(); caches.open(CASCA).then(k => k.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
