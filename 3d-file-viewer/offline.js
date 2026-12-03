const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "c8f1a2f8";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/third-party-notices.txt","/assets/BufferGeometryUtils-CtSDwGcy.js","/assets/OrbitControls-CdLRD6Ju.js","/assets/STLExporter-BYFRJw69.js","/assets/camera-4Iy95ZdD.js","/assets/download-BW5EVOhu.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/fileViewer-DPah0KOP.css","/assets/fileViewer-D_MuxhJ4.js","/assets/focus-ouxozCTZ.js","/assets/folder-open-Zhta-FqR.js","/assets/guide-C8xqT5cH.css","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-5cQf5heV.js","/assets/site-navigation-3UUG5-up.js","/assets/site-navigation-BEZJFbPt.css","/assets/theme-BZn6B0Sk.js","/assets/theme-DtH8wM9M.css","/assets/theme-init.js","/assets/three.module--BIIszN3.js","/assets/upload-r4m2RjbV.js","/assets/use-length-unit-v_6M-QWs.js","/assets/video-format-IXfbwKVx.js","/assets/webcad-mark-q6V_46RK.svg","/assets/x-Cv6zL2p_.js"]);
const shell = "/3d-file-viewer/";
self.addEventListener('install', event => event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...files])).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (event.request.mode === 'navigate' && url.pathname === shell) {
    event.respondWith(fetch(event.request).catch(() => caches.open(cacheName).then(cache => cache.match(shell))));
  } else if (files.has(url.pathname)) {
    event.respondWith(caches.open(cacheName).then(cache => cache.match(url.pathname)).then(cached => cached || fetch(event.request)));
  }
});
