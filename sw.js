const CACHE='consult-v2';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith(fetch(req).then(res=>{const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));return res}).catch(()=>caches.match(req).then(r=>r||caches.match('./'))));
});
// 서버에서 보내는 알림 (푸시 서버를 붙이면 앱이 닫혀 있어도 이 부분이 알림을 띄워요)
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title||'먼저봄 부원장 보고서',{body:d.body||'오늘 보고서가 도착했어요',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'cs-vice',data:{url:d.url||'./?go=vice'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||'./';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.navigate(url);return c.focus()}}return self.clients.openWindow(url)}))});
