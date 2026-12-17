// Alerta Total — service worker mínimo para instalação (PWA).
// Não guarda dados do usuário: rede sempre primeiro; cache só da casca offline.
const CACHE = 'alerta-total-v1';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
