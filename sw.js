const C="studio-5a8fa476",A=["./","index.html","app.js","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
const font=u.hostname.startsWith("fonts.g");if(u.origin!==location.origin&&!font)return;
e.respondWith(caches.match(e.request,{ignoreSearch:!font}).then(h=>h||fetch(e.request).then(r=>{if(r.ok||r.type==="opaque"){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r}).catch(()=>e.request.mode==="navigate"?caches.match("index.html"):Response.error())))});
