const C='cutmaster-v3.2';const F=['./cutmaster.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('cutmaster')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.pathname.includes('/cut-app/'))return;
 if(u.pathname.endsWith('cutmaster.html')||u.pathname.endsWith('/cut-app/cutmaster')){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put('./cutmaster.html',cp));return r;}).catch(()=>caches.match('./cutmaster.html')));return;}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
