const CACHE='calcul-ecart-vp13-26';
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./icon.svg'])).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
/* Ouverture telephone instantanee : page du cache d'abord,
   mise a jour en arriere-plan pour l'ouverture suivante.
   Les donnees de synchronisation ne passent jamais par ce cache. */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method!=='GET'||u.origin!==location.origin)return;
if(u.pathname.endsWith('hisab-alfarq-sync.json'))return;
e.respondWith(caches.open(CACHE).then(async c=>{
  const hit=await c.match(e.request,{ignoreSearch:true});
  const net=fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r;}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit;}
  const r=await net;
  return r||c.match('./index.html');
}));});
