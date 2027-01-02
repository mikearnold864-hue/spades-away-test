// Newest version when online, saved copy when offline.
const C='spades-away',F=['./','outfit.woff2','manifest.webmanifest','icon-192.png','icon-180.png',...'judy jerry ross helga harv rudy jules mimi nashon popsie steve brooks patrice mayor larry lion fox owl raccoon bulldog cat tortoise otter bear flamingo rooster retriever parrot butterfly frog heart'.split(' ').map(n=>`faces/${n}.webp`)];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C),stop=new AbortController(),t=setTimeout(()=>stop.abort(),4000);
    try{const r=await fetch(e.request.url,{cache:'no-cache',signal:stop.signal});if(r.ok)c.put(e.request.url,r.clone());return r}
    catch(x){return await c.match(e.request.url)||(e.request.mode=='navigate'&&await c.match('./'))||Response.error()}finally{clearTimeout(t)}})())});
