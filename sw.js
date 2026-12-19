const version='vptkids-1'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./ball.svg','./app.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope)||e.request.method!='GET')return
 e.respondWith(fetch(e.request).catch(()=>caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true}))))
}