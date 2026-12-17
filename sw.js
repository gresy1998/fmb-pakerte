/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1797496579639';
const FILES = ["./","chunk-4bd41cm2.js","chunk-p7y39g8m.js","chunk-9hkm4dv8.js","app.css","chunk-dfej2903.js","chunk-y9htwzn8.js","chunk-gqwfesx8.js","app.js","chunk-jp6pwm3f.js","chunk-1tmktk0t.js","favicon.svg","chunk-0z8n91xp.js","chunk-sr7ay89m.js","index.html","chunk-7xd9y6kq.js","vercel.json","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-hvdcr8v3.js","chunk-ypy7vtjt.js","chunk-t1re5d0t.js","chunk-0ssy68te.js","chunk-0cgq7cdm.js","chunk-cj43pq01.js","chunk-tksmgzxe.js","chunk-fkfj053w.js","chunk-9pn9vzg6.js","chunk-vcbyphqr.js","chunk-zd664d0g.js","chunk-gvd1wfh8.js","chunk-rqdrv5hc.js","manifest.webmanifest"];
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
