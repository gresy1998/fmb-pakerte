/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1796203276905';
const FILES = ["./","chunk-k3z9y2jm.js","chunk-6kc3fgp3.js","app.css","chunk-mgtra4bc.js","chunk-k2y64ms9.js","app.js","chunk-w9j7q45j.js","favicon.svg","chunk-nm73sccc.js","index.html","chunk-zv2mm0de.js","vercel.json","chunk-9f7954k3.js","chunk-0mckrnft.js","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-jv0aa5mk.js","chunk-18ba2cvb.js","chunk-eeh1jmxx.js","chunk-hgw7x3e4.js","chunk-tpyf2sp9.js","chunk-eqr0h93n.js","chunk-wgxkv06s.js","chunk-smfkpjas.js","manifest.webmanifest","chunk-5wcsj86z.js","chunk-ghjs0c7n.js","chunk-yevm1g91.js","chunk-06mhnrcv.js"];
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
