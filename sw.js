// Keeps the novel on the reader's device so it opens without internet.
const NAME='novel-568d3aab',NEED=['./','index.html'],EXTRA=['mira.jpg','table.jpg','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(c=>c.addAll(NEED.map(f=>new Request(f,{cache:'reload'}))).then(()=>Promise.allSettled(EXTRA.map(f=>c.add(f))))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('novel-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('message',e=>e.waitUntil(caches.open(NAME).then(c=>Promise.all(e.data.map(async u=>{try{const r=await fetch(u,{mode:'cors'});if(r.ok)await c.put(u,r)}catch{}})))));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 if(q.mode==='navigate'){
  // Newest version if it arrives within 3 seconds, otherwise the saved copy; the newer one is kept for next time.
  const live=fetch(q).then(async r=>{if(r.ok)await(await caches.open(NAME)).put('./',r.clone());return r});
  const saved=()=>caches.match('./');
  e.waitUntil(live.catch(()=>{}));
  e.respondWith(Promise.race([live,new Promise(r=>setTimeout(r,3000)).then(saved)]).catch(saved).then(r=>r||live));
 }
 else if(q.url.endsWith('.mp3'))e.respondWith(caches.open('music-1').then(async c=>{const h=await c.match(q.url);if(h)return h;const r=await fetch(q.url);if(r.status===200)e.waitUntil(c.put(q.url,r.clone()));return r}));
 else e.respondWith(caches.match(q,{ignoreVary:true}).then(r=>r||fetch(q)))});
