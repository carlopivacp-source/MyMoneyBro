// MyMoneyBro: funziona anche senza rete e si aggiorna da solo
var VER='20261230163100',PRE='mmb-',CACHE=PRE+VER;
var CORE=['./','index.html','manifest.webmanifest','manifest-tablet.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','jspdf.umd.min.js','jspdf.plugin.autotable.min.js','fb-app.js','fb-auth.js','fb-store.js'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE.map(function(u){return new Request(u,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf(PRE)===0&&k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
  if(PRE==='mmb-'&&u.pathname.indexOf('/beta/')>=0)return; // la versione di prova si gestisce da sola
  // pagina: prima la rete (così prendi subito l'ultima versione), senza rete la copia salvata
  if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-store'}).then(function(res){var cp=res.clone();caches.open(CACHE).then(function(c){c.put('index.html',cp)});return res}).catch(function(){return caches.match('index.html')}));return}
  // font di Google: copia salvata, se no rete
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(res){var cp=res.clone();caches.open(CACHE).then(function(c){c.put(r,cp)});return res})}));return}
  if(u.origin===location.origin){e.respondWith(caches.match(r).then(function(m){return m||fetch(r)}))}});
