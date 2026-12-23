const C='louvor-pib-v58';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','logo-pib.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{const cp=resp.clone();
  caches.open(C).then(c=>c.put(e.request,cp));return resp}).catch(()=>caches.match('index.html'))))});
self.addEventListener('push',e=>{let d={titulo:'Louvor PIB no Caiçara 🎶',texto:'Oi! Já ensaiou as músicas da escala? Reserve um tempinho pra ouvir 🙏'};
 try{const j=e.data.json();d={titulo:j.titulo||j.title||d.titulo,texto:j.texto||j.body||d.texto};}catch(err){
  try{if(e.data&&e.data.text())d.texto=e.data.text();}catch(e2){}}
 e.waitUntil(self.registration.showNotification(d.titulo,{body:d.texto}));});
self.addEventListener('notificationclick',e=>{e.notification.close();
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{
  for(const c of cs){if('focus' in c)return c.focus();}
  return clients.openWindow('./');}));});
