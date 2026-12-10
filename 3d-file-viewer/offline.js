const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "8ec74e23";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/dwg-decoder-notices.txt","/3d-file-viewer/import.worker-DB5rAuYP.js","/3d-file-viewer/third-party-notices.txt","/apple-touch-icon.png","/assets/BufferGeometryUtils-CkMssgle.js","/assets/DimensionInput-DPV_hOTl.js","/assets/DrawingSolidPreview-DWuT-M_-.js","/assets/OrbitControls-2pFrXeOg.js","/assets/Preview-CTzlXDbN.css","/assets/Preview-CU1fMxfm.js","/assets/STLExporter-C8AUzfIt.js","/assets/STLLoader-W9ysu3_8.js","/assets/SVGLoader-DnPc_7Cs.js","/assets/ToolButton-yWbHWj4Q.js","/assets/box-BUqMZn6I.js","/assets/chevron-down-CsROhBCZ.js","/assets/clipper-BYgygH9t.js","/assets/download-C17dOY9B.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/dwg2geo_wasm_bg-DBK4igBQ.wasm","/assets/dxf-viewer-C4sNSVsr.js","/assets/dxf-viewer-DV_nXaLD.css","/assets/file-viewer-Dd3wl2Q9.webp","/assets/file-viewer-layers-DSxQSRVV.webp","/assets/fileViewer-JJpSjEbe.js","/assets/fileViewer-nWzb_rrV.css","/assets/focus-CIqOMnEp.js","/assets/folder-open-VHpgdjQO.js","/assets/layers-BYbFZhcp.js","/assets/loading-CI1MlRjo.css","/assets/loading-wN_7Bcup.js","/assets/plus-DA4iBerE.js","/assets/preload-helper-BXl3LOEh.js","/assets/react-CRS6Nvih.js","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-8sIBKD5K.js","/assets/site-header-C3iddXYy.css","/assets/site-header-DdHzZ2pg.js","/assets/square-Cjel9WKA.js","/assets/three.module-BWTO2jQY.js","/assets/tool-tooltip-BXRXpSmQ.js","/assets/tool-tooltip-H-AI5BIL.css","/assets/use-length-unit-BwMFFzbJ.js","/assets/use-viewer-source-Dbwc6yLW.js","/assets/video-format-DSnDXeFu.js","/assets/viewer-source-DlGqn5dA.js","/assets/webcad-mark-q6V_46RK.svg","/assets/workspace-stl-Vu0pket7.js","/assets/x-D3i3v3ph.js","/webcad-logo.png"]);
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
