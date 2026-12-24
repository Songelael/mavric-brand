const version='mavric-studio-v1',assets=['./','../base.css','../media.css','../data.js','../studio.js','../mark.svg','./manifest.webmanifest']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method==='GET'&&assets.some(a=>new URL(a,self.location.href).pathname===u.pathname)&&u.origin===self.location.origin)e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(version).then(c=>c.put(e.request,copy)).catch(()=>{})}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))})
