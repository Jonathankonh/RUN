// Sofort aus dem Speicher laden, im Hintergrund aktualisieren
const C='run-1';
const F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','outfit-latin-200-normal.woff2','outfit-latin-300-normal.woff2','outfit-latin-400-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true});
const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
