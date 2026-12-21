const RELEASE="1d8845282940", FILES={"index.html": "9286d32c029f8230a0799ec99ea2c8dcdf35db5ff0d8eac91ae8408aa2feb771", "manifest.webmanifest": "d8cda2dad0c9446e0d2630da232c4d7940f7959568a88e02c5b9b241ce431a0a", "icon.svg": "1208faeae6250326f4a5f5a2659b26bee658a96d0332ffe121a6dc11ad95a0b5", "assets/app-updates.js": "a0a1cdcf1d30683e905a20e4b34070ada43f376156620688937eb930f745a9cc", "assets/auto-square.js": "c8664080431a1f0b07af82627b488e149ff72adebecf49bfb6f213fb606d5082", "assets/catalog-alphabet.js": "9353c1dec162dfc16d6c15245d681607b8c123430e7f656cabc7aa8cfe18e943", "assets/catalog.js": "bc1da6fcbaf464301f30927bdc80567612b28cc5c8de1eb5e57897413f2e1c31", "assets/code-studio.js": "8f2797fe3482260ff9819873922358c36624772e0a4d2ef515ad0b8a8a2fa7e1", "assets/generators.js": "677d2bb790dba52312fe9e951c6833c47fc31a12bad2ddd32678fd67dfb9a3b2", "assets/help.js": "7a6aa6ce651b020690f056b10290134cb69d7a3ab5ee356d61b6ca9d8d94c2c8", "assets/interface.js": "0db55d1051bc5a006dd5d4b46a203421c1112d53ce2026ad2b4490c19c7d00d5", "assets/lab-worker.js": "84fe19fd03e711f4f2220d800dd281d7879e47c5d6ba7f33804dfba0657ae6c4", "assets/lab.js": "2291d6f5bedfdc637d4148d8717f4e4772a6bc2e45a5e7c87724190ae3243307", "assets/layout-settings.js": "79e7146774ae9f7a5fde27fc1b55c517afa1ce4bcc69359478bd101e7ab5964b", "assets/personalization.js": "99af24f5eb83c9c87d75512a45940f20555e95002f4dcfcdd1c1b58e275b78e6", "assets/reference-screen.js": "788f4365983f1a1d5dcdffc9dce3fd9e7634e1140cceae20b574d9cdf0263999", "assets/state.js": "ef695cfe2d825130d160c8b1c1e4cd7d31c6efaa157d8ec13a063feec2cefa18", "assets/style.css": "ac59d42b989ea6f36148a8fcc8d153166d94e510260aa62ad934086e504f75ec", "assets/ticket-search.js": "ab613ac2108e0a4e9f31333a7e4533ad2ee80adc0d9a507ceda42783f57c12c0", "assets/ultimate.js": "7be005a47cd5d90f2e7baa459d0cba580bbf466a713a00583438baffb656e0ac", "assets/universal.css": "dc1f4ff245bc18dab1bda77cfbde802cbb2736cd949cdb639b032effbcc14066", "assets/wizard.css": "c33f80a6bde8fbe956543f64f0344e4878065948f01a08ee588d56ffa81cc60e", "assets/wizard.js": "ca8251359bf56f2475b7db5672684bfd852fe370dd6c77e69f0c34361c8ffec5", "assets/workspace-next.js": "8142fa8b6fe42e20e602359798dd554493c077e7452fd787cae452294642a6de", "reference/lessons.js": "24476651793626a031de2fa5b06c79a082b8401dba00f1818b4cc3bf2cdb2d05", "reference/workflows.js": "07fdccbd33b8fa4cad3d0af2b0d7b5cfbf01ce06718b65de5a6992a018395a22", "vendor/LICENSE": "60a3f6e4d7b29b4321359e683b36cf198d24f58e24582070f56e6fa89d5ee2be", "vendor/sql-wasm.js": "694ca5b36aa3e6e71f417819d7df390b65343665fcfa5c69015ca33d93d291b3", "vendor/sql-wasm.wasm": "0734155c83e493983d1f2ff5b09a4fab6e35a32e9449c7e4e545756439f62d73"};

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
