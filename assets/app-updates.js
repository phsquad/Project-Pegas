/* Release checks are automatic; a running session is never silently discarded. */
const appRelease=document.documentElement.dataset.release||'local';
$('uiRelease').textContent=appRelease;
let releaseRegistration=null, pendingRelease=null, updateInProgress=false, lastCheck=0, lastInteraction=Date.now(), deferredUntil=0, activationRequested=false;
const snapshotKey='pm11-update-session-v1';
function updateText(t){$('uiUpdateInfo').textContent='Версия: '+appRelease+' · '+t}
function showUpdate(t){$('updateBar').hidden=false;$('updateMessage').textContent=t}
function editorHasDraft(){const el=$('schemaEditor');return !!el&&el.value!==J(current,null,2)}
function canAutoApply(){return !(typeof evidenceIsOpen==='function'&&evidenceIsOpen())&&!labWorker&&!labBusy&&!editorHasDraft()&&!referenceIsOpen()&&!settingsIsOpen()&&!studioIsOpen()&&!catalogIsOpen()&&!document.hidden&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)&&Date.now()-lastInteraction>15000&&Date.now()>deferredUntil}
function saveUpdateSession(){
 try{localStorage.setItem('basepraktika-v1',J({current,settings:cfg()}))}catch{return false}
 try{sessionStorage.setItem(snapshotKey,J({tab,selectedData,pyTab,labQuery,helpQuery,helpCategory,helpPage,onlyFavorites,search:$('search').value,category:$('category').value,ticketLetter:$('ticketLetter').value,ticketScope:$('ticketScope').value,scroll:window.scrollY,draft:tab==='editor'?$('schemaEditor')?.value:null,referenceQuery,referenceCategory,referencePage,referenceOnlyFavorites}));return true}catch{return false}
}
function restoreUpdateSession(){
 let snap;
 try{snap=JSON.parse(sessionStorage.getItem(snapshotKey)||'null');sessionStorage.removeItem(snapshotKey)}catch{return}
 if(!snap)return;
 try{
  if(tabs.some(t=>t[0]===snap.tab))tab=snap.tab;
  selectedData=Number(snap.selectedData)||0;pyTab=snap.pyTab;labQuery=snap.labQuery||labQuery;
  helpQuery=snap.helpQuery||'';helpCategory=snap.helpCategory||'';helpPage=Number(snap.helpPage)||0;onlyFavorites=!!snap.onlyFavorites;
  referenceQuery=snap.referenceQuery||'';referenceCategory=snap.referenceCategory||'';referencePage=Number(snap.referencePage)||0;referenceOnlyFavorites=!!snap.referenceOnlyFavorites;$('referenceSearch').value=referenceQuery;
  $('search').value=snap.search||'';$('category').value=snap.category||'';$('ticketLetter').value=snap.ticketLetter||'';$('ticketScope').value=snap.ticketScope||'all';list();render();
  if(tab==='editor'&&typeof snap.draft==='string'&&$('schemaEditor')){$('schemaEditor').value=snap.draft;buildEditor()}
  requestAnimationFrame(()=>window.scrollTo({top:Number(snap.scroll)||0,behavior:'instant'}));
 }catch(e){console.warn('Восстановление вида:',e)}
}
restoreUpdateSession();
function discoverWaiting(){const waiting=releaseRegistration?.waiting;if(!waiting||!navigator.serviceWorker.controller)return;pendingRelease=waiting;if(Date.now()>deferredUntil)showUpdate('Новая версия загружена. Обновится автоматически, когда рабочий экран свободен.');updateText('Новая версия готова')}
function applyRelease(manual=false){
 if(!pendingRelease||activationRequested)return;
 if(labBusy){showUpdate('Дождитесь окончания SQL-запроса, затем сохраните базу и обновите.');return}
 if(!manual&&!canAutoApply())return;
 if(manual&&labWorker&&!confirm('Песочница работает в памяти. Скачайте изменённую базу перед обновлением. Продолжить без сохранения базы?'))return;
 if(!saveUpdateSession()){showUpdate('Обновление отложено: браузер не разрешил сохранить рабочее состояние.');return}
 activationRequested=true;showUpdate('Применяем новую версию…');
 pendingRelease.postMessage({type:'PM11_ACTIVATE'});
 setTimeout(()=>{if(activationRequested){activationRequested=false;try{sessionStorage.removeItem(snapshotKey)}catch{}showUpdate('Обновление готово. Закройте другие вкладки этого сайта или попробуйте ещё раз.')}},6000);
}
$('updateApply').onclick=()=>applyRelease(true);
$('updateLater').onclick=()=>{deferredUntil=Date.now()+10*60*1000;$('updateBar').hidden=true};
for(const ev of ['pointerdown','keydown','input','touchstart'])document.addEventListener(ev,()=>lastInteraction=Date.now(),{passive:true,capture:true});
for(const k of inputs)$(k).addEventListener('input',()=>persist());
async function checkAppUpdates(manual=false){
 if(!releaseRegistration){updateText('Офлайн-кэш доступен на HTTPS или localhost');return}
 if(!navigator.onLine){updateText('Нет интернета — используется сохранённая версия');return}
 if(updateInProgress||(!manual&&Date.now()-lastCheck<45000))return;
 updateInProgress=true;lastCheck=Date.now();if(manual)updateText('Проверяем обновления…');
 try{await releaseRegistration.update();if(releaseRegistration.waiting)discoverWaiting();else if(manual)updateText(releaseRegistration.installing?'Обновление загружается…':'Проверка завершена; новая версия пока не обнаружена')}catch(e){if(manual)updateText('Сервер недоступен. Текущая версия сохранена.')}finally{updateInProgress=false}
}
if('serviceWorker' in navigator&&window.isSecureContext){
 let controlled=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
   // Initial installation does not reload the page.
   if(!controlled){controlled=true;updateText('Офлайн-кэш готов');return}
   if(activationRequested){activationRequested=false;location.reload()}
 });
 navigator.serviceWorker.addEventListener('message',e=>{
  if(e.data?.type==='PM11_UPDATE_DEFERRED'){activationRequested=false;deferredUntil=Date.now()+60000;try{sessionStorage.removeItem(snapshotKey)}catch{}showUpdate('Новая версия готова. Для безопасного обновления закройте другие вкладки PM11 и нажмите «Обновить».');updateText('Ожидание закрытия других вкладок')}
 });
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  releaseRegistration=reg;
  const observe=w=>{if(!w)return;w.addEventListener('statechange',()=>{if(w.state==='installed')setTimeout(discoverWaiting,50);if(w.state==='redundant'&&!reg.waiting)updateText('Не удалось загрузить новую версию; текущая сохранена')})};
  reg.addEventListener('updatefound',()=>observe(reg.installing));observe(reg.installing);discoverWaiting();
  navigator.serviceWorker.ready.then(()=>updateText(reg.waiting?'Новая версия готова':'Офлайн-кэш готов'));
  checkAppUpdates();
  setInterval(()=>checkAppUpdates(),60000);
  setInterval(()=>{if(pendingRelease&&canAutoApply())applyRelease(false)},3000);
 }).catch(()=>updateText('Сервис автономной работы недоступен'));
 window.addEventListener('online',()=>checkAppUpdates(true));
 window.addEventListener('focus',()=>checkAppUpdates());
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkAppUpdates()});
}else updateText('Автообновление доступно на HTTPS или localhost');
