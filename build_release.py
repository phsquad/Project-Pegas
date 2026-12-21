#!/usr/bin/env python3
"""Regenerate release metadata and the integrity-verified offline cache manifest."""
from pathlib import Path
import hashlib, json, re
ROOT=Path(__file__).resolve().parent
def digest(b): return hashlib.sha256(b).hexdigest()
html=ROOT/'index.html'
base=re.sub(r' data-release="[^"]*"', '', html.read_text(encoding='utf-8'),count=1)
paths=['manifest.webmanifest','icon.svg']+[str(p.relative_to(ROOT)).replace('\\','/') for folder in ('assets','reference','vendor') for p in sorted((ROOT/folder).rglob('*')) if p.is_file()]
# Hash stable source inputs, independent of the previous release.
# Include the generator itself to version cache-strategy changes.
release=digest(base.encode()+''.join(digest((ROOT/p).read_bytes()) for p in paths).encode()+Path(__file__).read_bytes())[:12]
html.write_text(base.replace('<html lang="ru">',f'<html lang="ru" data-release="{release}">',1),encoding='utf-8')
paths.insert(0,'index.html')
manifest={p:digest((ROOT/p).read_bytes()) for p in paths}
prefix=f'const RELEASE={json.dumps(release)}, FILES={json.dumps(manifest,ensure_ascii=False)};\n'
body=r'''
const PREFIX='pm11-v2-'+encodeURIComponent(self.registration.scope)+'-';
const CACHE=PREFIX+RELEASE;
const absolute=p=>new URL(p,self.registration.scope).href;
async function checksum(buffer){
 const hash=await crypto.subtle.digest('SHA-256',buffer);
 return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 try{
  await Promise.all(Object.entries(FILES).map(async([path,expected])=>{
   const url=new URL(absolute(path));url.searchParams.set('pm11_release',RELEASE);
   const response=await fetch(url.href,{cache:'reload'});
   if(!response.ok||await checksum(await response.clone().arrayBuffer())!==expected)throw Error('Release incomplete: '+path);
   await c.put(absolute(path),response);
  }));
 }catch(err){await caches.delete(CACHE);throw err}
 // Deliberately do not activate over a running old session.
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('message',e=>{
 if(e.data?.type!=='PM11_ACTIVATE')return;
 e.waitUntil((async()=>{
  const clients=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).filter(c=>c.url.startsWith(self.registration.scope));
  if(clients.some(c=>c.id!==e.source?.id)){e.source?.postMessage({type:'PM11_UPDATE_DEFERRED'});return}
  await self.skipWaiting();
 })());
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const url=new URL(e.request.url),relative=url.pathname.slice(new URL(self.registration.scope).pathname.length);
 const path=relative===''?'index.html':relative;
 if(Object.prototype.hasOwnProperty.call(FILES,path)){
  e.respondWith(caches.open(CACHE).then(async c=>(await c.match(absolute(path)))||fetch(e.request)));
 }else if(e.request.mode==='navigate'){
  e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match(absolute('index.html')))));
 }
});
'''
(ROOT/'sw.js').write_text(prefix+body,encoding='utf-8')
print('PM11 release',release,'with',len(paths),'files')
