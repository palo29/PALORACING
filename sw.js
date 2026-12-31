// prima la rete (così gli aggiornamenti arrivano subito), senza rete la copia salvata
const FILES = ['./', 'index.html', 'three.min.js', 'manifest.json', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open('cordolo').then(c => c.addAll(FILES))); });
self.addEventListener('fetch', e => e.respondWith(
  fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open('cordolo').then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request))
));
