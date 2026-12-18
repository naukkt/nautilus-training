const C='nautilus-v48-korrekturtest9-dashboard';const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon.svg','./KATALOG.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nautilus-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(e.request.mode==='navigate'?fetch(e.request).catch(()=>caches.match('./index.html')):caches.match(e.request).then(r=>r||fetch(e.request)))});
