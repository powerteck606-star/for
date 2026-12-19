const CACHE='calcul-ecart-vp13-28';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./icon.svg'])).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
/* Ouverture telephone instantanee : page du cache, sans retelecharger
   toute la page en arriere-plan a chaque ouverture (cela retardait la
   synchronisation). Une nouvelle version arrive par sw.js : son
   installation remplit le nouveau cache, puis la page se recharge une
   fois dans la meme ouverture. Les donnees de synchronisation ne
   passent jamais par ce cache. */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.endsWith('hisab-alfarq-sync.json'))return;
e.respondWith(caches.open(CACHE).then(async c=>{
  const hit=await c.match(e.request,{ignoreSearch:true});
  if(hit)return hit;
  try{
    const r=await fetch(e.request);
    if(r&&r.ok)c.put(e.request,r.clone());
    return r;
  }catch(err){
    return c.match('./index.html');
  }
}));});
