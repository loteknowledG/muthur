const CACHE='muthur-v4';
const CORE=['/','/manifest.webmanifest','/icon.svg'];

self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  const response=await fetch('/',{cache:'reload'});
  if(!response.ok)throw Error('Could not fetch the app shell.');
  const html=await response.clone().text();
  const discovered=[...html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)].map(match=>match[1]);
  await cache.put('/',response);
  await cache.addAll([...new Set([...CORE.slice(1),...discovered])]);
  await self.skipWaiting();
})()));

self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(name=>name!==CACHE).map(name=>caches.delete(name)));
  await self.clients.claim();
})()));

self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).then(response=>{
      if(response.ok)event.waitUntil(caches.open(CACHE).then(cache=>cache.put('/',response.clone())));
      return response;
    }).catch(()=>caches.match('/')));
    return;
  }
  event.respondWith(caches.match(event.request,{ignoreVary:true}).then(cached=>cached||fetch(event.request).then(response=>{
    if(response.ok&&new URL(event.request.url).origin===self.location.origin){
      event.waitUntil(caches.open(CACHE).then(cache=>cache.put(event.request,response.clone())));
    }
    return response;
  }).catch(()=>Response.error())));
});
