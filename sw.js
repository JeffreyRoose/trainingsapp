const VERSIE='4b5c636651',NAAM='komoppa-'+VERSIE;
const BESTANDEN=['./','index.html','stijl.css','trainingen.js','hoe.js','logic.js','motor.js','coach.js','app.js','lilita.woff2','atk400.woff2','atk700.woff2','coach-flex.webp','coach-wijst.webp','coach-duim.webp','coach-klauw.webp','coach-hand.webp','manifest.webmanifest','icoon-192.png','icoon-512.png','icoon-mask.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAAM).then(c=>c.addAll(BESTANDEN.map(b=>new Request(b,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('komoppa-')&&n!==NAAM).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(NAAM).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
