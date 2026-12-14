// Change this version on every release. The previous cache stays active until existing tabs close.
const base=self.registration.scope,prefix='aviaura:'+base+':',cacheName=prefix+'10.0.0';
const files=['index.html','manifest.webmanifest','styles.css','fonts.css','install.css','install.js','modules.js','questions.js','app.js','animations.js','lessons.js','notebook.js','geometry.js','calculators.js','practice.js','pdf-fonts.js','pdf.js','exams.js','icons/192.png','icons/512.png','icons/apple.png','icons/maskable.png'].map(path=>new URL(path,base).href);
async function populate(){
 const cache=await caches.open(cacheName);
 await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})));
}
self.addEventListener('install',event=>event.waitUntil(populate()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('message',event=>{
 if(event.data!=='STATUS')return;
 event.waitUntil((async()=>{
   let ready=false;
   try{const c=await caches.open(cacheName),keys=new Set((await c.keys()).map(k=>k.url));
   if(!files.every(f=>keys.has(f)))await populate();ready=true}catch{}
   event.source?.postMessage({type:'CACHE_STATUS',ready});
 })())
});
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url);url.search='';url.hash='';
 const asset=url.href===base?files[0]:url.href;
 if(!files.includes(asset))return;
 event.respondWith((async()=>{
   const cache=await caches.open(cacheName);
   return await cache.match(asset)||fetch(event.request);
 })());
});
