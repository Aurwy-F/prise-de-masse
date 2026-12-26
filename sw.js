// Réseau d'abord (pour recevoir les mises à jour), copie locale si la salle n'a pas de réseau.
const CACHE='pdm-v7',FICHIERS=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png','img/presse-1.webp','img/presse-2.webp','img/pecs-1.webp','img/pecs-2.webp','img/tirage-1.webp','img/tirage-2.webp','img/legcurl-1.webp','img/legcurl-2.webp','img/extension-1.webp','img/extension-2.webp','img/epaules-1.webp','img/epaules-2.webp','img/rowing-1.webp','img/rowing-2.webp','img/curl-1.webp','img/curl-2.webp','img/triceps-1.webp','img/triceps-2.webp','img/gainage-1.webp','img/adducteurs-1.webp','img/adducteurs-2.webp','img/mollets-1.webp','img/mollets-2.webp','img/marteau-1.webp','img/marteau-2.webp','img/poignets-1.webp','img/poignets-2.webp','img/poignetsinv-1.webp','img/poignetsinv-2.webp','img/crunchm-1.webp','img/crunchm-2.webp','img/crunch-1.webp','img/crunch-2.webp','img/releve-1.webp','img/releve-2.webp','img/deadbug-1.webp','img/deadbug-2.webp','img/squat-1.webp','img/squat-2.webp','img/pompes-1.webp','img/pompes-2.webp','img/pont-1.webp','img/pont-2.webp','img/birddog-1.webp','img/birddog-2.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const reseau=fetch(e.request).then(r=>{if(r.ok){const copie=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copie))}return r});
  const delai=new Promise((_,non)=>setTimeout(non,3000));
  e.respondWith(Promise.race([reseau,delai]).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||reseau)));
});
