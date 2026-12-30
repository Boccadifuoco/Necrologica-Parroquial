// R.I.P. – funciona sin conexión. Al cambiar algún archivo, sube el número de versión.
const CACHE='rip-v3';
const FILES=[
 "./",
 "index.html",
 "manifest.webmanifest",
 "fonts/fonts.css",
 "icons/icon.svg",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "icons/icon-maskable-192.png",
 "icons/icon-maskable-512.png",
 "icons/apple-touch-icon.png",
 "icons/favicon-32.png",
 "fonts/cormorant-garamond-latin-500-normal.woff2",
 "fonts/cormorant-garamond-latin-ext-500-normal.woff2",
 "fonts/cormorant-garamond-latin-600-normal.woff2",
 "fonts/cormorant-garamond-latin-ext-600-normal.woff2",
 "fonts/cormorant-garamond-latin-700-normal.woff2",
 "fonts/cormorant-garamond-latin-ext-700-normal.woff2",
 "fonts/cormorant-garamond-latin-500-italic.woff2",
 "fonts/cormorant-garamond-latin-700-italic.woff2",
 "fonts/cormorant-garamond-latin-ext-700-italic.woff2",
 "fonts/cormorant-garamond-latin-ext-500-italic.woff2",
 "fonts/eb-garamond-latin-400-normal.woff2",
 "fonts/eb-garamond-latin-ext-400-normal.woff2",
 "fonts/eb-garamond-latin-500-normal.woff2",
 "fonts/eb-garamond-latin-ext-500-normal.woff2",
 "fonts/eb-garamond-latin-600-normal.woff2",
 "fonts/eb-garamond-latin-ext-600-normal.woff2",
 "fonts/eb-garamond-latin-700-normal.woff2",
 "fonts/eb-garamond-latin-ext-700-normal.woff2",
 "fonts/eb-garamond-latin-400-italic.woff2",
 "fonts/eb-garamond-latin-ext-400-italic.woff2"
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // la página: primero la red (para recibir cambios), y si no hay conexión, la copia guardada
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(k=>k.put('./',c));return r}).catch(()=>caches.match('./')));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
