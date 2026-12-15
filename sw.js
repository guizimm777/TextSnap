/* Offline support: keeps every file of this release on the device.
   VERSION must match "version" in release.json (the tests check this). */
const VERSION = '2.2.0';
const CACHE = 'textsnap-' + VERSION;
const FILES = [
  './', 'index.html', 'styles.css', 'release.json', 'manifest.webmanifest',
  'js/app.js', 'js/vision.js', 'js/text.js', 'js/ocr.js', 'js/pick.js', 'js/screen.js',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png',
  'vendor/tesseract/tesseract.min.js', 'vendor/tesseract/worker.min.js',
  'vendor/core/tesseract-core-simd-lstm.wasm.js', 'vendor/core/tesseract-core-lstm.wasm.js',
  'vendor/lang/eng.traineddata.gz', 'vendor/lang/por.traineddata.gz',
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
    await c.put('__ready__', new Response('1'));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('textsnap-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.includes('/dc3/')) return; // the DC-3 ground school lives under /dc3/ and is not part of this app
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' && await c.match('index.html'));
    return hit || fetch(req);
  })());
});
