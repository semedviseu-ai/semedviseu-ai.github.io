/* Service worker da página de entrada dos diários (raiz do endereço).
   Cuida SÓ dos arquivos desta página: cada diário e o monitoramento têm o seu próprio.
   Ao publicar uma versão nova, mude o número abaixo. */
const VERSAO = 'portal-v1.5.1';
const ARQUIVOS = ['./', './index.html', './diario.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'];
const MEUS = new Set(ARQUIVOS.map(a => new URL(a, self.registration.scope).pathname));

self.addEventListener('install', e => { e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('portal-') && k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !MEUS.has(u.pathname)) return;   // diários, monitoramento e central: direto
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)).catch(() => caches.match('./diario.html')));
});
