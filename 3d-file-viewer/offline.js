const prefix = 'webcad-file-viewer-';
const cacheName = prefix + "276b34c";
const files = new Set(["/3d-file-viewer/","/3d-file-viewer/dwg-decoder-notices.txt","/3d-file-viewer/import.worker-CL2DnM6g.js","/3d-file-viewer/third-party-notices.txt","/apple-touch-icon.png","/assets/BufferGeometryUtils-CcpDheij.js","/assets/DimensionInput-D29Y0aVg.js","/assets/DrawingSolidPreview-BQBgamZL.js","/assets/OrbitControls-D8K3Lh27.js","/assets/Preview-CRu6A39g.js","/assets/Preview-CTzlXDbN.css","/assets/STLExporter-Crg0e1QT.js","/assets/STLLoader-t6jVLD2L.js","/assets/SVGLoader-aTcDIIjR.js","/assets/ToolSettings-DknfIKII.js","/assets/box-DwgOWTAk.js","/assets/chevron-down-DLUGFkEc.js","/assets/clipper-CuXdUMKD.js","/assets/download-ScAvxnCz.js","/assets/draco_decoder-Z1_iN-Ht.wasm","/assets/draco_wasm_wrapper-fZCQGLGb.js","/assets/dwg2geo_wasm_bg-DBK4igBQ.wasm","/assets/dxf-viewer-D5I1GM0x.js","/assets/dxf-viewer-DV_nXaLD.css","/assets/file-viewer-Dd3wl2Q9.webp","/assets/file-viewer-layers-DSxQSRVV.webp","/assets/fileViewer-DAV1Tw_n.js","/assets/fileViewer-ogW7LPTA.css","/assets/focus-PH4Zqii_.js","/assets/folder-open-C_WZinAL.js","/assets/layers-CjladE_u.js","/assets/length-preference-BCg9BRjo.js","/assets/loading-BDa26MI-.js","/assets/loading-Csz69SDY.css","/assets/plus-CxPRiGgQ.js","/assets/preload-helper-BXl3LOEh.js","/assets/react-jf-4eN39.js","/assets/rotating-form-CRkQZD6o.mp3","/assets/ruler-BIe1ZfFu.js","/assets/site-footer-BwaqtVmf.css","/assets/site-header-B4s_AhzW.css","/assets/site-header-haHsuJy2.js","/assets/site-settings-Dd4SysGx.css","/assets/site-settings-Y7ZkYdh4.js","/assets/square-ogNkp1tR.js","/assets/three.module-AtjcRX3_.js","/assets/use-length-unit-CtYYJMaj.js","/assets/use-viewer-source-BlsO5o4E.js","/assets/useTransitionStatus-CwxdKVhE.js","/assets/video-format-BVqE0U3G.js","/assets/viewer-source-DlGqn5dA.js","/assets/webcad-logo-mOBmCley.svg","/assets/webcad-mark-q6V_46RK.svg","/assets/workspace-stl-Vu0pket7.js","/assets/x-CwO99a7q.js","/webcad-logo.png"]);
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
