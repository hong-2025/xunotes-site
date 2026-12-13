// 仅管理熊野攻略目录。每次更改核心文件时更新版本号。
// 安装失败时保持原版本可用。等用户确认后再接管已打开的页面。
const PREFIX = 'xu-kumano-' + new URL(self.registration.scope).pathname + '-';
const VERSION = '2026.12.13-2';
const NAME = PREFIX + VERSION;
const FILES = [
  'index.html','styles.css','plan.js','data.js','app.js','icons.js','offline.js',
  'manifest.webmanifest','favicon.svg','kumano.webp','icon-180.png','icon-192.png','icon-512.png'
].map(file => new URL(file,self.registration.scope).href);

async function populate(){
  const cache=await caches.open(NAME);
  await cache.addAll(FILES.map(url=>new Request(url,{cache:'reload',credentials:'same-origin'})));
}
async function inspect(){
  const cache=await caches.open(NAME);
  const stored=await cache.keys();
  const urls=new Set(stored.map(r=>r.url));
  return {version:VERSION,total:FILES.length,stored:FILES.filter(url=>urls.has(url)).length};
}
self.addEventListener('install',e=>e.waitUntil(populate()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==NAME)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message',e=>{
  if(e.data==='activate'){e.waitUntil(self.skipWaiting());return}
  if(!e.ports[0])return;
  e.waitUntil((async()=>{
    try{
      if(e.data==='repair')await populate();
      e.ports[0].postMessage(await inspect());
    }catch{e.ports[0].postMessage({failed:true})}
  })());
});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
  u.search='';u.hash='';
  const file=u.href===self.registration.scope?FILES[0]:u.href;
  if(!FILES.includes(file))return;
  e.respondWith((async()=>{
    const cache=await caches.open(NAME);
    const hit=await cache.match(file);
    if(hit)return hit;
    const response=await fetch(file,{cache:'reload'});
    if(response.ok)await cache.put(file,response.clone()).catch(()=>{});
    return response;
  })());
});
