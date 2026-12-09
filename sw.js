const CACHE='wordle-recall-lab-v4.1.2';
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(x=>new Request(x,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('wordle-recall-lab-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){event.respondWith((async()=>{try{const response=await fetch(r);if(response.ok)return response;throw Error('network')}catch{const cached=await caches.match(new URL('./index.html',self.registration.scope));return cached||Response.error()}})());return}
 if(ASSETS.some(x=>u.href===new URL(x,self.registration.scope).href))event.respondWith((async()=>await caches.match(r)||await fetch(r))());
});
