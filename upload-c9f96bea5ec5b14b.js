// Menyimpan halaman supaya tetap terbuka tanpa internet setelah kunjungan pertama.
const NAME='stempel-ktp-v2',PAGE='./index.html';
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.add(new Request(PAGE,{cache:'reload'}))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('stempel-ktp-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match(PAGE)));
});
