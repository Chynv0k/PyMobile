const C='pymobile-v4';
self.oninstall=()=>self.skipWaiting();
self.onactivate=e=>e.waitUntil(clients.claim());
self.onfetch=e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request))))};
