/* Adaptive working area and accessible catalog drawer. */
const projectSummary=document.querySelector('.project-summary');
const previousScrollToElement=scrollToElement;
scrollToElement=function(id){
 if(id==='ticketForm'){projectSummary.open=true;if(!layoutPrefs.formOpen){layoutPrefs.formOpen=true;saveLayout()}}
 if(id==='search'&&(matchMedia('(max-width:760px)').matches||document.body.classList.contains('compact'))&&!catalogIsOpen()){openCatalog();return}
 previousScrollToElement(id)
};
$('projectParameters').onclick=()=>scrollToElement('ticketForm');
const catalogAside=document.querySelector('.workspace > aside'),catalogPlace=document.createComment('catalog position');
catalogAside.before(catalogPlace);
const catalogDialog=document.createElement('dialog');catalogDialog.id='catalogDrawer';catalogDialog.setAttribute('aria-labelledby','catalogDrawerTitle');
catalogDialog.innerHTML='<header class="catalog-drawer-head"><h2 id="catalogDrawerTitle">Каталог предметных областей</h2><button id="catalogClose">← Назад</button></header><div id="catalogDrawerBody"></div>';
document.body.append(catalogDialog);
let catalogFocus=null,catalogScroll=0,catalogOverflow='',catalogReturnFile=null;
function catalogIsOpen(){return catalogDialog.open}
function openCatalog(fromStudio=false){
 if(catalogIsOpen())return;
 if(fromStudio){catalogReturnFile=studioSelected;closeStudio()}
 else catalogReturnFile=null;
 if(!fromStudio&&innerWidth>760&&!document.body.classList.contains('compact')){catalogAside.scrollIntoView({block:'start'});$('search').focus({preventScroll:true});return}
 catalogFocus=document.activeElement;catalogScroll=window.scrollY;catalogOverflow=document.body.style.overflow;
 $('catalogDrawerBody').append(catalogAside);catalogDialog.showModal();document.body.style.overflow='hidden';$('search').focus({preventScroll:true})
}
function closeCatalog(resume=true){
 if(!catalogIsOpen())return;
 const file=catalogReturnFile;catalogReturnFile=null;
 catalogDialog.close();catalogPlace.after(catalogAside);document.body.style.overflow=catalogOverflow;
 catalogFocus?.focus?.({preventScroll:true});window.scrollTo({top:catalogScroll,behavior:'instant'});
 if(resume&&file)openStudio(file)
}
$('catalogOpen').onclick=()=>openCatalog();
$('squareCatalog').onclick=()=>openCatalog();
$('studioCatalog').onclick=()=>openCatalog(true);
$('catalogClose').onclick=()=>closeCatalog();
catalogDialog.addEventListener('cancel',e=>{e.preventDefault();closeCatalog()});
catalogAside.addEventListener('click',e=>{if(!catalogIsOpen())return;if(e.target.closest('[data-index]'))closeCatalog();else if(e.target.closest('#custom'))closeCatalog(false)});
settingsDialog.querySelector('.settings-footer').prepend(compactButton,hot);
// Source search selects the actual text in the syntax-highlighted preview, preserving source bytes.
let studioFindMatches=[],studioFindIndex=-1,studioSelectedFragment='';
function studioFindIsOpen(){return !$('studioFindBar').hidden}
function openStudioFind(){$('studioFindBar').hidden=false;$('studioFind').setAttribute('aria-expanded','true');$('studioFindInput').focus();$('studioFindInput').select();refreshStudioFind()}
function closeStudioFind(){$('studioFindBar').hidden=true;$('studioFind').setAttribute('aria-expanded','false');$('studioFind').focus()}
function refreshStudioFind(){
 const q=$('studioFindInput').value.toLowerCase(),raw=studioRaw.toLowerCase();studioFindMatches=[];studioFindIndex=-1;
 if(q){let pos=0;while((pos=raw.indexOf(q,pos))!==-1){studioFindMatches.push([pos,pos+q.length]);pos+=Math.max(1,q.length)}}
 $('studioFindCount').textContent=studioFindMatches.length?'0 / '+studioFindMatches.length:'0 / 0';
}
function selectStudioMatch(delta){
 if(!studioFindMatches.length)return;
 studioFindIndex=studioFindIndex<0?(delta<0?studioFindMatches.length-1:0):(studioFindIndex+delta+studioFindMatches.length)%studioFindMatches.length;
 const [start,end]=studioFindMatches[studioFindIndex],pre=$('studioCode'),walker=document.createTreeWalker(pre,NodeFilter.SHOW_TEXT);let startNode,endNode,so=0,eo=0,base=0,node;
 while(node=walker.nextNode()){const next=base+node.length;if(!startNode&&start>=base&&start<next){startNode=node;so=start-base}if(end>base&&end<=next){endNode=node;eo=end-base;break}base=next}
 if(!startNode||!endNode)return;
 const r=document.createRange();r.setStart(startNode,so);r.setEnd(endNode,eo);const sel=getSelection();sel.removeAllRanges();sel.addRange(r);studioSelectedFragment=r.toString();
 const rect=r.getBoundingClientRect(),box=pre.getBoundingClientRect();pre.scrollTop+=rect.top-box.top-pre.clientHeight/3;if(rect.left<box.left||rect.right>box.right)pre.scrollLeft+=rect.left-box.left-15;
 $('studioFindCount').textContent=(studioFindIndex+1)+' / '+studioFindMatches.length;
}
$('studioFind').onclick=()=>studioFindIsOpen()?closeStudioFind():openStudioFind();
$('studioFindClose').onclick=closeStudioFind;
$('studioFindInput').oninput=()=>{refreshStudioFind();if(studioFindMatches.length)selectStudioMatch(1)};
$('studioFindInput').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();selectStudioMatch(e.shiftKey?-1:1)}};
$('studioFindNext').onclick=()=>selectStudioMatch(1);$('studioFindPrev').onclick=()=>selectStudioMatch(-1);
$('studioCode').addEventListener('pointerup',()=>{const sel=getSelection();studioSelectedFragment=sel?.anchorNode&&$('studioCode').contains(sel.anchorNode)&&$('studioCode').contains(sel.focusNode)?sel.toString():''});
$('studioFile').addEventListener('change',()=>studioSelectedFragment='');
$('studioFragment').addEventListener('pointerdown',e=>e.preventDefault());
$('studioFragment').onclick=async()=>{const sel=getSelection();let s=sel?.anchorNode&&$('studioCode').contains(sel.anchorNode)&&$('studioCode').contains(sel.focusNode)?sel.toString():studioSelectedFragment;if(!s){studioStatus('Сначала выделите нужный фрагмент');return}try{await navigator.clipboard.writeText(s);studioStatus('Фрагмент скопирован')}catch{studioStatus('Копирование запрещено. Используйте Ctrl+C.')}};
let flashTimer;
function flashStudioCopy(){clearTimeout(flashTimer);$('studioCopy').textContent='✓ Скопировано';$('studioCopy').dataset.copied='true';flashTimer=setTimeout(()=>{$('studioCopy').textContent='Копировать целиком';delete $('studioCopy').dataset.copied},1700)}
