/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1796194764417';
const FILES = ["./","app.css","chunk-tssx6kj1.js","chunk-33p9qcha.js","chunk-97pcnpx3.js","chunk-af87jas8.js","app.js","chunk-tfnbg3mr.js","chunk-2sk2jbk9.js","chunk-hzg6sk0r.js","favicon.svg","chunk-6rdfcw1j.js","chunk-p4nvs1j6.js","index.html","vercel.json","chunk-csp36j7t.js","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-azh34zhm.js","chunk-bz39xpt2.js","chunk-g1xdjztw.js","chunk-nbjdetjc.js","chunk-rdd05egw.js","chunk-08x15vgz.js","chunk-t21pn8z4.js","manifest.webmanifest"];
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
