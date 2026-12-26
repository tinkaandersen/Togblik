const N='togblik-0.10',F=['./','index.html','manifest.webmanifest','ikon-180.png','ikon-512.png']
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(F)))})
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('togblik-')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())))
// Nyeste version når siden svarer, ellers den gemte (også hvis siden er lukket og svarer 404)
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(N).then(x=>x.put(e.request,c)))}if(r.ok||r.type==='opaqueredirect')return r;throw r}).catch(f=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(f instanceof Response?f:Response.error()))))})
