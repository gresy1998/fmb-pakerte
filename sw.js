/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1796197894018';
const FILES = ["./","chunk-zg1yqbcn.js","app.css","chunk-x81tqx7d.js","chunk-tx1kmhnf.js","app.js","chunk-4kq886tz.js","chunk-yp1sn1tg.js","chunk-ac0x4wsn.js","favicon.svg","index.html","chunk-b9k20hhg.js","chunk-1grs2aq6.js","chunk-04njjv2r.js","vercel.json","chunk-w975skqy.js","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-bfeabpy2.js","chunk-c2fcexad.js","chunk-28n531rt.js","chunk-5f38cszj.js","chunk-av1jgywp.js","chunk-yyec80av.js","chunk-b3fsdt78.js","chunk-3abbxcqd.js","chunk-4eh5avh8.js","manifest.webmanifest","chunk-x004xx8h.js","chunk-x9x4z1a7.js"];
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
