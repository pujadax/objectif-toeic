// Hors ligne : on sert la copie locale, et on la met à jour en arrière-plan pour la prochaine ouverture.
importScripts('tetes/liste.js');
const CACHE = 'toeic-v7';
const FILES = ['./', 'style.css', 'srs.js', 'app.js', 'data/vocab.js', 'data/grammar.js', 'data/grammar2.js', 'data/reading.js', 'data/reading2.js', 'manifest.webmanifest', 'icons/icon-180.png', 'icons/icon-192.png', 'tetes/liste.js', ...[...TETES.joie, ...TETES.triste].map(f => 'tetes/' + f)];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('toeic-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.ics')) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (hit) { e.waitUntil(net.catch(() => {})); return hit; }
    return net;
  }));
});
