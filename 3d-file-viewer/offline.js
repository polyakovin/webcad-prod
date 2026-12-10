const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "ceee7d0b";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/dwg-decoder-notices.txt","/3d-file-viewer/import.worker-DB5rAuYP.js","/3d-file-viewer/third-party-notices.txt","/apple-touch-icon.png","/assets/BufferGeometryUtils-CkMssgle.js","/assets/DimensionInput-D0KHVBUv.js","/assets/DrawingSolidPreview-DtZ2C6_3.js","/assets/OrbitControls-2pFrXeOg.js","/assets/Preview-BXCnX33x.js","/assets/Preview-mWeHh67L.css","/assets/STLExporter-C8AUzfIt.js","/assets/STLLoader-W9ysu3_8.js","/assets/SVGLoader-DnPc_7Cs.js","/assets/box-7Rk4Pm4l.js","/assets/chevron-down-B1a0YK-L.js","/assets/clipper-CPjHHLCC.js","/assets/createLucideIcon-CbNMl78-.js","/assets/download-U0u1ft3h.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/dwg2geo_wasm_bg-DBK4igBQ.wasm","/assets/dxf-viewer-BAECDXdp.css","/assets/dxf-viewer-C5p0qp2u.js","/assets/fileViewer-CtCfDM_c.css","/assets/fileViewer-DYfMmKnU.js","/assets/focus-hvWpop-D.js","/assets/folder-open-FrINkR20.js","/assets/guide-CI1MlRjo.css","/assets/link-2-ByKkpY4E.js","/assets/loading-tJImSNec.js","/assets/plus-CsLpnd3X.js","/assets/preload-helper-BXl3LOEh.js","/assets/react-DR_UG3Xn.js","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-SyIBGNi6.js","/assets/site-header-B9KFV3Wj.css","/assets/site-header-Q-_7VH4q.js","/assets/site-toast-C8iITnpD.js","/assets/site-toast-CdG0YzU4.css","/assets/three.module-BWTO2jQY.js","/assets/upload-Buv19xVy.js","/assets/use-length-unit-n06VXaOK.js","/assets/use-viewer-source-CmvRcboJ.js","/assets/video-format-DSnDXeFu.js","/assets/viewer-source-DlGqn5dA.js","/assets/webcad-mark-q6V_46RK.svg","/assets/x-BI6KeGaJ.js","/webcad-logo.png"]);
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
