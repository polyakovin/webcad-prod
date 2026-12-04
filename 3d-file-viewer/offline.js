const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "76dca799";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/third-party-notices.txt","/assets/BufferGeometryUtils-B9Z3DdH4.js","/assets/OrbitControls-k8So0Ub-.js","/assets/STLExporter-CV40ogCs.js","/assets/camera-C_JITc6Y.js","/assets/download-CgiENHls.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/fileViewer-DPah0KOP.css","/assets/fileViewer-Dt4Cla7S.js","/assets/focus-0loSP8a4.js","/assets/folder-open-Cgc2LDZy.js","/assets/guide-C8xqT5cH.css","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-CSS-g8n7.js","/assets/site-navigation-DzmCXe1w.css","/assets/site-navigation-IKDM-zmy.js","/assets/theme-CUulYVRs.js","/assets/theme-DBXUhGCP.css","/assets/theme-init.js","/assets/upload-V8WCcUlt.js","/assets/use-length-unit-CKruKfDO.js","/assets/video-format-DFWHcTNC.js","/assets/webcad-mark-q6V_46RK.svg","/assets/x-BjniHCOp.js"]);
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
