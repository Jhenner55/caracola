// Permite abrir Caracola sin internet. Siempre intenta primero la versión nueva; la guardada solo se usa si no hay red.
const C = 'caracola-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), propio = u.origin === location.origin && u.href.startsWith(self.registration.scope), fuente = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (!propio && !fuente) || u.search.includes('code=')) return;
  const llave = e.request.mode === 'navigate' ? self.registration.scope : e.request;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(llave, k))); } return r; }).catch(async x => (await caches.match(llave)) || Promise.reject(x)));
});
