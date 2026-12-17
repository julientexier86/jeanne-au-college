const key='jeanne-jeu-'+self.registration.scope,root=self.registration.scope
async function update36(){
 const res=await fetch(root,{cache:'no-store'})
 if(!res.ok||res.redirected||!(await res.clone().text()).includes('id="offline36"'))throw Error('Jeu incomplet')
 await (await caches.open(key)).put(root,res.clone())
 return res
}
self.addEventListener('install',e=>e.waitUntil(update36().then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.mode!=='navigate'||![root,root+'index.html'].includes(u.origin+u.pathname))return
 e.respondWith(update36().catch(async()=>await (await caches.open(key)).match(root)||fetch(e.request)))
})