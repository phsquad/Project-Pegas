const RELEASE="7b15465ac745", FILES={"index.html": "72bde19436410277ad593ee59a78b7c7643c8c900568c0cb035b443fb796e8a4", "manifest.webmanifest": "9b0644bdd22b71afa79a70f055c2a94eeccd36099f140de67f6096f22732c087", "icon.svg": "1208faeae6250326f4a5f5a2659b26bee658a96d0332ffe121a6dc11ad95a0b5", "assets/app-updates.js": "45132d7b90152f7214f9ce9e197058b29b31b8787186a10cf0df59607c144e98", "assets/auto-square.js": "60b0b98adb1a47ac182400a78a0df344ab05234dc11fdd50d9caaf31d4f9ecab", "assets/catalog-alphabet.js": "9353c1dec162dfc16d6c15245d681607b8c123430e7f656cabc7aa8cfe18e943", "assets/catalog-expanded.js": "95b85939e6b557a4fb024d49a6c7896fecca783ee8027ae709535dcf9cd8a9e9", "assets/catalog.js": "bc1da6fcbaf464301f30927bdc80567612b28cc5c8de1eb5e57897413f2e1c31", "assets/code-studio.js": "bc49fa028815f9e980a30810b64bb0ac3837937c2fc7e4b2af3a5fa899f6fcdb", "assets/evidence.css": "b31600c4a217e936a8cc4cdbd38af23bae4d9c15b73488ec8ac4b74cea8233b3", "assets/evidence.js": "3f635e39796c3df603709383308582196f37a34270b1c05c19993d9831a09739", "assets/generators.js": "0aa939d015241cbbd982852318d6e0c4a81f0dc5fd2463cc62b8b9b42326819e", "assets/help.js": "7a6aa6ce651b020690f056b10290134cb69d7a3ab5ee356d61b6ca9d8d94c2c8", "assets/interface.js": "13c27128fe6cd95dff5793175ff1c2942c1770b08250a75dfe5f5ad293579bc7", "assets/lab-worker.js": "84fe19fd03e711f4f2220d800dd281d7879e47c5d6ba7f33804dfba0657ae6c4", "assets/lab.js": "2291d6f5bedfdc637d4148d8717f4e4772a6bc2e45a5e7c87724190ae3243307", "assets/layout-settings.js": "79e7146774ae9f7a5fde27fc1b55c517afa1ce4bcc69359478bd101e7ab5964b", "assets/personalization.js": "99af24f5eb83c9c87d75512a45940f20555e95002f4dcfcdd1c1b58e275b78e6", "assets/reference-screen.js": "788f4365983f1a1d5dcdffc9dce3fd9e7634e1140cceae20b574d9cdf0263999", "assets/state.js": "ef695cfe2d825130d160c8b1c1e4cd7d31c6efaa157d8ec13a063feec2cefa18", "assets/style.css": "ac59d42b989ea6f36148a8fcc8d153166d94e510260aa62ad934086e504f75ec", "assets/ticket-search.js": "7d00b0d7f6a25eb4762251f63196f8c622643024338392d3a8f2e22b302c05a1", "assets/ultimate.js": "ca17e330662561775b3f7c2bb21c949b49ea6162c81dff1f5f0fa669823ec8ea", "assets/universal.css": "dc1f4ff245bc18dab1bda77cfbde802cbb2736cd949cdb639b032effbcc14066", "assets/wizard.css": "c33f80a6bde8fbe956543f64f0344e4878065948f01a08ee588d56ffa81cc60e", "assets/wizard.js": "0bf346557b21f2756af3fae1cf1bac41987d6653a3ade9a2797b75a310827c13", "assets/workspace-next.js": "8142fa8b6fe42e20e602359798dd554493c077e7452fd787cae452294642a6de", "reference/lessons.js": "24476651793626a031de2fa5b06c79a082b8401dba00f1818b4cc3bf2cdb2d05", "reference/python-practice.html": "bb7109eddc6868a39d85f2eedad9248cf5f6d0e64ed224b4fbfdd7c0665a5874", "reference/workflows.js": "07fdccbd33b8fa4cad3d0af2b0d7b5cfbf01ce06718b65de5a6992a018395a22", "vendor/LICENSE": "60a3f6e4d7b29b4321359e683b36cf198d24f58e24582070f56e6fa89d5ee2be", "vendor/sql-wasm.js": "694ca5b36aa3e6e71f417819d7df390b65343665fcfa5c69015ca33d93d291b3", "vendor/sql-wasm.wasm": "0734155c83e493983d1f2ff5b09a4fab6e35a32e9449c7e4e545756439f62d73"};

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
