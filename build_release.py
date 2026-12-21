#!/usr/bin/env python3
"""Regenerate release metadata and the integrity-verified offline cache manifest."""
from pathlib import Path
import hashlib, json, re
ROOT=Path(__file__).resolve().parent
def digest(b): return hashlib.sha256(b).hexdigest()
html=ROOT/'index.html'
base=re.sub(r' data-release="[^"]*"', '', html.read_text(encoding='utf-8'),count=1)
paths=['manifest.webmanifest','icon.svg']+[str(p.relative_to(ROOT)).replace('\\','/') for folder in ('assets','reference','vendor') for p in sorted((ROOT/folder).rglob('*')) if p.is_file()]
# Git/Windows upload tools can change line endings. Publish canonical LF for text only.
TEXT_EXTENSIONS={'.html','.js','.css','.svg','.webmanifest','.json','.md','.txt'}
def canonical(p):
    data=p.read_bytes()
    if p.suffix.lower() in TEXT_EXTENSIONS or p.name=='LICENSE':
        data=data.replace(b'\r\n',b'\n')
    return data
for name in paths:
    p=ROOT/name
    data=canonical(p)
    if data!=p.read_bytes(): p.write_bytes(data)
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
const textFile=path=>/\.(html|js|css|svg|webmanifest|json|md|txt)$/i.test(path)||path.endsWith('/LICENSE');
async function validChecksum(path,buffer,expected){
 if(await checksum(buffer)===expected)return true;
 if(!textFile(path))return false;
 // Accept only CRLF/LF differences. Never relax verification for binary/WASM or altered content.
 const bytes=new Uint8Array(buffer),out=new Uint8Array(bytes.length);let n=0;
 for(let i=0;i<bytes.length;i++){if(bytes[i]===13&&bytes[i+1]===10)continue;out[n++]=bytes[i]}
 return n!==bytes.length&&await checksum(out.subarray(0,n))===expected;
}
async function notifyCache(data){
 try{for(const client of await self.clients.matchAll({type:'window',includeUncontrolled:true})){
  if(client.url.startsWith(self.registration.scope))client.postMessage({type:'PM11_CACHE_STATUS',release:RELEASE,...data});
 }}catch{}
}
async function downloadVerifiedFiles(c,phase='install'){
 const files=Object.entries(FILES);let next=0,done=0,failed=null;
 await notifyCache({phase,done,total:files.length});
 async function job(){
  while(!failed&&next<files.length){
   const [path,expected]=files[next++];let response,reason='';
   for(let attempt=0;attempt<2;attempt++){
    try{
     const url=new URL(absolute(path));url.searchParams.set('pm11_release',RELEASE);
     if(attempt)url.searchParams.set('pm11_retry',String(Date.now()));
     const abort=new AbortController(),timer=setTimeout(()=>abort.abort(),18000);
     try{
      response=await fetch(url.href,{cache:'reload',signal:abort.signal});
      if(!response.ok)throw Error('HTTP '+response.status);
      if(!await validChecksum(path,await response.clone().arrayBuffer(),expected))throw Error('контрольная сумма не совпадает');
      await c.put(absolute(path),response);reason='';break;
     }finally{clearTimeout(timer)}
    }catch(err){reason=err?.name==='AbortError'?'превышено время ожидания':String(err?.message||err)}
   }
   if(reason){failed=failed||path+' — '+reason;return}
   done++;await notifyCache({phase,done,total:files.length});
  }
 }
 await Promise.all(Array.from({length:Math.min(6,files.length)},job));
 if(failed){await notifyCache({phase:'error',reason:failed,done,total:files.length});throw Error(failed)}
 await notifyCache({phase:'verified',done,total:files.length});
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 try{await downloadVerifiedFiles(c)}catch(err){await caches.delete(CACHE);throw err}
 // Deliberately do not activate over a running old session.
})()));
let refreshRunning=false;
self.addEventListener('message',e=>{
 if(e.data?.type!=='PM11_REFRESH_CACHE')return;
 const port=e.ports[0];if(!port)return;
 if(refreshRunning){port.postMessage({ok:false,reason:'busy'});return}
 refreshRunning=true;
 e.waitUntil((async()=>{
  const stage=CACHE+'-refresh-'+Date.now();
  try{
   // Do not touch the live cache until every file is fetched and verified.
   const staged=await caches.open(stage);await downloadVerifiedFiles(staged,'refresh');
   const active=await caches.open(CACHE);
   for(const path of Object.keys(FILES)){
    const r=await staged.match(absolute(path));if(!r)throw Error('Missing staged file');
    await active.put(absolute(path),r);
   }
   const expected=new Set(Object.keys(FILES).map(absolute));
   for(const request of await active.keys())if(!expected.has(request.url))await active.delete(request);
   port.postMessage({ok:true});
  }catch(err){port.postMessage({ok:false,reason:String(err?.message||err)})}
  finally{await caches.delete(stage);refreshRunning=false}
 })());
});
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
