// Guarda el juego entero en el celular para que abra sin internet.
const V = 'deriva-035131b3e2', F = ['./', '.nojekyll', 'air.js', 'alegreya-latin-500-italic.woff2', 'alegreya-latin-500-normal.woff2', 'alegreya-sans-latin-400-normal.woff2', 'alegreya-sans-latin-500-normal.woff2', 'alegreya-sans-latin-700-normal.woff2', 'app.js', 'beast.js', 'body.js', 'flora.js', 'icono-180.png', 'icono-192.png', 'icono-512.png', 'main.js', 'manifest.webmanifest', 'sim.js', 'three.min.js', 'worker.js', 'world.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('deriva-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const doc = e.request.mode === 'navigate';
  e.respondWith(caches.open(V).then(c => c.match(doc ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
