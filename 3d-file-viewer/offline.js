const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "32f15baa";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/dwg-decoder-notices.txt","/3d-file-viewer/import.worker-DB5rAuYP.js","/3d-file-viewer/third-party-notices.txt","/apple-touch-icon.png","/assets/BufferGeometryUtils-CkMssgle.js","/assets/DimensionInput-BCxh8bvE.js","/assets/DrawingSolidPreview-rMzjao9T.js","/assets/OrbitControls-2pFrXeOg.js","/assets/PanelDivider-uuwn62CK.js","/assets/Preview-C7vTenSN.js","/assets/Preview-mWeHh67L.css","/assets/STLExporter-C8AUzfIt.js","/assets/STLLoader-W9ysu3_8.js","/assets/SVGLoader-DnPc_7Cs.js","/assets/box-CJmdY4fk.js","/assets/chevron-down-CCVTL6_V.js","/assets/clipper-D5HT8Wp0.js","/assets/download-DMuIJlNj.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/dwg2geo_wasm_bg-DBK4igBQ.wasm","/assets/dxf-viewer-CgC7B9-g.css","/assets/dxf-viewer-DRvX7MAp.js","/assets/fileViewer-Cxtn9LNQ.css","/assets/fileViewer-DReSHsRs.js","/assets/focus-P1yn0LPt.js","/assets/folder-open-CNNwuCw5.js","/assets/guide-CI1MlRjo.css","/assets/loading-D3QVIRl_.js","/assets/panel-divider-CQmMTdBO.css","/assets/panel-divider-Rcy6lPEg.js","/assets/panel-right-SIHOWQ8-.js","/assets/plus-F4y21loI.js","/assets/preload-helper-BXl3LOEh.js","/assets/react-DM_wcNCf.js","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-D-W0DhfW.js","/assets/site-header-B9KFV3Wj.css","/assets/site-header-Q-_7VH4q.js","/assets/three.module-BWTO2jQY.js","/assets/upload-ZiVCYbUg.js","/assets/use-length-unit-sikHQPKD.js","/assets/use-viewer-source-CVF2_Aap.js","/assets/video-format-DSnDXeFu.js","/assets/viewer-source-DlGqn5dA.js","/assets/webcad-mark-q6V_46RK.svg","/assets/x-BT-KMEiA.js","/webcad-logo.png"]);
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
