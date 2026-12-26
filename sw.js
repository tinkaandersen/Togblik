const N='togblik-0.8',F=['./','index.html','manifest.webmanifest','ikon-180.png','ikon-512.png']
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(F)))})
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('togblik-')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())))
// Nyeste version når der er net, ellers den gemte
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(N).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))})
