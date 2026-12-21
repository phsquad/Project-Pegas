/* Local ticket search: exact numbers, weighted text, Russian inflections and typos. */
const extraTicketAliases=[
 [/ветерин|ветклиник/,'ветклиника ветеринар животное питомец кошка собака'],
 [/автосервис|сто \(|автомастер/,'авторемонт ремонт машин техобслуживание автомобиль станция технического обслуживания'],
 [/турагент|турист/,'турфирма туризм путевка путешествие'],
 [/найм|трудоустрой/,'биржа труда вакансии кадровое агентство соискатель'],
 [/библиотек/,'книги читатели выдача книг библиотекарь'],
 [/компьютерной техники|компьютерный парк/,'пк компьютеры лицензии комплектующие инвентаризация'],
 [/стоматолог/,'зубной дантист зубы'],
 [/аптек/,'лекарства медикаменты препараты фармация'],
 [/гостиниц|отел/,'отель гостиница бронирование номера'],
 [/цветочн/,'цветы флористика букеты'],
 [/интернет.магазин/,'онлайн магазин маркетплейс ecommerce'],
 [/авиакомпан|аэропорт/,'самолет авиарейс перелет'],
 [/железнодорож|вокзал/,'поезд жд железная дорога']
];
const ticketCommon=new Set('билет билета номер вариант варианта предметная область предметной области база базы данных данные содержать сведения следующих объектах необходимо разработать создать автоматизировать деятельность предприятия фио дата наименование название таблица таблицы'.split(' '));
const ticketIndex=catalog.map((d,i)=>{
 const specific=(d.assignment||'').split(/предметная область\s*:/i).pop().split(d.practice?'\n\nСвяжите':'\u0000')[0];
 const aliases=[synonyms[d.title]||'',...extraTicketAliases.filter(([r])=>r.test(norm(d.title))).map(x=>x[1])].join(' ');
 const labels=d.tables.flatMap(t=>[t.label,...t.fields.map(f=>f.label)]);
 return {d,i, title:norm(d.title.replace(/^Билет\s*№\s*\d+\s*[—–-]?\s*/i,'')), alias:norm(aliases), fields:norm(d.tables.flatMap(t=>[t.label,t.name,...t.fields.flatMap(f=>[f.label,f.name])]).join(' ')), specific:norm(specific), labels, specificRaw:specific};
});
function ticketNumber(q){
 const raw=q.trim().toLowerCase();
 let m=raw.match(/^(?:вариант|каталог|шаблон)\s*№?\s*(\d{1,3})$/);if(m)return {number:+m[1],catalog:true};
 m=raw.match(/^(?:билет\s*)?(?:№|#)?\s*(\d{1,3})$/);if(m)return {number:+m[1],catalog:false};
 return null;
}
function editNear(a,b){
 if(Math.abs(a.length-b.length)>1)return false;
 if(a.length===b.length){let dif=[];for(let i=0;i<a.length;i++)if(a[i]!==b[i])dif.push(i);return dif.length===1||dif.length===2&&dif[1]===dif[0]+1&&a[dif[0]]===b[dif[1]]&&a[dif[1]]===b[dif[0]]}
 if(a.length>b.length)[a,b]=[b,a];let i=0,j=0,skip=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++}else{j++;if(++skip>1)return false}}return true;
}
function ticketMatch(text,t){
 if(!text)return 0;
 const ws=text.split(' ');if(ws.includes(t))return 4;
 if(t.length>=3&&ws.some(w=>w.startsWith(t)))return 3;
 if(t.length>=6&&ws.some(w=>w.length>=4&&w.startsWith(t.slice(0,-2))))return 2;
 if(t.length>=5&&ws.some(w=>w.length>=4&&editNear(t,w)))return 1;
 return 0;
}
findDomains=function(q,cat=''){
 const query=q.trim(),num=ticketNumber(query);
 const raw=searchWords(query), meaningful=raw.filter(t=>!ticketCommon.has(t)), ts=meaningful.length?meaningful:raw;
 const phrase=ts.join(' ');
 const pool=ticketIndex.filter(x=>!cat||x.d.category===cat);
 if(num){let exact=pool.filter(x=>num.catalog?x.i+1===num.number:x.d.official===num.number);if(!exact.length&&!num.catalog&&!catalog.some(d=>d.official===num.number)&&!/^билет/i.test(query))exact=pool.filter(x=>x.i+1===num.number);return exact.map(x=>({...x,score:1000,matched:ts.length,reason:x.d.official&&!num.catalog?'Номер билета':'Номер в каталоге'}))}
 if(!ts.length)return pool.sort((a,b)=>Number(!!b.d.official)-Number(!!a.d.official)||a.i-b.i).map(x=>({...x,score:0,matched:0,reason:''}));
 return pool.map(x=>{
  let ranks=ts.map(t=>Math.max(ticketMatch(x.title,t)*12,ticketMatch(x.alias,t)*8,ticketMatch(x.fields,t)*5,ticketMatch(x.specific,t)*4,ticketMatch(norm(x.d.category),t)*3));
  let matched=ranks.filter(Boolean).length;
  let titleBoost=x.title===phrase?160:x.title.includes(phrase)?75:0;
  let reason=ts.some(t=>ticketMatch(x.title,t))?'Название':ts.some(t=>ticketMatch(x.fields,t))?'Таблицы и поля':ts.some(t=>ticketMatch(x.specific,t))?'Текст задания':'Ключевые слова';
  return {...x,matched,reason,score:ranks.reduce((a,b)=>a+b,0)+titleBoost+(x.d.official?2:0)};
 }).filter(x=>x.matched>0).sort((a,b)=>b.matched-a.matched||b.score-a.score||a.i-b.i);
};
function ticketExcerpt(x,q){
 if(!q.trim())return '';
 const ts=searchWords(q).filter(t=>!ticketCommon.has(t));
 const useful=x.labels.filter(l=>ts.some(t=>ticketMatch(norm(l),t)));
 if(useful.length)return useful.slice(0,4).join(' · ');
 if(x.reason==='Текст задания'&&x.specificRaw){
  const line=x.specificRaw.split(/[;\n]+/).find(l=>ts.some(t=>ticketMatch(norm(l),t)));if(line)return line.trim().slice(0,150)
 }
 return x.d.tables.map(t=>t.label).join(' · ');
}
function ticketCard(x,q,global=false){
 const {d,i}=x;const label=d.official?'Билет №'+d.official:'Шаблон '+(i+1);
 const title=d.official?d.title.replace(/^Билет\s*№\s*\d+\s*[—–-]?\s*/i,''):d.title;
 const snippet=ticketExcerpt(x,q);
 const active=current.sourceCatalogIndex===i||current.title===d.title;
 return '<button class="'+(global?'result-row ticket-result':'domain ticket-result')+(active?' active':'')+'" '+(global?'data-global-domain':'data-index')+'="'+i+'"><span class="ticket-title">'+highlight(title,q)+'</span><span class="ticket-meta">'+E(label)+' · '+E(d.official?'Официальный':d.sourceTemplate?'Расширенный учебный · '+d.category:d.practice?'Новый учебный · '+d.category:d.category)+(q&&x.reason?' · '+E(x.reason):'')+'</span>'+(snippet?'<small class="ticket-excerpt">'+highlight(snippet,q)+'</small>':'')+'</button>';
}
const ticketFilter=$('search'),ticketCategory=$('category');
const ticketTitle=d=>d.title.replace(/^Билет\s*№\s*\d+\s*[—–-]?\s*/i,'');
const ticketLetter=d=>ticketTitle(d).trim().charAt(0).toUpperCase();
const alphaOrder=(a,b)=>ticketTitle(a.d).localeCompare(ticketTitle(b.d),'ru',{sensitivity:'base'})||Number(!!b.d.official)-Number(!!a.d.official)||a.i-b.i;
const ticketLetterPicker=document.createElement('select');ticketLetterPicker.id='ticketLetter';ticketLetterPicker.setAttribute('aria-label','Первая буква предметной области');
ticketLetterPicker.add(new Option('А–Я: все буквы',''));
for(const letter of 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'){
 const n=catalog.filter(d=>ticketLetter(d)===letter).length;
 const opt=new Option(letter+' ('+n+')',letter);opt.disabled=!n;ticketLetterPicker.add(opt);
}
const ticketCountRow=document.createElement('div');ticketCountRow.className='ticket-count-row';$('count').before(ticketCountRow);ticketCountRow.append(ticketLetterPicker,$('count'));

ticketFilter.placeholder='№ билета, название, ключевые слова';
ticketFilter.setAttribute('aria-label','Найти билет или шаблон');
ticketFilter.autocomplete='off';
const ticketInputRow=document.createElement('div');ticketInputRow.className='ticket-input-row';ticketFilter.before(ticketInputRow);ticketInputRow.append(ticketFilter);
const ticketClear=document.createElement('button');ticketClear.id='ticketClear';ticketClear.type='button';ticketClear.textContent='×';ticketClear.title='Очистить поиск';ticketClear.setAttribute('aria-label','Очистить поиск билетов');ticketInputRow.append(ticketClear);
const ticketScope=document.createElement('select');ticketScope.id='ticketScope';ticketScope.setAttribute('aria-label','Тип билета');ticketScope.innerHTML='<option value="all">Все варианты ('+catalog.length+')</option><option value="official">Официальные ('+catalog.filter(d=>d.official).length+')</option><option value="template">Учебные шаблоны ('+catalog.filter(d=>!d.official).length+')</option><option value="new">Новые по алфавиту ('+catalog.filter(d=>d.practice&&!d.sourceTemplate).length+')</option><option value="expanded">Расширенные схемы ('+catalog.filter(d=>d.sourceTemplate).length+')</option>';ticketCategory.before(ticketScope);
const ticketAdvanced=document.createElement('details');ticketAdvanced.className='ticket-advanced';
ticketAdvanced.innerHTML='<summary>Фильтры и своя область</summary><div class="ticket-advanced-body"></div>';
ticketCategory.before(ticketAdvanced);ticketAdvanced.lastElementChild.append(ticketScope,ticketCategory,$('custom'));
const compactTicketMedia=matchMedia('(max-height:430px), (max-width:350px)');
function ticketFilterLayout(){ticketAdvanced.open=!compactTicketMedia.matches}
compactTicketMedia.addEventListener('change',ticketFilterLayout);ticketFilterLayout();
$('catalogDrawerTitle').textContent='Билеты и шаблоны';$('catalogClose').textContent='Назад';
const ticketHint=document.createElement('div');ticketHint.className='ticket-hint';ticketHint.textContent='Примеры: 22, парк техники, IP-адрес. «Вариант 153» — номер в каталоге.';ticketCountRow.before(ticketHint);
let ticketPosition=-1;
list=function(){
 const q=ticketFilter.value.trim(),cat=ticketCategory.value;
 let results=findDomains(q,cat).filter(x=>(ticketScope.value==='all'||(ticketScope.value==='official'?!!x.d.official:ticketScope.value==='new'?!!x.d.practice&&!x.d.sourceTemplate:ticketScope.value==='expanded'?!!x.d.sourceTemplate:!x.d.official))&&(!ticketLetterPicker.value||ticketLetter(x.d)===ticketLetterPicker.value));
 if(ticketScope.value==="all"&&!cat&&!ticketNumber(q))results=uniqueTicketResults(results);
 if(!q)results.sort(alphaOrder);

 $('count').textContent=results.length+' из '+catalog.length+' вариантов';ticketPosition=-1;
 $('domains').innerHTML=results.map(x=>ticketCard(x,q)).join('')||'<p class="muted">Ничего не найдено. Попробуйте другое слово или сбросьте фильтры.</p><button id="ticketReset">Сбросить фильтры</button>';
 ticketClear.disabled=!q;
};
ticketFilter.oninput=list;ticketCategory.onchange=list;ticketScope.onchange=list;ticketLetterPicker.onchange=list;
ticketClear.onclick=()=>{ticketFilter.value='';list();ticketFilter.focus()};
$('domains').addEventListener('click',e=>{if(e.target.closest('#ticketReset')){ticketFilter.value='';ticketCategory.value='';ticketScope.value='all';ticketLetterPicker.value='';list();ticketFilter.focus()}});
function ticketKeys(e,container){
 const buttons=[...container.querySelectorAll('button.ticket-result')];if(!buttons.length)return;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();ticketPosition=Math.max(0,Math.min(buttons.length-1,ticketPosition+(e.key==='ArrowDown'?1:-1)));buttons.forEach((b,i)=>b.classList.toggle('keyboard-choice',i===ticketPosition));buttons[ticketPosition].scrollIntoView({block:'nearest'});}
 if(e.key==='Enter'){e.preventDefault();buttons[Math.max(0,ticketPosition)].click()}
}
ticketFilter.onkeydown=e=>ticketKeys(e,$('domains'));
const globalField=$('globalSearch');
globalField.placeholder='Номер билета, тема, поле БД или команда SQL';
globalResults=function(){
 const q=globalField.value.trim(),box=$('globalResults');ticketPosition=-1;
 if(!q){box.hidden=true;box.innerHTML='';return}
 const all=ticketNumber(q)?findDomains(q):uniqueTicketResults(findDomains(q)),ds=all.slice(0,5),hs=ticketNumber(q)?[]:findHelp(q).slice(0,3);
 box.hidden=false;box.innerHTML='<div class="global-result-head"><span>Результаты поиска</span><button data-clear-global class="quiet">Скрыть ×</button></div>'+(ds.length?'<div class="result-label">Билеты и шаблоны · '+all.length+'</div>'+ds.map(x=>ticketCard(x,q,true)).join('')+'<button id="allTickets" class="ticket-all">Все найденные варианты ('+all.length+')</button>':'')+(hs.length?'<div class="result-label">Справочник</div>'+hs.map(({h,i})=>'<button class="result-row" data-help-open="'+i+'"><span><strong>'+highlight(h.title,q)+'</strong><small>'+E(h.category)+'</small></span></button>').join(''):'')+(!ds.length&&!hs.length?'<p class="muted">Совпадений нет.</p>':'')+(hs.length?'<div class="actions" style="padding:8px"><button data-all-help>Все статьи справочника</button></div>':'');
 const allButton=$('allTickets');if(allButton)allButton.onclick=()=>{ticketCategory.value='';ticketScope.value='all';ticketLetterPicker.value='';ticketFilter.value=q;list();box.hidden=true;openCatalog()};
};
globalField.oninput=globalResults;
globalField.onkeydown=e=>{if(e.key==='Enter'||e.key==='ArrowDown'||e.key==='ArrowUp'){if($('globalResults').querySelector('.ticket-result'))ticketKeys(e,$('globalResults'));else if(e.key==='Enter'){e.preventDefault();openHelp(globalField.value.trim())}}};
list();
