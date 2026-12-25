const CACHE='hayat-flow-shell-v2';
const FILES=['./','./index.html','./login.html','./signup.html','./dashboard.html','./donors.html','./requests.html','./request-blood.html','./register-donor.html','./locations.html','./notifications.html','./activity.html','./profile.html','./campaign.html','./admin.html','./about.html','./style.css','./app.js','./manifest.json','./logo.png','./app-icon-192.png','./app-icon-512.png','./clinic-hero.png','./video-poster.jpg'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await Promise.all(FILES.map(async f=>{try{await c.add(f)}catch(e){}}));await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('hayat-flow-')&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==self.location.origin)return;
// Let MP4 streaming and Range requests go straight to the browser/network.
if(url.pathname.toLowerCase().endsWith('.mp4')||req.destination==='video'||req.headers.has('range'))return;
event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const res=await fetch(req);if(res.ok&&res.type==='basic')cache.put(req,res.clone());return res}catch(err){const hit=await cache.match(req);if(hit)return hit;if(req.mode==='navigate')return (await cache.match('./login.html'))||Response.error();return Response.error()}})())});
