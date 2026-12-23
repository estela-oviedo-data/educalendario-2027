/* Permite usar la aplicación sin internet. Si cambiás archivos de lib o iconos, subí el número de versión. */
const V='edu27-v1',F=['./','manifest.webmanifest','biblioteca.json','lib/lexend.woff2','lib/jspdf.umd.min.js','lib/docx.umd.js','lib/exceljs.min.js','iconos/icono-192.png','iconos/icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('edu27-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put('./',y)))}return x}).catch(()=>caches.open(V).then(c=>c.match('./'))));
  else if(r.url.endsWith('/biblioteca.json'))e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(V).then(c=>c.put('biblioteca.json',y)))}return x}).catch(()=>caches.open(V).then(c=>c.match('biblioteca.json')).then(x=>x||Response.error())));
  else e.respondWith(caches.open(V).then(c=>c.match(r)).then(x=>x||fetch(r)))});
