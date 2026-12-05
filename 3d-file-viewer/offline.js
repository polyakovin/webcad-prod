const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "1a5f8bdb";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/third-party-notices.txt","/assets/BufferGeometryUtils-CtSDwGcy.js","/assets/OrbitControls-CdLRD6Ju.js","/assets/STLExporter-BYFRJw69.js","/assets/STLLoader-JV9vnGPd.js","/assets/camera-DyHLaFKw.js","/assets/download-0yMQdx69.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/fileViewer-C5Arz5zP.js","/assets/fileViewer-DPah0KOP.css","/assets/focus-D_baSmvo.js","/assets/folder-open-CJwY8Tns.js","/assets/guide-C8xqT5cH.css","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-B0Crb3L7.js","/assets/site-navigation-DzmCXe1w.css","/assets/site-navigation-MFYgxYUr.js","/assets/theme-DotueGgg.css","/assets/theme-d2RSLtnu.js","/assets/theme-init.js","/assets/three.module--BIIszN3.js","/assets/upload-OzeBFqj4.js","/assets/use-length-unit-CUDBayRs.js","/assets/video-format-Dx1rsXCk.js","/assets/webcad-mark-q6V_46RK.svg","/assets/x-2GcCJokC.js"]);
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
