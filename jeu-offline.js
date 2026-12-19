const root=self.registration.scope, base='jeanne-jeu-'+root
const cacheName=base+'-ce5239818a4b61d2',files=["zone00-c2370c5af58250.bin", "troupe-3a0b998759fda1.bin", "jeanne-372909f89f8962.bin", "rebond-1107b1949dcf4f.webp", "atelier-b20105ed07e541.webp", "up-470c2430b6df4f.webp", "sky-fe8589b7df2553.webp", "soleil-dc6de4cef0a140.webp", "paint-a78956c6602e5e.webp", "light-231db99af3c2ee.webp", "zone01-c81fc63c3bfb8e.bin", "zone02-2b56fb9f98ea8f.bin", "zone03-eebb57c01fd40a.bin", "zone04-d9b5600d906241.bin", "zone05-387f83a6fb4b0a.bin", "zone06-434324f5b06694.bin", "zone07-a38a96d6c1c534.bin", "zone08-8d35d9c6a03037.bin", "zone09-130900dc664dde.bin", "zone10-4456a6f619d21f.bin", "zone11-6e063903f191b2.bin", "zone12-3655e650508c99.bin", "zone13-601be6e2ae18c9.bin", "zone14-8a4d33c1afcada.bin", "zone15-22080029285811.bin", "zone16-9f2c026615a56a.bin", "zone17-676ccfec4c7b0d.bin", "zone18-84560edc4e53c3.bin", "zone19-47c49c381e8c53.bin", "zone20-e2041b5e72918b.bin", "zone21-df5f847b49c79b.bin", "zone22-be1ae25d75c2eb.bin", "zone23-526f809741d6f8.bin", "zone24-87d40f0f50ae88.bin", "zone25-148a595acbc82d.bin", "zone26-ff6ee80d375548.bin", "zone27-22f749a9dbd873.bin", "zone28-ef170706a8f590.bin", "zone29-56530c1888db97.bin", "zone30-7d5f6bf7a3cb06.bin", "zone31-a886820052d9ee.bin", "zone32-0c100e0caf5ac4.bin", "zone33-c0f3c7d6a2342a.bin", "zone34-052f3cfa6559e5.bin", "zone35-d9814262cbef60.bin", "zone36-275dbafc698347.bin", "zone37-bbc523c870886d.bin", "zone38-e7eb6173f66fad.bin", "zone39-8cfb8f3945edc4.bin", "zone40-3bdaed67a6f52e.bin", "zone41-ff37efa882ce65.bin", "zone42-36c482b7a25c5b.bin", "zone43-6ee05ba0ac7861.bin", "facesimage-5091d70fe3e62c.webp", "cpeimage-a2cd7258e0d7d8.webp", "adjointimage-4783dcfd5f0173.webp"].map(path=>new URL(path,root).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(cacheName)
 const page=await fetch(root,{cache:'no-store'})
 if(!page.ok||page.redirected||!(await page.clone().text()).includes('ce5239818a4b61d2'))throw Error('Mise à jour incomplète')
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
