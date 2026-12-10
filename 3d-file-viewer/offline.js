const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "863332a3";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/dwg-decoder-notices.txt","/3d-file-viewer/import.worker-CL2DnM6g.js","/3d-file-viewer/third-party-notices.txt","/apple-touch-icon.png","/assets/BufferGeometryUtils-CkMssgle.js","/assets/DimensionInput-DPV_hOTl.js","/assets/DrawingSolidPreview-DlYPWEEa.js","/assets/OrbitControls-2pFrXeOg.js","/assets/Preview-CTzlXDbN.css","/assets/Preview-D6BRmivj.js","/assets/STLExporter-C8AUzfIt.js","/assets/STLLoader-W9ysu3_8.js","/assets/SVGLoader-DnPc_7Cs.js","/assets/ToolButton-CNkuLhDe.js","/assets/box-bvqRePx3.js","/assets/chevron-down-CjRIKpUj.js","/assets/clipper-BYgygH9t.js","/assets/download-D6UREg48.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/dwg2geo_wasm_bg-DBK4igBQ.wasm","/assets/dxf-viewer-Cay9p5od.js","/assets/dxf-viewer-DV_nXaLD.css","/assets/file-viewer-Dd3wl2Q9.webp","/assets/file-viewer-layers-DSxQSRVV.webp","/assets/fileViewer-DDhOv5zw.js","/assets/fileViewer-nWzb_rrV.css","/assets/focus-D5w7NHEB.js","/assets/folder-open-CQhDytw9.js","/assets/layers-B83tIuAP.js","/assets/loading-CI1MlRjo.css","/assets/loading-wN_7Bcup.js","/assets/plus-Wynxa3Yk.js","/assets/preload-helper-BXl3LOEh.js","/assets/react-CRS6Nvih.js","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-DZ0ofxuQ.js","/assets/site-header-C3iddXYy.css","/assets/site-header-DdHzZ2pg.js","/assets/square-DH86cKSp.js","/assets/three.module-BWTO2jQY.js","/assets/tool-tooltip-BXRXpSmQ.js","/assets/tool-tooltip-H-AI5BIL.css","/assets/use-length-unit-BwMFFzbJ.js","/assets/use-viewer-source-B7_SGSAC.js","/assets/video-format-DSnDXeFu.js","/assets/viewer-source-DlGqn5dA.js","/assets/webcad-mark-q6V_46RK.svg","/assets/workspace-stl-Vu0pket7.js","/assets/x-G4E52P6G.js","/webcad-logo.png"]);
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
