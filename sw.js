/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1796199217290';
const FILES = ["./","app.css","chunk-anng6m73.js","chunk-xr8he3h5.js","app.js","chunk-v93swbv1.js","chunk-7gz3pmx7.js","favicon.svg","chunk-4swn6r8m.js","index.html","chunk-e9fn2d4f.js","vercel.json","chunk-5b5emvm3.js","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-pg0cbw9x.js","chunk-c2fcexad.js","chunk-2m5gm6kk.js","chunk-g09qbtbz.js","chunk-j2apafrg.js","chunk-g993wad8.js","chunk-zc0veknf.js","chunk-eyjn3xef.js","chunk-951j1ebc.js","chunk-hk7tgbam.js","chunk-fsqyt4qx.js","chunk-b9w4qh2g.js","manifest.webmanifest","chunk-jqsk1kcw.js","chunk-5ftepb5c.js"];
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
