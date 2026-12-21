/* Automatic responsive navigation, using the browser viewport and no outside data.
   Hysteresis prevents repeated toggling while resizing around a boundary. */
let squareEntered=false,squareDismissed=false,squareTimer=null;
let squareLastPreference=layoutPrefs.autoSquare!==false,squareLastLimit=Number(layoutPrefs.squareLimit)||720;
function getSquareViewport(entered=squareEntered){
 const w=window.innerWidth,h=window.innerHeight,limit=Math.min(900,Math.max(500,Number(layoutPrefs.squareLimit)||720)),ratio=w/Math.max(1,h);
 const margin=entered?40:0;
 return w<=limit+margin&&h<=limit+margin&&ratio>=(entered?0.60:0.68)&&ratio<=(entered?1.67:1.55);
}
function squareIsBlocked(){
 if((typeof evidenceIsOpen==='function'&&evidenceIsOpen())||(typeof wizardIsOpen==='function'&&wizardIsOpen())||settingsIsOpen()||referenceIsOpen()||catalogIsOpen()||labBusy)return true;
 const focused=document.activeElement;
 if(focused&&focused.matches('input:not([type=button]):not([type=submit]),textarea,select,[contenteditable=true]'))return true;
 return tab==='editor'&&typeof editorHasDraft==='function'&&editorHasDraft();
}
function squarePreferredFile(){
 if(tab==='sql')return 'full';
 if(tab==='python')return pyTab||cfg().framework;
 return undefined; // last used source file
}
function evaluateSquare(){
 const enabled=layoutPrefs.autoSquare!==false,limit=Number(layoutPrefs.squareLimit)||720;
 if(enabled!==squareLastPreference||limit!==squareLastLimit){
  squareLastPreference=enabled;squareLastLimit=limit;squareEntered=false;squareDismissed=false;
 }
 if(!enabled){
  squareEntered=false;
  if(studioIsOpen()&&studioOpenMode==='auto'&&!settingsIsOpen()&&!referenceIsOpen())closeStudio('auto');
  return;
 }
 const next=getSquareViewport();
 if(!next){
  squareEntered=false;squareDismissed=false;
  if(studioIsOpen()&&studioOpenMode==='auto'&&!settingsIsOpen()&&!referenceIsOpen())closeStudio('auto');
  return;
 }
 squareEntered=true;
 if(squareDismissed||studioIsOpen()||squareIsBlocked()||document.hidden)return;
 openStudio(squarePreferredFile(),'auto');
 studioStatus('Компактное окно · режим кода включён автоматически');
}
function scheduleSquare(delay=180){clearTimeout(squareTimer);squareTimer=setTimeout(evaluateSquare,delay)}
window.addEventListener('resize',()=>scheduleSquare(),{passive:true});
document.addEventListener('visibilitychange',()=>scheduleSquare());
document.addEventListener('focusout',()=>scheduleSquare(220));
document.addEventListener('pm11-layout-changed',()=>scheduleSquare());
for(const d of [settingsDialog,refScreen,catalogDialog])d.addEventListener('close',()=>scheduleSquare());
document.addEventListener('pm11-studio-closed',e=>{
 // Respect manual dismissal for the current compact window, until it is enlarged.
 if(e.detail.reason==='manual'&&getSquareViewport())squareDismissed=true;
 scheduleSquare();
});
// If a resize happened while the user was editing, automatically reconsider once it is safe.
document.addEventListener('change',()=>scheduleSquare());
document.addEventListener('click',()=>scheduleSquare(260),true);
setInterval(()=>{if(squareEntered&&!squareDismissed&&!studioIsOpen())scheduleSquare(0)},1000);
scheduleSquare(60);
