const C='ngorongoro-page-v1';const P='ngorongoro.html';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add(P)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(!u.pathname.endsWith('/'+P))return;e.respondWith(caches.open(C).then(c=>c.match(P).then(h=>{const n=fetch(e.request).then(r=>{if(r.ok)c.put(P,r.clone());return r;}).catch(()=>h);return h||n;})));});
