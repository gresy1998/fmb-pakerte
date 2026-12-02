/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1796193100984';
const FILES = ["./","chunk-19fxw2tp.js","app.css","chunk-yc6jccsp.js","chunk-169v5wb2.js","app.js","chunk-f0cyvhmf.js","chunk-z4gv083p.js","chunk-2sk2jbk9.js","favicon.svg","chunk-9thvhgpc.js","index.html","chunk-tp0kztez.js","vercel.json","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-b1krak64.js","chunk-r9ex7bhw.js","chunk-ngxt3zz3.js","chunk-ftatkwtr.js","chunk-02s5x71v.js","chunk-5kvf8tnn.js","chunk-vcptafxh.js","chunk-yzmx1n81.js","chunk-ngy958rc.js","manifest.webmanifest"];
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
