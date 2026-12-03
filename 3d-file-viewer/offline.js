const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "af1db5bb";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/third-party-notices.txt","/assets/3MFLoader-BwEMIuzZ.js","/assets/BufferGeometryUtils-CtSDwGcy.js","/assets/OrbitControls-CdLRD6Ju.js","/assets/STLExporter-BYFRJw69.js","/assets/camera-qs2nMSjW.js","/assets/download-D9ofg516.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/fileViewer-CY8KrznY.js","/assets/fileViewer-Df6Jup6r.css","/assets/focus-B-WQ8CL4.js","/assets/folder-open-CKWwZs5q.js","/assets/guide-C8xqT5cH.css","/assets/ruler-D2coT8nd.js","/assets/site-navigation-BEZJFbPt.css","/assets/site-navigation-wblwx7zF.js","/assets/theme-BgjKIqUR.js","/assets/theme-DtH8wM9M.css","/assets/theme-init.js","/assets/three.module--BIIszN3.js","/assets/upload-BFcicwlw.js","/assets/webcad-mark-q6V_46RK.svg","/assets/x-CNzfrr9I.js"]);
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
