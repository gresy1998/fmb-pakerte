/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1797485312443';
const FILES = ["./","chunk-18jwnp25.js","app.css","chunk-4ddtzyp1.js","chunk-x4p6x3x0.js","chunk-r2gx0037.js","chunk-31tsm727.js","chunk-p1fngz5v.js","app.js","chunk-b3da2k3v.js","chunk-akhj1gbt.js","chunk-fbwv8d4k.js","chunk-007em3mc.js","chunk-rgkgsr8z.js","favicon.svg","chunk-pca4akhn.js","index.html","chunk-dst5tv1d.js","vercel.json","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-gbdstvd7.js","chunk-szq8chj6.js","chunk-w2rz3q7y.js","chunk-0xvwcrg5.js","chunk-hdpwc9qf.js","chunk-2d8v8k8x.js","chunk-05dfvt8a.js","chunk-gpjk2mjp.js","chunk-5se1b4nq.js","manifest.webmanifest"];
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
