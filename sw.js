'use strict';
const PREFIX='spiral-brain-shell:'+self.registration.scope+':';const CACHE=PREFIX+'0.4.2';
const ASSETS=['./index.html','./app.js?v=0.4.1','./app.css?v=0.4.1','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
const urls=ASSETS.map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith(PREFIX)&&n!==CACHE)await caches.delete(n);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin)return;const start=new URL('./',self.registration.scope).href;if(req.mode==='navigate'&&(u.pathname===new URL(start).pathname||u.pathname===new URL(urls[0]).pathname)){event.respondWith(fetch(req,{cache:'no-cache'}).then(r=>r.ok?r:Promise.reject(Error('offline'))).catch(()=>caches.open(CACHE).then(c=>c.match(urls[0]))));return}if(urls.includes(u.href)){event.respondWith(caches.open(CACHE).then(c=>c.match(req)).then(v=>v||fetch(req)))}});
