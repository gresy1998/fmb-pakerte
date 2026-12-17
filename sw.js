/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1797491883002';
const FILES = ["./","app.css","chunk-q1qpvpbp.js","chunk-4fh1emnz.js","chunk-djw7mjjk.js","chunk-pk60sgkf.js","chunk-bsjvm8cg.js","app.js","chunk-7pe4wamb.js","chunk-afk48t8m.js","chunk-k4t41ygr.js","favicon.svg","chunk-16zxvda5.js","chunk-4551etcc.js","index.html","chunk-11syp2at.js","vercel.json","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-v5qj0dvx.js","chunk-94fw6htp.js","chunk-5kcfsztn.js","chunk-hdpwc9qf.js","chunk-7ejv4bam.js","chunk-adtwsstk.js","chunk-h2wb2m20.js","chunk-73x1crfz.js","chunk-znaxfvxd.js","chunk-jy6vysk3.js","chunk-q9z0ydkd.js","manifest.webmanifest"];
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
