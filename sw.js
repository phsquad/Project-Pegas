const RELEASE="c4a5a0786fb6", FILES={"index.html": "974fe4edca4c78ffa427f4b8e8077d1077b4c72977ac46ba32d039a6226e375d", "manifest.webmanifest": "d8cda2dad0c9446e0d2630da232c4d7940f7959568a88e02c5b9b241ce431a0a", "icon.svg": "1208faeae6250326f4a5f5a2659b26bee658a96d0332ffe121a6dc11ad95a0b5", "assets/app-updates.js": "95d91972fedf7603fcd91073febcf1e7d1f1f69de772b8ccf1b520d584c20a6c", "assets/auto-square.js": "0e0a99578355eb0f2750f1b71704d0d7e87acd1750046dd556981f3ad8e79fd7", "assets/catalog.js": "bc1da6fcbaf464301f30927bdc80567612b28cc5c8de1eb5e57897413f2e1c31", "assets/code-studio.js": "bd2d2cbddf507a27c06a580579f84f6d70ce772cc689096a428c6e0fb504ae1a", "assets/generators.js": "3bb14d8f3a832d800efb1c2340ef5615e18b7d05c1c987b139d636fca024ceb7", "assets/help.js": "96eaaf8fb1acca64d444b06aaa7390d6c3ee6c62243f497eb311f67b69468837", "assets/interface.js": "6ac2ab3f43d031f0540640f2347896c4431434986f53579480be1d7bf98b5793", "assets/lab-worker.js": "84fe19fd03e711f4f2220d800dd281d7879e47c5d6ba7f33804dfba0657ae6c4", "assets/lab.js": "2291d6f5bedfdc637d4148d8717f4e4772a6bc2e45a5e7c87724190ae3243307", "assets/layout-settings.js": "79e7146774ae9f7a5fde27fc1b55c517afa1ce4bcc69359478bd101e7ab5964b", "assets/reference-screen.js": "6c8915c0cc4ca46c2216e315dd2e4d3061db150023132ef10c07b2a3f41cf6b4", "assets/state.js": "61461bc2d5dcf7b2352eb64e144f2114b8eddf086aad45a91aad5b6ac6b29907", "assets/style.css": "ac59d42b989ea6f36148a8fcc8d153166d94e510260aa62ad934086e504f75ec", "assets/ultimate.js": "440b16a77ebb6fa8fc73d1ef83d6e082a7257a4b6fbd68d5b4a13ff457ba4bc4", "reference/lessons.js": "a20594231c47224d37dad69c865cb0e3216e26470cc4cbf9446cd34d1cac5437", "reference/workflows.js": "07fdccbd33b8fa4cad3d0af2b0d7b5cfbf01ce06718b65de5a6992a018395a22", "vendor/LICENSE": "60a3f6e4d7b29b4321359e683b36cf198d24f58e24582070f56e6fa89d5ee2be", "vendor/sql-wasm.js": "694ca5b36aa3e6e71f417819d7df390b65343665fcfa5c69015ca33d93d291b3", "vendor/sql-wasm.wasm": "0734155c83e493983d1f2ff5b09a4fab6e35a32e9449c7e4e545756439f62d73"};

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
