const root=self.registration.scope, base='jeanne-jeu-'+root
const cacheName=base+'-235daf4e6e74ee23',files=["secteur-a4d44303fe52de.bin", "secteur-1c00c5030481aa.bin", "secteur-0eb1206d6beb74.bin", "secteur-cdcf81515f1706.bin", "secteur-98e1ef207f332a.bin", "secteur-786126e3d1a70a.bin", "secteur-f72203e6b56a8a.bin", "secteur-b31c18d331e03f.bin", "secteur-1bbe6ac29e57dd.bin", "secteur-4fb886069fac87.bin", "secteur-a8d2cfeaa4d6a9.bin", "troupe-a307918f8408fb.bin", "jeanne-372909f89f8962.bin", "rebond-1107b1949dcf4f.webp", "atelier-b20105ed07e541.webp", "up-470c2430b6df4f.webp", "sky-fe8589b7df2553.webp", "soleil-dc6de4cef0a140.webp", "paint-a78956c6602e5e.webp", "light-231db99af3c2ee.webp"].map(path=>new URL(path,root).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(cacheName)
 const page=await fetch(root,{cache:'no-store'})
 if(!page.ok||page.redirected||!(await page.clone().text()).includes('235daf4e6e74ee23'))throw Error('Mise à jour incomplète')
 await store.addAll(files.map(url=>new Request(url,{cache:'force-cache'})))
 await store.put(root,page)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 for(const k of await caches.keys())if(k===base||k.startsWith(base+'-')&&k!==cacheName)await caches.delete(k)
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET')return
 if(files.includes(req.url)){
  event.respondWith(caches.open(cacheName).then(async c=>await c.match(req.url)||fetch(req)))
 }else if(req.mode==='navigate'&&[root,root+'index.html'].includes(u.origin+u.pathname)){
  event.respondWith((async()=>{
   try{
    const page=await fetch(req,{cache:'no-cache'})
    if(page.ok&&!page.redirected)return page
   }catch{}
   return await (await caches.open(cacheName)).match(root)||Response.error()
  })())
 }
})
