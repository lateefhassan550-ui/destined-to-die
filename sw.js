// Keeps the novel on the reader's device so it opens without internet.
const NAME='novel-914b227f',NEED=['./','index.html'],EXTRA=['manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(NEED).then(()=>Promise.allSettled(EXTRA.map(f=>c.add(f))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('novel-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('message',e=>e.waitUntil(caches.open(NAME).then(c=>Promise.all(e.data.map(async u=>{try{const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r)}catch{}})))));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(NAME).then(c=>c.put('./',k)))}return r}).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(q,{ignoreVary:true}).then(r=>r||fetch(q)))});
