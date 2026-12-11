// 誰是臥底・家族版 service worker：離線快取外殼
const CACHE='wodi-v1';
const CORE=[
 './',
 './誰是臥底・家族版.html',
 './manifest.webmanifest',
 './icon-192.png',
 './icon-512.png',
 './icon-maskable-512.png',
 './apple-touch-icon.png',
 'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js'
];
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
 if(e.request.method!='GET')return;
 e.respondWith(
  caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
   if(res.ok&&(e.request.url.startsWith(self.location.origin)||e.request.url.includes('cdn.jsdelivr.net'))){
    const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));
   }
   return res;
  }))
 );
});
