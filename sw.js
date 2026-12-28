const CACHE='polyglide-v20';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./flags/en.jpg','./flags/pl.jpg','./flags/bg.jpg','./flags/it.jpg','./flags/de.jpg','./flags/cs.jpg','./flags/zh.jpg','./flags/ru.jpg','./flags/fr.jpg','./flags/tr.jpg'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return; // never touch Firebase / Google requests
  e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(ch=>ch.put(r,c));return res}).catch(()=>caches.match(r).then(x=>x||caches.match('./index.html'))));
});
