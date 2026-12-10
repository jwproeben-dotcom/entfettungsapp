const CACHE='entfettungsapp-v5-free-input';
const ASSETS=['./','./index.html','./style.css','./app.js','./ingredient-input.js','./icon.svg','./manifest.webmanifest','./streak-bird.webp','./streak-week.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('entfettungsapp-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).catch(async()=>{const cache=await caches.open(CACHE);return await cache.match(e.request)||(e.request.mode==='navigate'?await cache.match('./index.html'):Response.error())||Response.error()}))});
