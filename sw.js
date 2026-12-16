/* Bem-te-vi: funciona sem internet depois da primeira visita.
   Ao publicar uma versão nova, troque o número abaixo. */
const VERSAO = 'bemtevi-app-2.0.1';
const ARQUIVOS = ['./', './index.html', './manifest.webmanifest', './icone-192.png', './icone-512.png', './icone-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // apaga as versões antigas do app e a antiga voz neural, que não é mais usada
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => (k.startsWith('bemtevi-app-') && k !== VERSAO) || k.startsWith('bemtevi-piper-')).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // página: tenta a internet primeiro (para pegar atualizações) e usa a cópia guardada se estiver sem rede
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(VERSAO).then(x => x.put('./index.html', c)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
