/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1797559179998';
const FILES = ["./","chunk-svswm2bg.js","chunk-jmtk3pnv.js","app.css","app.js","chunk-5zjt8w77.js","chunk-vrnqqn89.js","favicon.svg","chunk-54esshge.js","index.html","chunk-k16wyp2m.js","chunk-e20k3d24.js","vercel.json","chunk-a6nvs52z.js","chunk-p5c2ap2e.js","chunk-kfcfq6fx.js","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-07mhqxrf.js","chunk-p3b029b7.js","chunk-qwmmereq.js","chunk-sweehff6.js","chunk-0b603q6q.js","chunk-jvwwmr03.js","chunk-abp25rmk.js","chunk-4pwrakr0.js","chunk-5v6kxfxx.js","chunk-pagtw8dr.js","chunk-czrznkce.js","chunk-d9j5253r.js","manifest.webmanifest","chunk-h7p30ypf.js","chunk-967d351a.js"];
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
