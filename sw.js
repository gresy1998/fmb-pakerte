/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1797487441618';
const FILES = ["./","chunk-k5j2vy6d.js","chunk-cy4ds422.js","chunk-p0kv9dmn.js","app.css","chunk-ja1kwc2z.js","app.js","chunk-t3rxny3r.js","chunk-e4vq8z45.js","chunk-fhdtwskr.js","favicon.svg","index.html","chunk-hwjkd3jj.js","vercel.json","chunk-qj23n4vv.js","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-ny5x204h.js","chunk-37j73vyy.js","chunk-d25g19x0.js","chunk-8wcjpx12.js","chunk-676vrhqz.js","chunk-hdpwc9qf.js","chunk-3vxnf5g6.js","chunk-p9e9scyh.js","chunk-aadex9ek.js","chunk-npfmjzg9.js","chunk-8rbkhpw7.js","chunk-z5pvthhr.js","chunk-qr0rbcna.js","manifest.webmanifest"];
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
