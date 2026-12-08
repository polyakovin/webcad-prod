const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "a054fa0b";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/third-party-notices.txt","/apple-touch-icon.png","/assets/BufferGeometryUtils-CkMssgle.js","/assets/DimensionInput-D0KHVBUv.js","/assets/OrbitControls-2pFrXeOg.js","/assets/STLExporter-C8AUzfIt.js","/assets/STLLoader-W9ysu3_8.js","/assets/box-7Rk4Pm4l.js","/assets/camera-ClspdSlT.js","/assets/chevron-down-B1a0YK-L.js","/assets/createLucideIcon-CbNMl78-.js","/assets/download-U0u1ft3h.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/fileViewer-5RJHwf7Z.css","/assets/fileViewer-CsDJ6kC6.js","/assets/focus-hvWpop-D.js","/assets/folder-open-FrINkR20.js","/assets/guide-CI1MlRjo.css","/assets/loading-tJImSNec.js","/assets/react-DR_UG3Xn.js","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-_mc7EPp2.js","/assets/site-header-B9KFV3Wj.css","/assets/site-header-Q-_7VH4q.js","/assets/three.module-BWTO2jQY.js","/assets/upload-Buv19xVy.js","/assets/use-length-unit-n06VXaOK.js","/assets/video-format-vfLqdSiA.js","/assets/webcad-mark-q6V_46RK.svg","/assets/x-B3K5WaGS.js","/webcad-logo.png"]);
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
