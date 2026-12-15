const prefix='lichtblick-'+self.registration.scope,cacheName=prefix+'-0.1.0';
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','index.html','app.js','style.css','texts.js','manifest.webmanifest','192.png','512.png',...Array.from({length:10},(_,i)=>i+'.jpg')])));
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix+'-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>clients.claim()));
self.onfetch=e=>e.respondWith(caches.open(cacheName).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)));
