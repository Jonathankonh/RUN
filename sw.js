// Seite zuerst aus dem Netz (damit Updates ankommen), sonst aus dem Speicher
const C='run-3';
const F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','outfit-latin-200-normal.woff2','outfit-latin-300-normal.woff2','outfit-latin-400-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('run-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true});
const net=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(e.request,r.clone());return r});
if(!hit)return net;e.waitUntil(net.catch(()=>{}));
if(e.request.mode!='navigate')return hit;
return Promise.race([net.then(r=>r.ok?r:hit,()=>hit),new Promise(ok=>setTimeout(()=>ok(hit),2500))])}))});
