// 한 번 열면 인터넷 없이도 놀 수 있게 저장해 둔다
const C='pongshiba-3687c189',F=["./", "three.min.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pongshiba-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.mode=='navigate')return e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');
  const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put('./',r.clone());return r});if(!old)return net;
  return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(r=>setTimeout(()=>r(old),2500))])})());
  if(e.request.method=='GET'&&new URL(e.request.url).origin==location.origin)e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
