// Zyra: service worker.
// Rede primeiro: com internet, sempre entrega a versão mais nova (e guarda uma cópia).
// Sem internet, ou se a rede demorar mais que ESPERA, entrega a cópia guardada.
// Seus dados (treinos, água, peso) ficam no localStorage e não são tocados aqui.
const C='zyra-v10',F=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png'],ESPERA=4000;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const q=e.request;
 if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return; // fontes e outros sites: o navegador cuida
 const net=fetch(q,{cache:'no-cache'}).then(r=>{if(r&&r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith((async()=>{
  const old=(await caches.match(q,{ignoreSearch:true}))||(q.mode==='navigate'?await caches.match('./index.html'):undefined);
  if(!old)return net;
  const r=await Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),ESPERA))]);
  return r.ok?r:old;
 })());
});
