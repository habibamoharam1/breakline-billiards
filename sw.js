const key='breakline-ae068caad75c4db8'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(["192.png","512.png","grain.webp","index.html","manifest.webmanifest","table.webp","assets/barlow-condensed-latin-700-normal-BiX1y-Li.woff2","assets/index-CFtuKMzg.js","assets/index-k9ZiTdWG.css","assets/inter-latin-wght-normal-CYcOjjCb.woff2"].map(f=>new Request(f,{cache:'reload'})))))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('breakline-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(key).then(async c=>await c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreVary:true})||fetch(e.request)))}
