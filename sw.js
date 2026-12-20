const version='VPTKids-33'
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(['./','./index.html','./app.webmanifest','./icon-48.png','./icon-180.png','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(Promise.all([caches.delete('VPTKids-32'),caches.delete('VPTKids-31'),caches.delete('VPTKids-30'),caches.delete('VPTKids-29'),caches.delete('VPTKids-28'),caches.delete('VPTKids-27'),caches.delete('VPTKids-26'),caches.delete('VPTKids-25'),caches.delete('VPTKids-24'),caches.delete('VPTKids-23'),caches.delete('VPTKids-22'),caches.delete('VPTKids-21'),caches.delete('VPTKids-20'),self.clients.claim()]))
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope)||e.request.method!='GET')return
 e.respondWith(fetch(e.request).catch(()=>caches.open(version).then(c=>c.match(e.request,{ignoreSearch:true}))))
}