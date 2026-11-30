const cachePrefix='neon-rift-offline-';
const cacheName=cachePrefix+'embrace-lift-1';
const scope=new URL(self.registration.scope);
const entry=new URL('index.html',scope).href;

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const response=await fetch(new URL('offline-assets.json',scope),{cache:'reload'});
    if(!response.ok)throw new Error('Offline manifest unavailable');
    const files=await response.json();
    const cache=await caches.open(cacheName);
    // Limit concurrent transfers and activate only when every required file is present.
    for(let i=0;i<files.length;i+=12){
      await cache.addAll(files.slice(i,i+12).map(path=>new Request(new URL(path,scope),{cache:'reload'})));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(name=>name.startsWith(cachePrefix)&&name!==cacheName).map(name=>caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch',event=>{
  const {request}=event;
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  if(request.mode==='navigate'){
    const path=url.pathname.slice(scope.pathname.length);
    if(path!==''&&path!=='index.html')return;
    // Pair the precached entry page with its exact script versions when offline.
    event.respondWith(fetch(request).catch(async()=>{
      const cache=await caches.open(cacheName);
      return (await cache.match(entry))||Response.error();
    }));
    return;
  }
  if(!['image','style','script'].includes(request.destination))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    const cached=await cache.match(request,{ignoreSearch:request.destination==='image'&&!url.search});
    if(url.pathname===new URL('account-config.js',scope).pathname){
      return fetch(request).catch(()=>cached||Response.error());
    }
    if(cached)return cached;
    const response=await fetch(request);
    const portrait=url.pathname.startsWith(new URL('art/big/',scope).pathname);
    if(request.destination==='image'&&portrait&&response.ok){
      try{await cache.put(request,response.clone())}catch{}
    }
    return response;
  })());
});
