/* Dexi Service Worker: speichert die App für die Offline-Nutzung. Bei Änderungen VERSION erhöhen. */
const VERSION='dexi-v4';
const FILES=['./','./index.html','./app.css','./app.js','./tasks.js','./manifest.webmanifest','assets/logo-mark.webp','assets/logo-word.webp','assets/inter-latin-wght-normal.woff2','assets/icon-192.png','assets/icon-512.png','assets/favicon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).pathname.includes('/api/'))return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(VERSION).then(c=>c.put(e.request,cp)).catch(()=>{});return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))))});
