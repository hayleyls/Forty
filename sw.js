const V='forty-v1',FILES=['./','index.html','manifest.webmanifest','icons/apple-touch-icon.png','icons/icon-192.png','icons/icon-512.png','fonts/sofia-sans-extra-condensed-latin-800-normal.woff2','fonts/sofia-sans-latin-400-normal.woff2','fonts/sofia-sans-latin-600-normal.woff2','fonts/sofia-sans-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Network first for the page so updates arrive; cache for everything else and when offline.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const page=e.request.mode==='navigate';
 e.respondWith(page?fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')):caches.match(e.request).then(r=>r||fetch(e.request)))});
