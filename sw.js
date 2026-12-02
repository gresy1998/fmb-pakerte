/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1796196482797';
const FILES = ["./","app.css","chunk-v76912ed.js","chunk-z6pnkfd8.js","chunk-db93yr22.js","chunk-9472r72n.js","chunk-y4ckpnk1.js","app.js","chunk-zztpbxq5.js","favicon.svg","index.html","chunk-q1cq13gq.js","chunk-87dqfdsv.js","chunk-g48srv8f.js","vercel.json","chunk-07g0vp4w.js","chunk-gv7td9dt.js","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-cv6wqqqt.js","chunk-p3vsfkdc.js","chunk-3fcaehte.js","chunk-b8z95rj3.js","chunk-7a5x95yx.js","manifest.webmanifest","chunk-5g11ttaf.js","chunk-84g71g0v.js","chunk-yfavjv35.js"];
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
