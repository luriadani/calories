// Keeps the app's files on the phone so it opens without internet. Entries are not kept here but in localStorage.
const C='kcal-files-3',F=["./", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "hebrew-400.woff2", "latin-400.woff2", "hebrew-500.woff2", "latin-500.woff2", "hebrew-600.woff2", "latin-600.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kcal-files-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Open from the phone at once, and fetch a newer copy in the background for next time.
addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
 const key=e.request.mode==='navigate'?'./':e.request;
 e.respondWith(caches.open(C).then(async c=>{
  const hit=await c.match(key),net=fetch(e.request).then(r=>{if(r.ok)return c.put(key,r.clone()).then(()=>r);return r});
  if(hit){e.waitUntil(net.catch(()=>{}));return hit}
  return net}));
});
