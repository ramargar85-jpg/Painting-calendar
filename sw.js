var CACHE='paintcal-v10';
var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-512-maskable.png'];
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}));
  self.skipWaiting();
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(k){
    return Promise.all(k.filter(function(n){return n!==CACHE;}).map(function(n){return caches.delete(n);}));
  }));
  self.clients.claim();
});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(
    fetch(e.request,{cache:'no-cache'}).then(function(r){
      var copy=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy);});
      return r;
    }).catch(function(){return caches.match(e.request).then(function(m){return m||caches.match('./');});})
  );
});
