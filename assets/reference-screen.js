// Independent reference view: does not rerender or replace the active project.
const referenceEntries=HELP.map((h,i)=>({h,i})).filter(({h})=>h.ultimate);
const referenceCategories=[...new Set(referenceEntries.map(({h})=>h.category))];
const refScreen=document.createElement('dialog');
refScreen.id='referenceScreen';
refScreen.setAttribute('aria-labelledby','referenceTitle');
refScreen.innerHTML=`
<header class="reference-header">
  <div class="reference-brand"><img class="reference-icon" src="./icon.svg" alt="" aria-hidden="true"><div><h1 id="referenceTitle">Учебный справочник</h1><p>Project Pegas · SQL, базы данных и разработка</p></div></div>
  <div class="reference-header-actions"><button type="button" id="referenceSettings" aria-haspopup="dialog">Настройки</button><button type="button" class="reference-back" id="referenceBack">← Вернуться к проекту <kbd>Esc</kbd></button></div>
</header>
<div class="reference-layout">
 <nav class="reference-navigation" aria-label="Разделы учебного справочника">
  <div class="reference-nav-heading">Разделы</div>
  <select id="referenceCategoryPicker" aria-label="Категория справочника"></select><div class="reference-category-list" id="referenceCategoryList"></div>
 </nav>
 <section class="reference-main" aria-label="Учебные материалы">
  <div class="reference-controls">
    <label for="referenceSearch">Поиск по темам и примерам кода</label>
    <div class="reference-search-row"><input id="referenceSearch" type="search" placeholder="Например, JOIN, Python, DBeaver, ошибки…"><button type="button" id="referenceClear">Очистить</button><button type="button" id="referenceFavorites" aria-pressed="false">☆ Избранное</button></div>
  </div>
  <div class="reference-results" id="referenceResults" aria-live="polite"></div>
 </section>
</div>`;
document.body.append(refScreen);
let referenceCategory='',referenceQuery='',referenceOnlyFavorites=false,referencePage=0,referenceSavedFocus=null,referenceSavedScroll=0,referenceSavedOverflow='';
const referencePageSize=12;
function referenceIsOpen(){return refScreen.open}
function referenceStatus(msg){const el=$('referenceStatus');if(el)el.textContent=msg}
function referenceRender(){
 const categories=[['','Все темы'],...referenceCategories.map(c=>[c,c])];
 $('referenceCategoryPicker').innerHTML=categories.map(([c,n])=>'<option value="'+E(c)+'" '+(c===referenceCategory?'selected':'')+'>'+E(n)+'</option>').join('');
 $('referenceCategoryList').innerHTML=categories.map(([c,n])=>`<button type="button" class="reference-category" data-reference-category="${E(c)}" aria-pressed="${c===referenceCategory}"><span>${E(n)}</span><small>${referenceEntries.filter(({h})=>!c||h.category===c).length}</small></button>`).join('');
 $('referenceFavorites').setAttribute('aria-pressed',String(referenceOnlyFavorites));
 $('referenceFavorites').textContent=referenceOnlyFavorites?'★ Избранное':'☆ Избранное';
 const allowed=new Set(referenceEntries.map(x=>x.i));
 const matches=findHelp(referenceQuery,referenceCategory).filter(x=>allowed.has(x.i)&&(!referenceOnlyFavorites||favoriteIds.has(lessonId(x.h))));
 referencePage=Math.max(0,Math.min(referencePage,Math.max(0,Math.ceil(matches.length/referencePageSize)-1)));
 const offset=referencePage*referencePageSize;
 const root=$('referenceResults');
 root.innerHTML=`<div class="reference-results-heading"><h2>${E(referenceCategory||'Все материалы')}</h2><p class="muted">${matches.length} материалов <span id="referenceStatus" role="status"></span></p></div>`+
 (matches.length?`<div class="reference-articles">${matches.slice(offset,offset+referencePageSize).map(({h,i})=>`<article class="reference-article"><div class="reference-article-top"><span class="reference-tag">${E(h.category)}</span><button type="button" class="reference-star" aria-label="Избранное: ${E(h.title)}" aria-pressed="${favoriteIds.has(lessonId(h))}" data-reference-favorite="${i}">${favoriteIds.has(lessonId(h))?'★':'☆'}</button></div><h3>${highlight(h.title,referenceQuery)}</h3><div class="reference-steps">${h.steps.map(x=>'<p>'+highlight(x,referenceQuery)+'</p>').join('')}</div>${h.code?`<div class="reference-code-tools"><span>${E(h.lang||'Пример')}</span><button type="button" data-reference-copy="${i}">Копировать код</button></div><pre class="code reference-code" data-language="${E(h.lang||'text')}">${E(h.code)}</pre>`:''}</article>`).join('')}</div>
 <div class="reference-pagination"><button data-reference-page="-1" ${referencePage===0?'disabled':''}>← Назад</button><span>${offset+1}–${Math.min(offset+referencePageSize,matches.length)} из ${matches.length}</span><button data-reference-page="1" ${offset+referencePageSize>=matches.length?'disabled':''}>Далее →</button></div>`:'<div class="reference-empty">Материалы не найдены. Измените запрос или выберите другую тему.</div>');
 root.querySelectorAll('pre.reference-code').forEach(p=>{p.dataset.ultimateEnhanced='1';highlightCode(p)});
}
function openReferenceScreen(){
 if(refScreen.open)return;
 referenceSavedFocus=document.activeElement;
 referenceSavedScroll=window.scrollY;
 referenceSavedOverflow=document.body.style.overflow;
 refScreen.showModal();
 document.body.style.overflow='hidden';
 referenceRender();
 $('referenceSearch').focus({preventScroll:true});
}
function closeReferenceScreen(){
 if(!refScreen.open)return;
 refScreen.close();
 document.body.style.overflow=referenceSavedOverflow;
 if(referenceSavedFocus?.isConnected)referenceSavedFocus.focus({preventScroll:true});
 window.scrollTo({top:referenceSavedScroll,behavior:'instant'});
}
function toggleReferenceScreen(){referenceIsOpen()?closeReferenceScreen():openReferenceScreen()}
$('openReference').onclick=openReferenceScreen;
$('referenceBack').onclick=closeReferenceScreen;
refScreen.addEventListener('cancel',e=>{e.preventDefault();closeReferenceScreen()});
$('referenceCategoryPicker').onchange=e=>{referenceCategory=e.target.value;referencePage=0;referenceRender()};
$('referenceSearch').oninput=e=>{referenceQuery=e.target.value;referencePage=0;referenceRender()};
$('referenceClear').onclick=()=>{referenceQuery='';referenceCategory='';referenceOnlyFavorites=false;referencePage=0;$('referenceSearch').value='';referenceRender();$('referenceSearch').focus()};
$('referenceFavorites').onclick=()=>{referenceOnlyFavorites=!referenceOnlyFavorites;referencePage=0;referenceRender()};
async function referenceCopy(code){
 try{await navigator.clipboard.writeText(code);referenceStatus('Код скопирован');return}catch{}
 const t=document.createElement('textarea');t.value=code;t.style.cssText='position:fixed;left:8px;top:8px;width:1px;height:1px;opacity:0';refScreen.append(t);t.select();try{referenceStatus(document.execCommand('copy')?'Код скопирован':'Не удалось скопировать. Выделите текст вручную.')}catch{referenceStatus('Не удалось скопировать. Выделите текст вручную.')}finally{t.remove()}
}
refScreen.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.referenceCategory!==undefined){referenceCategory=b.dataset.referenceCategory;referencePage=0;referenceRender();$('referenceResults').scrollIntoView({block:'start'});}
 if(b.dataset.referenceFavorite!==undefined){const id=lessonId(HELP[+b.dataset.referenceFavorite]);favoriteIds.has(id)?favoriteIds.delete(id):favoriteIds.add(id);ultimateWrite('favorites',[...favoriteIds]);referenceRender()}
 if(b.dataset.referencePage!==undefined){referencePage+=Number(b.dataset.referencePage);referenceRender();$('referenceResults').scrollIntoView({block:'start'})}
 if(b.dataset.referenceCopy!==undefined)referenceCopy(HELP[+b.dataset.referenceCopy].code);
});
