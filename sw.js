// Network first, so website updates show right away; saved copy used only when offline.
const CACHE='uhoa-v1';
const CORE=["/", "/css/style.css", "/js/main.js", "/logo_nav.png", "/logo_footer.png", "/app/", "/resources/", "/links/", "/winter-warm-up/", "/404.html", "/about.html", "/contact.html", "/donate.html", "/get-help.html", "/housing-project.html", "/impact.html", "/partners.html", "/privacy.html", "/programs.html", "/resources.html", "/shop.html", "/volunteer.html"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range')||u.pathname.startsWith('/assets/'))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(r,copy));}return res;})
 .catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||(r.mode==='navigate'?caches.match('/get-help.html'):Response.error()))));
});
