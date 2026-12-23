const CACHE='epicmealplanner-v3.4.0-purple';
const FILES=['./','./index.html','./styles.css','./app.js','./recipes.json','./ingredients.json','./manifest.json','./icon-192.png','./icon-512.png','./banner.webp','./favicon.ico'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('epicmealplanner-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;event.respondWith(caches.open(CACHE).then(c=>c.match(event.request.mode==='navigate'?new URL('./index.html',self.registration.scope).href:event.request)).then(hit=>hit||fetch(event.request)));});
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
