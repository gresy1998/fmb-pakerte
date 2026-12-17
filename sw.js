/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1797489785695';
const FILES = ["./","chunk-n1ta6dmx.js","app.css","chunk-n0fk0kcc.js","chunk-3arczay1.js","chunk-bvsfh15t.js","chunk-za2s2qne.js","chunk-5n9dajc3.js","chunk-k2ey9cry.js","app.js","chunk-re4fj9ah.js","favicon.svg","chunk-624jnrjy.js","index.html","chunk-5hjkbmhc.js","chunk-kr12ak1h.js","vercel.json","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-q8mwppbd.js","chunk-ph7dy5nc.js","chunk-pqegf14m.js","chunk-a5da0qjs.js","chunk-hdpwc9qf.js","chunk-pk2fn81n.js","chunk-abvwjds7.js","chunk-mg1fv3zs.js","chunk-kfewdspt.js","chunk-8rbkhpw7.js","manifest.webmanifest","chunk-epywds86.js"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/config.js')) return;   // API (lintas-origin, POST) tidak disentuh
  if (r.mode === 'navigate') { e.respondWith(fetch(r).catch(() => caches.match('./'))); return; }
  e.respondWith(caches.match(r).then((hit) => hit || fetch(r).then((res) => { const cp = res.clone(); caches.open(CACHE).then((c) => c.put(r, cp)); return res; })));
});
