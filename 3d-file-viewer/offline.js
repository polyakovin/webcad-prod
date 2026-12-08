const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "42e6bfa6";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/third-party-notices.txt","/assets/BufferGeometryUtils-CtSDwGcy.js","/assets/DimensionInput-C_BilYPs.js","/assets/OrbitControls-CdLRD6Ju.js","/assets/STLExporter-BYFRJw69.js","/assets/STLLoader-JV9vnGPd.js","/assets/camera-C_QKRHzl.js","/assets/chevron-down-Cy-K24-f.js","/assets/download-DNuAQF60.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/fileViewer-B2NsNUTk.css","/assets/fileViewer-Bj_nCqT_.js","/assets/focus-E_R5kjI5.js","/assets/folder-open-BQlqhC2Z.js","/assets/guide-C8xqT5cH.css","/assets/react-D7XrPgaL.js","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-CvGorAI7.js","/assets/site-navigation-B7dZhygE.js","/assets/site-navigation-Bdciqn5U.css","/assets/theme-init.js","/assets/three.module--BIIszN3.js","/assets/upload-CsQu_h8R.js","/assets/use-length-unit-CaBWWx1A.js","/assets/video-format-Dx1rsXCk.js","/assets/webcad-mark-q6V_46RK.svg","/assets/x-DlYf1lub.js"]);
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
