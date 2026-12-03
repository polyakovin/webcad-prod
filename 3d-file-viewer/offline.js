const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "8fae9607";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/third-party-notices.txt","/assets/BufferGeometryUtils-B9Z3DdH4.js","/assets/OrbitControls-k8So0Ub-.js","/assets/STLExporter-CV40ogCs.js","/assets/camera-B9znLuS3.js","/assets/download-UZQ4rEhs.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/fileViewer-DPah0KOP.css","/assets/fileViewer-Sr-GcEXK.js","/assets/focus-hjc7LU3q.js","/assets/folder-open-BKAstS-W.js","/assets/guide-C8xqT5cH.css","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-DYBhM0hz.js","/assets/site-navigation-BEZJFbPt.css","/assets/site-navigation-CcguhRC9.js","/assets/theme-BZn6B0Sk.js","/assets/theme-DtH8wM9M.css","/assets/theme-init.js","/assets/upload-C2ImjT1q.js","/assets/use-length-unit-Bv1B75IC.js","/assets/video-format-DFWHcTNC.js","/assets/webcad-mark-q6V_46RK.svg","/assets/x-h-6DcgpV.js"]);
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
