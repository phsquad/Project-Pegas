const RELEASE="e6c8430c0bc5", FILES={"index.html": "abce3737de463f62eaff9eab918f9fc5cdb8e936ff1e71af3b49a4cae8195390", "manifest.webmanifest": "07e7ab8d759d6be9f19f33a3c868a904b89c835dba77bf8e3cd4fc8fa53ab253", "icon.svg": "2c7fca75ff3ca8799bcd577e9733e65bed08791f72221c8c845192090ba9dbe8", "assets/app-extras-ui.js": "c0df67873c80062eae9e279b91c1a82c224239a8ebaa06a4350491364081b566", "assets/app-extras.css": "888a6a907031a992571c9043801c55a975a6e020a74addd723448907345b3971", "assets/app-extras.js": "f6db1535ffc0b9bfcf1c9677ce1dae9b6d7cea394dccfdbb10e35b84a0acc172", "assets/app-updates.js": "45132d7b90152f7214f9ce9e197058b29b31b8787186a10cf0df59607c144e98", "assets/auto-square.js": "60b0b98adb1a47ac182400a78a0df344ab05234dc11fdd50d9caaf31d4f9ecab", "assets/catalog-alphabet.js": "9353c1dec162dfc16d6c15245d681607b8c123430e7f656cabc7aa8cfe18e943", "assets/catalog-expanded.js": "95b85939e6b557a4fb024d49a6c7896fecca783ee8027ae709535dcf9cd8a9e9", "assets/catalog.js": "bc1da6fcbaf464301f30927bdc80567612b28cc5c8de1eb5e57897413f2e1c31", "assets/code-studio.js": "cc9966ac30419c153d8927901eb8174ce195f1523102027fdc58fc7a2364bbc2", "assets/evidence.css": "b31600c4a217e936a8cc4cdbd38af23bae4d9c15b73488ec8ac4b74cea8233b3", "assets/evidence.js": "24cff704ad133e318e6942ec860086d33b0912814f258b074989fe06daa519d4", "assets/generators.js": "0aa939d015241cbbd982852318d6e0c4a81f0dc5fd2463cc62b8b9b42326819e", "assets/help.js": "7a6aa6ce651b020690f056b10290134cb69d7a3ab5ee356d61b6ca9d8d94c2c8", "assets/interface.js": "13c27128fe6cd95dff5793175ff1c2942c1770b08250a75dfe5f5ad293579bc7", "assets/lab-worker.js": "84fe19fd03e711f4f2220d800dd281d7879e47c5d6ba7f33804dfba0657ae6c4", "assets/lab.js": "2291d6f5bedfdc637d4148d8717f4e4772a6bc2e45a5e7c87724190ae3243307", "assets/layout-settings.js": "5d774f9ebf4f791f2cd39bed014a7bdc686bff7de8ab22e2781b6cdd885536e2", "assets/pegas-guide.js": "832dbb27098e56a6e5dc85308e3adce1f2c81f78cc0a4b1080f2039daebb8f32", "assets/pegas-theme.css": "c658c59aa09b9f93b6fad5e1323a67ab47613bb43ad971d562a3b04a1509c6b8", "assets/pegas-theme.js": "6c20b6eb33ea61b7aa80bde1df0c6da9f7939d403acf6e7e676de0905693e701", "assets/personalization.js": "99af24f5eb83c9c87d75512a45940f20555e95002f4dcfcdd1c1b58e275b78e6", "assets/reference-screen.js": "f7b706c391c8e6d69e7d178d9ac7a7cac392f38752e8287a3af4d3bbd8333c68", "assets/state.js": "160d62748e280b88c6253008b3677c974ac7bce635cce19a0b541f262ec559ae", "assets/style.css": "ac59d42b989ea6f36148a8fcc8d153166d94e510260aa62ad934086e504f75ec", "assets/ticket-search.js": "7d00b0d7f6a25eb4762251f63196f8c622643024338392d3a8f2e22b302c05a1", "assets/ultimate.js": "af3ba97e1f7262270345494abde8a13c82db461c5d3045e33dcd41912f8f46bb", "assets/universal.css": "dc1f4ff245bc18dab1bda77cfbde802cbb2736cd949cdb639b032effbcc14066", "assets/wizard.css": "c33f80a6bde8fbe956543f64f0344e4878065948f01a08ee588d56ffa81cc60e", "assets/wizard.js": "43391698fd1c8279139c9d516f27f92f0bc911cba9d4777c56bff4f1b50d5eda", "assets/workspace-next.js": "8142fa8b6fe42e20e602359798dd554493c077e7452fd787cae452294642a6de", "reference/lessons.js": "24476651793626a031de2fa5b06c79a082b8401dba00f1818b4cc3bf2cdb2d05", "reference/python-practice.html": "bb7109eddc6868a39d85f2eedad9248cf5f6d0e64ed224b4fbfdd7c0665a5874", "reference/workflows.js": "07fdccbd33b8fa4cad3d0af2b0d7b5cfbf01ce06718b65de5a6992a018395a22", "vendor/LICENSE": "60a3f6e4d7b29b4321359e683b36cf198d24f58e24582070f56e6fa89d5ee2be", "vendor/sql-wasm.js": "694ca5b36aa3e6e71f417819d7df390b65343665fcfa5c69015ca33d93d291b3", "vendor/sql-wasm.wasm": "0734155c83e493983d1f2ff5b09a4fab6e35a32e9449c7e4e545756439f62d73"};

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
