const CACHE='pollen-main-v2.5.1-relay-overlap';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const urls=new Set(ASSETS.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k==='pollen-v1.9'||(k.startsWith('pollen-main-')&&k!==CACHE)).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!urls.has(u.origin+u.pathname))return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(CACHE);await c.put(new URL('./index.html',self.registration.scope).href,r.clone())}return r}).catch(async()=>{const c=await caches.open(CACHE);return c.match(new URL('./index.html',self.registration.scope).href)}));return}
e.respondWith(caches.open(CACHE).then(async c=>(await c.match(u.origin+u.pathname))||fetch(e.request)))});
