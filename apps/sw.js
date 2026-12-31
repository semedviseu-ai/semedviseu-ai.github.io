/* Página "Sistemas da SEMED" (/apps/). Busca sempre a versão nova; sem internet, mostra a guardada.
   Cuida só desta página: cada sistema tem o seu próprio sw.js. */
const V = 'apps-v2.1';
const A = ['./', './manifest.webmanifest', './icone-192.png', '/formacoes/fontes.css', '/formacoes/comum.css', '/formacoes/logo.png', '/formacoes/dm-400.woff2', '/formacoes/dm-500.woff2', '/formacoes/dm-700.woff2', '/formacoes/sora-700.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('apps-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
});
