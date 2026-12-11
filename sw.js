self.addEventListener('fetch',e=>e.respondWith(caches.open('nfc-v5').then(c=>fetch(e.request).then(r=>{c.put(e.request,r.clone());return r;}).catch(()=>c.match(e.request)))));

