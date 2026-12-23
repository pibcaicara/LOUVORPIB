const C='louvor-pib-v70';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','logo-pib.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{const cp=resp.clone();
  caches.open(C).then(c=>c.put(e.request,cp));return resp}).catch(()=>caches.match('index.html'))))});
function destinoDaNotificacao(j){
 if(!j||typeof j!=='object')return null;
 const conversa=j.conversa||j.chatConversa||j.conversation
  ||((j.destino==='chat'||j.tipo==='chat')?(j.deId||j.remetenteId||j.senderId):null);
 if(conversa||j.destino==='chat'||j.tipo==='chat')
  return{destino:'chat',conversa:conversa?String(conversa):null};
 if(['avisos','musica','inicio'].includes(j.destino))
  return{destino:j.destino,musica:j.musica!=null?Number(j.musica):null};
 return null;}
self.addEventListener('push',e=>{let d={titulo:'Louvor PIB no Caiçara 🎶',texto:'Oi! Já ensaiou as músicas da escala? Reserve um tempinho pra ouvir 🙏',destino:null};
 try{const j=e.data.json();d={titulo:j.titulo||j.title||d.titulo,texto:j.texto||j.body||d.texto,
  destino:destinoDaNotificacao(j)};}catch(err){
  try{if(e.data&&e.data.text())d.texto=e.data.text();}catch(e2){}}
 const opcoes={body:d.texto,icon:'logo-pib.png'};
 if(d.destino)opcoes.data=d.destino;
 e.waitUntil(self.registration.showNotification(d.titulo,opcoes));});
self.addEventListener('notificationclick',e=>{e.notification.close();
 const d=destinoDaNotificacao(e.notification.data||{})||{destino:'inicio'};
 const url=new URL('./',self.registration.scope);
 url.searchParams.set('abrir',d.destino);
 if(d.conversa)url.searchParams.set('conversa',d.conversa);
 if(d.musica!=null&&!Number.isNaN(d.musica))url.searchParams.set('musica',String(d.musica));
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(async cs=>{
  for(const c of cs){
   try{c.postMessage(Object.assign({tipo:'louvor-notificacao'},d));}catch(err){}
   if('focus' in c)return c.focus();}
  return clients.openWindow(url.href);}));});
