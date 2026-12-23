const V='garagemcar-v15';
const FILES=['./','index.html','manifest.webmanifest','fonts.css','bebas-neue-latin-400-normal.woff2','roboto-latin-400-normal.woff2','roboto-latin-500-normal.woff2','roboto-latin-700-normal.woff2','icon-192.png','icon-512.png','maskable-512.png','pdf.min.mjs','pdf.worker.min.mjs'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))))});
