// ESF Horas · abre a app mesmo sem internet. Com internet usa sempre a versão mais recente; se a rede falhar ou demorar, abre a última que ficou no telemóvel.
// Só trata da página desta app. Não vê, não guarda e não envia horas.
const C='esf-horas-1',MS=2500;
const key=()=>self.registration.scope,mine=u=>{u=new URL(u);return u.origin+u.pathname===key()};
async function box(){try{const c=await caches.open(C);return[c,await c.match(key())]}catch(x){return[null,null]}}
async function get(c){const r=await fetch(key(),{cache:'no-cache',credentials:'same-origin'});if(c&&r.ok&&r.type==='basic'&&!r.redirected)try{await c.put(key(),r.clone())}catch(x){}return r}
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{try{for(const k of await caches.keys())if(k!==C&&k.startsWith('esf-horas-'))await caches.delete(k);await self.clients.claim();const b=await box();if(!b[1])await get(b[0])}catch(x){}})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.mode!=='navigate'||!mine(e.request.url))return;
 e.respondWith((async()=>{const[c,old]=await box(),net=get(c);if(!old)return net;
  const r=await Promise.race([net.catch(()=>null),new Promise(z=>setTimeout(()=>z(null),MS))]);if(r&&r.status<400)return r;e.waitUntil(net.catch(()=>{}));return old})().catch(()=>fetch(e.request)))});
