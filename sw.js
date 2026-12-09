/* Service worker FMB KELUARGA PAK ERTE: hanya menyimpan berkas aplikasi (tampilan). DATA KEUANGAN TIDAK PERNAH disimpan di sini. */
const CACHE = 'fmb-1796798467481';
const FILES = ["./","chunk-wt43r9wf.js","app.css","chunk-zpzrejts.js","chunk-qvmzmmza.js","chunk-arc37x94.js","chunk-kzre0y4m.js","chunk-zrp26cyk.js","chunk-8em89x7g.js","app.js","chunk-17hyysj1.js","favicon.svg","chunk-ncrjn2w4.js","chunk-9hk4fs2w.js","index.html","vercel.json","chunk-ec8a0z3p.js","chunk-0q5tr8bq.js","icons/logo.svg","icons/icon-maskable-512.png","icons/icon-192.png","icons/apple-touch-icon.png","icons/logo-maskable.svg","icons/icon-512.png","chunk-ycp4yrwh.js","chunk-hfj22std.js","chunk-rgn1zq30.js","chunk-c4ze73y6.js","chunk-z1j073fp.js","chunk-sefhjshz.js","chunk-v8v7xa0x.js","chunk-kx6cgb8z.js","chunk-e2pmp92s.js","chunk-syn1ny6w.js","manifest.webmanifest"];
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
