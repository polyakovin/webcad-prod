const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "54093a2";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/third-party-notices.txt","/assets/BufferGeometryUtils-CtSDwGcy.js","/assets/OrbitControls-CdLRD6Ju.js","/assets/STLExporter-BYFRJw69.js","/assets/camera-qs2nMSjW.js","/assets/download-D9ofg516.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/fileViewer-CJXRVEx8.css","/assets/fileViewer-_DM6fl9M.js","/assets/focus-B-WQ8CL4.js","/assets/folder-open-CKWwZs5q.js","/assets/guide-C8xqT5cH.css","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-D2coT8nd.js","/assets/site-navigation-BEZJFbPt.css","/assets/site-navigation-wblwx7zF.js","/assets/theme-BgjKIqUR.js","/assets/theme-DtH8wM9M.css","/assets/theme-init.js","/assets/three.module--BIIszN3.js","/assets/upload-BFcicwlw.js","/assets/video-format-IXfbwKVx.js","/assets/webcad-mark-q6V_46RK.svg","/assets/x-CNzfrr9I.js"]);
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
