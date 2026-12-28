// Menyimpan halaman supaya tetap terbuka tanpa internet. Simpanannya diperbarui setiap kali halaman dibuka saat ada internet.
const NAME='stempel-ktp-v3',PAGE='./index.html';
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.add(new Request(PAGE,{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('stempel-ktp-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.mode!=='navigate')return;
  const jawab=fetch(e.request,{cache:'no-cache'});
  e.respondWith(jawab.catch(()=>caches.match(PAGE)));
  if(/\/(index\.html)?$/.test(new URL(e.request.url).pathname))e.waitUntil(jawab.then(r=>{if(r.ok){const s=r.clone();return caches.open(NAME).then(c=>c.put(PAGE,s))}}).catch(()=>{}));
});
