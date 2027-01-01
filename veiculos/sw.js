// Guarda o aplicativo no aparelho para abrir sem internet.
// A cada publicação nova, a versão abaixo muda.
var VERSAO = 'veiculos-1.1.6';
var ARQUIVOS = ['./', 'index.html', 'config.js', 'lista.js', 'manifest.webmanifest', 'logo.png', 'icone-192.png', 'icone-512.png', 'icone-180.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSAO).then(function (c) {
    return c.addAll(ARQUIVOS.map(function (a) { return new Request(a, { cache: 'reload' }); }));
  }));
});
self.addEventListener('message', function (e) { if (e.data === 'atualizar') self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  // Só apaga versões antigas deste aplicativo (os diários e o monitoramento usam o mesmo endereço)
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('veiculos-') === 0 && k !== VERSAO; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(VERSAO).then(function (c) {
    var guardado = c.match(e.request, { ignoreSearch: true }).then(function (r) { return r || (e.request.mode === 'navigate' ? c.match('index.html') : undefined); });
    if (/config\.js$/.test(u.pathname)) {
      var rede = fetch(e.request, { cache: 'no-store' }).then(function (r) { if (r.ok) c.put(e.request, r.clone()); return r; });
      rede.catch(function () {});
      return Promise.race([rede, new Promise(function (ok, erro) { setTimeout(erro, 2500); })]).catch(function () { return guardado; });
    }
    return guardado.then(function (r) { return r || fetch(e.request); });
  }));
});
