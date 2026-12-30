// Cambia la versión en cada publicación: es lo que descarga la nueva copia en los dispositivos.
const version='VPTKids-36'
const files=['./','./index.html','./app.webmanifest','./icon-48.png','./icon-180.png','./icon-192.png','./icon-512.png']
self.oninstall=e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(n=>/^VPTKids-\d+$/.test(n)&&n!==version).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))
// Se abre siempre desde la copia guardada, sin esperar a la red. La página se renueva por detrás para la próxima vez.
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope)||e.request.method!='GET')return
 const page=e.request.mode==='navigate'
 const cache=caches.open(version)
 const saved=cache.then(c=>c.match(page?'./index.html':e.request,{ignoreSearch:true}))
 e.respondWith(saved.then(r=>r||fetch(e.request)))
 if(page)e.waitUntil(cache.then(async c=>{
  const fresh=await fetch('./index.html',{cache:'no-cache'})
  if(fresh.ok)await c.put('./index.html',fresh)
 }).catch(()=>{}))
}
