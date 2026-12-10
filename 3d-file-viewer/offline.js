const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "35eba44e";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/dwg-decoder-notices.txt","/3d-file-viewer/import.worker-DB5rAuYP.js","/3d-file-viewer/third-party-notices.txt","/apple-touch-icon.png","/assets/BufferGeometryUtils-CkMssgle.js","/assets/DimensionInput-BG8oxMzx.js","/assets/DrawingSolidPreview-CzAOoP-v.js","/assets/OrbitControls-2pFrXeOg.js","/assets/PanelDivider-CPeCgwtA.js","/assets/Preview-Dr3N98g4.js","/assets/Preview-mWeHh67L.css","/assets/STLExporter-C8AUzfIt.js","/assets/STLLoader-W9ysu3_8.js","/assets/SVGLoader-DnPc_7Cs.js","/assets/box-_R_aX5jK.js","/assets/chevron-down-Ck3G0APa.js","/assets/clipper-BYgygH9t.js","/assets/download-CMOkf1j1.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/dwg2geo_wasm_bg-DBK4igBQ.wasm","/assets/dxf-viewer-Bc7P6zLE.js","/assets/dxf-viewer-CgC7B9-g.css","/assets/file-viewer-C7ONQ2_g.webp","/assets/file-viewer-layers-BHxEidAZ.webp","/assets/fileViewer-BJkZ9_Qn.js","/assets/fileViewer-Cxtn9LNQ.css","/assets/focus-CuduWYlE.js","/assets/folder-open-BnZb5uSd.js","/assets/loading-CI1MlRjo.css","/assets/loading-wN_7Bcup.js","/assets/panel-divider-CQmMTdBO.css","/assets/panel-divider-Rcy6lPEg.js","/assets/panel-right-Dw922DgK.js","/assets/plus-BPDmBsCD.js","/assets/preload-helper-BXl3LOEh.js","/assets/react-CRS6Nvih.js","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-CC3WdNFU.js","/assets/site-header-C3iddXYy.css","/assets/site-header-C8q04Raa.js","/assets/three.module-BWTO2jQY.js","/assets/upload-CHFK81-1.js","/assets/use-length-unit-DiAyNero.js","/assets/use-viewer-source-Dbwc6yLW.js","/assets/video-format-DSnDXeFu.js","/assets/viewer-source-DlGqn5dA.js","/assets/webcad-mark-q6V_46RK.svg","/assets/workspace-stl-Vu0pket7.js","/assets/x-BQGJu62D.js","/webcad-logo.png"]);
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
