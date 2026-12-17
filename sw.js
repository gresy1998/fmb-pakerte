/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1797498709553';
const FILES = ["./","chunk-0apmnfxn.js","app.css","chunk-qrm1mtwz.js","chunk-j5qdh897.js","chunk-v095v3nh.js","chunk-3n92h75a.js","chunk-gqwfesx8.js","chunk-ty3b88zk.js","app.js","chunk-mf71adx4.js","favicon.svg","index.html","chunk-2d1bby2n.js","vercel.json","chunk-qy9t0nz1.js","chunk-t1f5415y.js","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-806j11h9.js","chunk-xfnm59qx.js","chunk-gafvj6a3.js","chunk-wtt6gvyz.js","chunk-3sxk7q6g.js","chunk-0cgq7cdm.js","chunk-f85jm4fq.js","chunk-t6f41z0b.js","chunk-t0vygcsb.js","chunk-b5fngycd.js","chunk-a3san996.js","chunk-89hevyz8.js","manifest.webmanifest","chunk-sars1y6p.js"];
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
