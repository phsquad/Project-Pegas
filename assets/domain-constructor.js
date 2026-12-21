/* Offline subject-area builder: original catalog is read-only. */
const CONSTRUCTOR_KEY='domain-constructor-v1';
const CT_ID=/^[a-zA-Z][a-zA-Z0-9_]{0,40}$/;
const CT_TERMS=[
 ['клиент','заказчик','покупатель','посетитель','абонент','customer','client'],
 ['заказ','заявка','обращение','запрос','покупка','order','request'],
 ['сотрудник','работник','персонал','специалист','employee','staff'],
 ['оборудование','техника','устройство','инвентарь','оснащение','equipment','device'],
 ['ремонт','обслуживание','сервис','неисправность','repair','service'],
 ['товар','продукт','изделие','номенклатура','product','item'],
 ['поставщик','контрагент','поставки','supplier','vendor'],
 ['склад','хранилище','остаток','запас','warehouse','stock'],
 ['договор','контракт','соглашение','contract'],
 ['оплата','платеж','платёж','сумма','расчет','расчёт','payment'],
 ['аренда','прокат','бронирование','резервирование','rent','reservation'],
 ['ученик','студент','учащийся','обучающийся','student'],
 ['преподаватель','учитель','педагог','teacher'],
 ['пациент','больной','patient'],
 ['врач','доктор','doctor'],
 ['автомобиль','машина','транспорт','vehicle','car'],
 ['недвижимость','помещение','здание','объект','property'],
 ['библиотека','книга','издание','library','book'],
 ['туризм','путешествие','турфирма','поездка','tour'],
 ['гостиница','отель','номер','hotel'],
 ['работодатель','вакансия','трудоустройство','кадры','employment'],
 ['компьютер','пк','компьютерная техника','ноутбук','computer'],
 ['график','расписание','смена','schedule'],
 ['производство','изготовление','цех','manufacturing'],
 ['доставка','перевозка','логистика','shipment','delivery'],
 ['услуга','работа','операция','service'],
 ['категория','тип','вид','category'],['филиал','отдел','подразделение','department','branch']
];
function ctText(v,max=140){if(typeof v!=='string'||!v.trim()||v.length>max||/[\u0000-\u001f]/.test(v))throw Error('Некорректная или пустая подпись');return v.trim()}
function ctID(v){if(typeof v!=='string'||!CT_ID.test(v)||/^sqlite_/i.test(v))throw Error('SQL-имя: латинские буквы, цифры и подчёркивание, первая — буква (до 41 символа).');return v}
function ctField(f){if(!f||typeof f!=='object')throw Error('Некорректное поле');const types={integer:'int',number:'real',float:'real',double:'real',string:'text',varchar:'text',datetime:'date'};const type=types[String(f.type).toLowerCase()]||String(f.type).toLowerCase();if(!['text','int','real','date'].includes(type))throw Error('Неизвестный тип поля: '+f.type);const out={name:ctID(f.name),label:ctText(f.label,140),type,required:f.required!==false};if(out.name.toLowerCase()==='id')throw Error('Поле id создаётся автоматически. Удалите его из списка полей.');if(f.ref){out.ref=ctID(f.ref);if(type!=='int')throw Error('Внешний ключ должен иметь тип int.')}return out}
function ctNormalize(raw,partial=false){
 if(!raw||!Array.isArray(raw.tables)||raw.tables.length>20||(!partial&&raw.tables.length<3))throw Error('Нужно от 3 до 20 таблиц.');
 const title=partial?String(raw.title||'').slice(0,140):ctText(raw.title,140),names=new Set();
 const tables=raw.tables.map(t=>{
  const name=ctID(t.name);if(names.has(name.toLowerCase()))throw Error('Повтор SQL-имени таблицы: '+name);names.add(name.toLowerCase());
  if(!Array.isArray(t.fields)||t.fields.length>20||(!partial&&!t.fields.length))throw Error('В таблице '+name+' должно быть от 1 до 20 полей.');
  const fields=new Set();return {name,label:ctText(t.label,140),fields:t.fields.map(f=>{const out=ctField(f);if(fields.has(out.name.toLowerCase()))throw Error('Повтор поля: '+out.name);fields.add(out.name.toLowerCase());return out})};
 });
 const d={category:'Своя область',title,tables};
 for(const t of tables)for(const f of t.fields)if(f.ref&&!tables.some(x=>x.name===f.ref))throw Error('Нет связанной таблицы '+f.ref+' для '+t.name+'.'+f.name);
 if(!partial){validate(d);if(!sqlDependencyOrder(tables))throw Error('Обнаружен цикл внешних ключей. Измените одну из связей для совместимости с DBeaver.')}
 return d;
}
function ctLoad(){try{const x=ultimateRead(CONSTRUCTOR_KEY,null);if(x?.schema){const d=ctNormalize(x.schema,true);return {schema:d,task:String(x.task||'').slice(0,1800),origin:x.origin&&typeof x.origin==='object'&&!Array.isArray(x.origin)?x.origin:{}}}}catch{}return {schema:{category:'Своя область',title:'',tables:[]},task:'',origin:{}}}
let ctDraft=ctLoad(),ctOpenSource='wizard',ctLibraryLimit=12,ctSearchTimer,ctView='library';
function ctSave(){ultimateWrite(CONSTRUCTOR_KEY,ctDraft)}
function ctUniqueName(base,used){base=base.slice(0,41);let candidate=base,n=2;while(used.has(candidate.toLowerCase())){const suffix='_'+n++;candidate=base.slice(0,41-suffix.length)+suffix}return candidate}
function ctTableSignature(t){return J([t.label,t.fields.map(f=>[f.name,f.label,f.type,!!f.required,f.ref||''])])}
function ctAddFromCatalog(index,tableName){
 const source=catalog[index];if(!source)throw Error('Шаблон не найден');const map=new Map(source.tables.map(t=>[t.name,t])),closure=[],seen=new Set();
 function visit(name){if(seen.has(name))return;seen.add(name);const t=map.get(name);if(!t)throw Error('Не найдена родительская таблица '+name);for(const f of t.fields)if(f.ref)visit(f.ref);closure.push(t)}
 visit(tableName);
 const draft=ctDraft.schema,used=new Set(draft.tables.map(t=>t.name.toLowerCase())),mapped=new Map(),reuse=new Set(),fixed=new Set();
 for(const t of closure){
  const key=index+':'+t.name,prior=Object.hasOwn(ctDraft.origin,key)?ctDraft.origin[key]:null;
  if(prior&&draft.tables.some(x=>x.name===prior)){mapped.set(t.name,prior);reuse.add(t.name);fixed.add(t.name);continue}
  const exact=draft.tables.find(x=>x.name.toLowerCase()===t.name.toLowerCase()&&ctTableSignature(x)===ctTableSignature(t));
  if(exact){mapped.set(t.name,exact.name);reuse.add(t.name);continue}
  const name=ctUniqueName(t.name,used);used.add(name.toLowerCase());mapped.set(t.name,name);
 }
 // If an identical child was tentatively reused but its imported parent was renamed, clone it.
 let changed=true;
 while(changed){changed=false;for(const t of closure){if(!reuse.has(t.name)||fixed.has(t.name))continue;const candidate={...t,fields:t.fields.map(f=>f.ref?{...f,ref:mapped.get(f.ref)}:f)};const existing=draft.tables.find(x=>x.name===mapped.get(t.name));if(ctTableSignature(candidate)!==ctTableSignature(existing)){reuse.delete(t.name);const name=ctUniqueName(t.name,used);used.add(name.toLowerCase());mapped.set(t.name,name);changed=true}}}
 const additions=closure.filter(t=>!reuse.has(t.name)).map(t=>({name:mapped.get(t.name),label:t.label,fields:t.fields.map(f=>{const out=ctField(f);if(out.ref)out.ref=mapped.get(out.ref);return out})}));
 if(draft.tables.length+additions.length>20)throw Error('Максимум 20 таблиц. Удалите лишние таблицы.');
 const next={...draft,tables:[...draft.tables,...additions]};ctNormalize(next,true);draft.tables=next.tables;
 for(const t of closure)ctDraft.origin[index+':'+t.name]=mapped.get(t.name);
 ctSave();return {added:additions.length,reused:closure.length-additions.length,names:additions.map(t=>t.label)};
}
function ctBase(d,sourceIndex=null){
 const schema=ctNormalize({title:projectTopic(d),tables:d.tables},true);
 if(ctDraft.schema.tables.length&&!confirm('Заменить черновик схемой выбранной предметной области?'))return false;
 ctDraft.schema=schema;ctDraft.origin={};
 if(Number.isInteger(sourceIndex))for(const t of schema.tables)ctDraft.origin[sourceIndex+':'+t.name]=t.name;
 ctSave();return true;
}
const ctRows=[];
for(let i=0;i<catalog.length;i++)for(const t of catalog[i].tables){
 ctRows.push({index:i,t,source:projectTopic(catalog[i]),table:norm(t.label+' '+t.name),fields:norm(t.fields.map(f=>f.label+' '+f.name).join(' ')),sourceText:norm(projectTopic(catalog[i]))});
}
function ctQueryWords(q){
 let orig=[...new Set(searchWords(String(q).slice(0,1800)).filter(w=>!ticketCommon.has(w)))].slice(0,30);
 if(!orig.length)orig=searchWords(q).slice(0,12);
 return orig.map(w=>[w,...new Set(CT_TERMS.filter(group=>group.some(v=>ticketMatch(norm(v),w)>=2||ticketMatch(w,norm(v))>=2)).flat().map(norm).filter(v=>v!==w))]);
}
function ctRankText(groups,table,fields,source){
 let score=0,matched=0;
 for(const group of groups){let best=0;for(let i=0;i<group.length;i++){let w=group[i];if(!w)continue;const m=Math.max(ticketMatch(table,w)*12,ticketMatch(fields,w)*5,ticketMatch(source,w)*2);best=Math.max(best,m*(i===0?1:0.65))}if(best){matched++;score+=best}}
 return matched*100+score;
}
function ctSearchTables(q){const groups=ctQueryWords(q),ranked=ctRows.map(x=>({...x,rank:groups.length?ctRankText(groups,x.table,x.fields,x.sourceText):1})).filter(x=>x.rank>0).sort((a,b)=>b.rank-a.rank||a.index-b.index);const seen=new Set();return ranked.filter(x=>{const k=J([x.t.name,ctTableSignature(x.t)]);if(seen.has(k))return false;seen.add(k);return true})}
function ctSources(q){if(!q.trim())return [];const groups=ctQueryWords(q),existing=findDomains(q);const rank=new Map(existing.map(x=>[x.i,x.score||1]));return uniqueTicketResults(catalog.map((d,i)=>({d,i,score:ctRankText(groups,norm(projectTopic(d)),norm(d.tables.map(t=>t.label+' '+t.fields.map(f=>f.label).join(' ')).join(' ')),norm(d.category))+Math.min(200,rank.get(i)||0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score)).slice(0,5)}
const ctDialog=document.createElement('dialog');ctDialog.id='domainConstructor';ctDialog.className='ct-dialog';ctDialog.setAttribute('aria-labelledby','ctHeading');
ctDialog.innerHTML=`
<header class="ct-header"><div><h2 id="ctHeading">Конструктор предметной области</h2><p>Соберите свою модель из библиотечных таблиц или начните с пустой схемы.</p></div><button id="ctClose" type="button" aria-label="Закрыть конструктор">Закрыть</button></header>
<nav class="ct-mobile-nav" aria-label="Разделы конструктора"><button id="ctShowLibrary" type="button" aria-pressed="true">Библиотека</button><button id="ctShowSchema" type="button" aria-pressed="false">Моя схема</button></nav>
<div class="ct-body">
 <section class="ct-library">
  <h3>1. Формулировка задачи</h3>
  <label>Опишите тему или вставьте требования<textarea id="ctTask" rows="3" maxlength="1800" placeholder="Например: учёт выдачи ноутбуков сотрудникам и ремонтов"></textarea></label>
  <div class="ct-actions"><button type="button" id="ctUseSearch">Взять запрос поиска</button><button type="button" id="ctUseCurrent">Взять выбранную схему</button></div>
  <h3>Похожие предметные области</h3>
  <div id="ctSources" class="ct-source-list"></div>
  <h3>Библиотека таблиц</h3>
  <label>Поиск по названию таблицы, её полям или синонимам<input type="search" id="ctTableSearch" autocomplete="off" placeholder="Оборудование, сотрудники, заявки..."></label>
  <p class="ct-small" id="ctTableCount"></p>
  <div id="ctLibraryResults"></div>
  <button type="button" id="ctMore">Показать ещё</button>
 </section>
 <section class="ct-schema">
  <h3>2. Своя модель</h3>
  <label>Название предметной области<input id="ctTitle" maxlength="140" placeholder="Например: Учёт техники лаборатории"></label>
  <div class="ct-actions"><button id="ctAddTable" class="primary" type="button">+ Своя таблица</button><button id="ctReset" type="button">Очистить черновик</button></div>
  <div id="ctStats" class="ct-stats"></div><div id="ctOverview" class="ct-overview"></div>
  <div id="ctTables"></div>
  <details id="ctRelations" open><summary>Связи между таблицами</summary><div id="ctRelationList"></div></details>
  <details class="ct-import"><summary>Импорт и экспорт схемы JSON</summary><p>Можно вставить JSON, полученный в Qwen, DeepSeek или другом редакторе. Импортируются только таблицы и поля; код не исполняется.</p>
   <textarea id="ctImportText" rows="4" placeholder='{"title":"Моя область","tables":[...]}'></textarea>
   <div class="ct-actions"><button id="ctImport" type="button">Импорт JSON</button><button id="ctImportFileButton" type="button">Открыть файл</button><input id="ctImportFile" type="file" accept=".json,application/json" hidden><button id="ctExport" type="button">Скачать JSON</button><button id="ctPrompt" type="button">Копировать инструкцию для внешнего ИИ</button></div>
  </details>
 </section>
</div>
<footer class="ct-footer"><div id="ctStatus" role="status" aria-live="polite"></div><div class="ct-actions"><button id="ctValidate" type="button">Проверить модель</button><button id="ctApply" class="primary" type="button">Продолжить в мастере</button></div></footer>`;
document.body.append(ctDialog);
const ctEntry=document.createElement('button');ctEntry.type='button';ctEntry.id='wizConstructor';ctEntry.className='ct-entry primary';ctEntry.textContent='Создать свою предметную область';$('wizAssignment').after(ctEntry);
const ctExpert=document.createElement('button');ctExpert.type='button';ctExpert.id='expertConstructor';ctExpert.textContent='Конструктор предметной области';$('custom').after(ctExpert);
function ctStatus(t,bad=false){$('ctStatus').textContent=t;$('ctStatus').dataset.error=String(bad)}
function ctSetView(view){ctView=view;ctDialog.dataset.view=view;$('ctShowLibrary').setAttribute('aria-pressed',String(view==='library'));$('ctShowSchema').setAttribute('aria-pressed',String(view==='schema'));ctDialog.querySelector('.ct-body').scrollTop=0}
function ctRenderLibrary(){
 const task=$('ctTask').value.trim(),q=$('ctTableSearch').value.trim()||task;
 const sources=ctSources(task);
 $('ctSources').innerHTML=sources.map(x=>'<article class="ct-source"><strong>'+E(projectTopic(x.d))+'</strong><small>'+E(x.d.official?'Исходный PDF №'+x.d.official:x.d.category)+' · '+x.d.tables.length+' таблиц</small><p>'+E(x.d.tables.map(t=>t.label).join(', '))+'</p><button type="button" data-ct-base="'+x.i+'">Взять за основу</button></article>').join('')||'<p class="ct-small">Введите формулировку задачи. Поиск учитывает названия, поля и словарь синонимов.</p>';
 const results=ctSearchTables(q);$('ctTableCount').textContent=results.length+' различных схем таблиц · найдено по словам и синонимам';
 $('ctLibraryResults').innerHTML=results.slice(0,ctLibraryLimit).map(x=>{
  const refs=x.t.fields.filter(f=>f.ref).map(f=>catalog[x.index].tables.find(t=>t.name===f.ref)?.label||f.ref);
  const added=Object.hasOwn(ctDraft.origin,x.index+':'+x.t.name)&&ctDraft.schema.tables.some(t=>t.name===ctDraft.origin[x.index+':'+x.t.name]);
  return '<article class="ct-library-card"><div><strong>'+E(x.t.label)+'</strong><small>'+E(x.source)+' · '+E(x.t.name)+'</small></div><p>'+E(x.t.fields.map(f=>f.label).join(', '))+'</p>'+(refs.length?'<p class="ct-small">С зависимостями: '+E([...new Set(refs)].join(', '))+'</p>':'')+'<button type="button" data-ct-add="'+x.index+'" data-ct-name="'+E(x.t.name)+'" '+(added?'disabled':'')+'>'+(added?'Уже добавлено':'+ Добавить таблицу')+'</button></article>';
 }).join('')||'<p class="ct-small">Нет совпадений. Попробуйте другое слово или добавьте свою таблицу.</p>';
 $('ctMore').hidden=results.length<=ctLibraryLimit;
}
function ctRenderSchema(){
 const d=ctDraft.schema;const openState=new Map([...$('ctTables').querySelectorAll('[data-ct-table-box]')].map(e=>[e.dataset.ctTableName,e.open]));let links=0,fields=0;for(const t of d.tables){fields+=t.fields.length;links+=t.fields.filter(f=>f.ref).length}
 $('ctStats').innerHTML='<span><strong>'+d.tables.length+'</strong> таблиц</span><span><strong>'+fields+'</strong> полей</span><span><strong>'+links+'</strong> связей</span>';
 $('ctOverview').innerHTML=d.tables.map((t,i)=>'<button type="button" data-ct-jump="'+i+'">'+E(t.label)+'</button>').join('');
 $('ctTables').innerHTML=d.tables.map((t,i)=>{
  const tableAttr=' data-ct-table="'+i+'" ';
  return '<details class="ct-table" data-ct-table-box="'+i+'" data-ct-table-name="'+E(t.name)+'" '+(openState.get(t.name)===false?'':'open')+'><summary><strong>'+E(t.label)+'</strong> <code>'+E(t.name)+'</code></summary><div class="ct-table-body"><div class="ct-table-head"><label>Название<input'+tableAttr+'data-ct-key="label" value="'+E(t.label)+'"></label><label>SQL-имя<input'+tableAttr+'data-ct-key="name" value="'+E(t.name)+'"></label><button data-ct-remove-table="'+i+'" type="button">Удалить таблицу</button></div><div class="ct-pk"><code>id</code> · INTEGER PRIMARY KEY (автоматически)</div>'+t.fields.map((f,j)=>{
   const a=tableAttr+'data-ct-field="'+j+'" ';
   return '<div class="ct-field"><label>SQL-имя<input'+a+'data-ct-key="name" value="'+E(f.name)+'"></label><label>Подпись<input'+a+'data-ct-key="label" value="'+E(f.label)+'"></label><label>Тип<select'+a+'data-ct-key="type" '+(f.ref?'disabled':'')+'>'+['text','int','real','date'].map(type=>'<option value="'+type+'" '+(type===f.type?'selected':'')+'>'+type+'</option>').join('')+'</select></label><label>Связь FK<select'+a+'data-ct-key="ref"><option value="">Нет</option>'+d.tables.map(other=>'<option value="'+E(other.name)+'" '+(other.name===f.ref?'selected':'')+'>'+E(other.label)+' · '+E(other.name)+'</option>').join('')+'</select></label><label class="ct-required"><input type="checkbox"'+a+'data-ct-key="required" '+(f.required?'checked':'')+'> Обяз.</label><button type="button" data-ct-remove-field="'+i+':'+j+'" aria-label="Удалить поле '+E(f.label)+'">×</button></div>';
  }).join('')+'<button type="button" data-ct-add-field="'+i+'">+ Добавить поле</button></div></details>';
 }).join('')||'<p class="ct-empty">Добавьте таблицы из библиотеки или создайте свои. Для готового проекта нужно минимум 3 таблицы.</p>';
 $('ctRelationList').innerHTML=d.tables.flatMap(t=>t.fields.filter(f=>f.ref).map(f=>'<div class="ct-relation"><span>'+E(t.label)+' <code>'+E(t.name+'.'+f.name)+'</code></span><span aria-hidden="true">→</span><span>'+E(d.tables.find(x=>x.name===f.ref)?.label||f.ref)+' <code>'+E(f.ref+'.id')+'</code></span></div>')).join('')||'<p class="ct-small">Связей пока нет. Выберите FK у поля, чтобы связать таблицы.</p>';
 $('ctAddTable').disabled=d.tables.length>=20;
 try{ctNormalize(d);$('ctApply').disabled=false;$('ctExport').disabled=false}catch{$('ctApply').disabled=true;$('ctExport').disabled=true}
}
function ctRender(){ $('ctTitle').value=ctDraft.schema.title;$('ctTask').value=ctDraft.task;ctRenderSchema();ctRenderLibrary()}
function ctOpen(source){
 ctOpenSource=source;if(!$('ctTask').value&&source==='wizard'&&$('wizSearch').value.trim())ctDraft.task=$('wizSearch').value.trim().slice(0,1800);
 $('ctUseCurrent').disabled=source==='wizard'&&!wizardDomain();
 ctRender();ctSetView('library');ctStatus('Черновик сохраняется локально. Исходные билеты не изменяются.');
 if(!ctDialog.open)ctDialog.showModal();
}
function ctSafely(fn){try{fn()}catch(e){ctStatus(e.message,true)}}
ctEntry.onclick=()=>ctOpen('wizard');ctExpert.onclick=()=>ctOpen('expert');$('ctClose').onclick=()=>ctDialog.close();ctDialog.addEventListener('cancel',e=>{e.preventDefault();ctDialog.close()});
$('ctShowLibrary').onclick=()=>ctSetView('library');$('ctShowSchema').onclick=()=>ctSetView('schema');
$('ctTask').oninput=()=>{ctDraft.task=$('ctTask').value.slice(0,1800);ctSave();ctLibraryLimit=12;clearTimeout(ctSearchTimer);ctSearchTimer=setTimeout(ctRenderLibrary,220)};
$('ctTableSearch').oninput=()=>{ctLibraryLimit=12;clearTimeout(ctSearchTimer);ctSearchTimer=setTimeout(ctRenderLibrary,180)};
$('ctTitle').oninput=()=>{ctDraft.schema.title=$('ctTitle').value.slice(0,140);ctSave();try{ctNormalize(ctDraft.schema);$('ctApply').disabled=$('ctExport').disabled=false}catch{$('ctApply').disabled=$('ctExport').disabled=true}};
$('ctMore').onclick=()=>{ctLibraryLimit+=20;ctRenderLibrary()};
$('ctUseSearch').onclick=()=>{$('ctTask').value=$('wizSearch').value||$('search').value;$('ctTask').dispatchEvent(new Event('input',{bubbles:true}))};
$('ctUseCurrent').onclick=()=>ctSafely(()=>{const d=ctOpenSource==='wizard'?wizardDomain():current;if(d&&ctBase(d,d.sourceCatalogIndex)){ctRender();ctSetView('schema');ctStatus('Схема скопирована в черновик.')}}); 
$('ctSources').onclick=e=>{const b=e.target.closest('[data-ct-base]');if(!b)return;ctSafely(()=>{const i=+b.dataset.ctBase;if(ctBase(catalog[i],i)){ctRender();ctSetView('schema');ctStatus('Шаблон скопирован. Изменения не затронут оригинал.')}})};
$('ctLibraryResults').onclick=e=>{const b=e.target.closest('[data-ct-add]');if(!b)return;ctSafely(()=>{const r=ctAddFromCatalog(+b.dataset.ctAdd,b.dataset.ctName);ctRenderSchema();ctRenderLibrary();ctStatus(r.added?'Добавлено: '+r.names.join(', ')+(r.reused?' · уже существующие связи сохранены.':''):'Такая таблица уже есть в схеме.');if(matchMedia('(max-width:680px)').matches)ctSetView('schema')})};
$('ctOverview').onclick=e=>{const b=e.target.closest('[data-ct-jump]');if(!b)return;const t=$('ctTables').querySelector('[data-ct-table-box="'+b.dataset.ctJump+'"]');if(t){t.open=true;t.scrollIntoView({block:'start',behavior:'smooth'})}};
$('ctAddTable').onclick=()=>ctSafely(()=>{const d=ctDraft.schema;if(d.tables.length>=20)throw Error('Максимум 20 таблиц');const name=ctUniqueName('table',new Set(d.tables.map(t=>t.name.toLowerCase())));d.tables.push({name,label:'Новая таблица',fields:[{name:'title',label:'Название',type:'text',required:true}]});ctSave();ctRenderSchema();ctStatus('Таблица добавлена. Укажите название и поля.')});
$('ctReset').onclick=()=>{if(!confirm('Очистить черновик конструктора? Текущий проект и каталог сохранятся.'))return;ctDraft={schema:{category:'Своя область',title:'',tables:[]},task:'',origin:{}};$('ctTableSearch').value='';ctLibraryLimit=12;ctSave();ctRender();ctStatus('Пустой черновик готов.')};
$('ctTables').onchange=e=>{
 const el=e.target,k=el.dataset.ctKey;if(!k)return;
 ctSafely(()=>{
  const next=copy(ctDraft.schema),i=+el.dataset.ctTable,t=next.tables[i],isField=el.dataset.ctField!==undefined,f=isField?t.fields[+el.dataset.ctField]:t,old=f[k];
  let value=el.type==='checkbox'?el.checked:el.value;
  if(k==='name')value=ctID(value);if(k==='label')value=ctText(value,140);
  if(k==='ref'){if(value){f.ref=value;f.type='int'}else delete f.ref}
  else f[k]=value;
  if(!isField&&k==='name'&&old!==value)for(const obj of next.tables)for(const field of obj.fields)if(field.ref===old)field.ref=value;
  ctNormalize(next,true);ctDraft.schema=next;
  if(!isField&&k==='name'&&old!==value)for(const key of Object.keys(ctDraft.origin))if(ctDraft.origin[key]===old)ctDraft.origin[key]=value;
  ctSave();ctStatus('Изменения сохранены в черновике.');ctRenderSchema();ctRenderLibrary();
 });
 // Revert invalid input without corrupting the saved draft.
 const t=ctDraft.schema.tables[+el.dataset.ctTable],f=el.dataset.ctField===undefined?t:t?.fields[+el.dataset.ctField];if(el.isConnected&&f&&k!=='required')el.value=f[k]??'';
};
$('ctTables').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;ctSafely(()=>{
  const d=ctDraft.schema;
  if(b.dataset.ctAddField!==undefined){const t=d.tables[+b.dataset.ctAddField];if(t.fields.length>=20)throw Error('Максимум 20 полей');const n=ctUniqueName('field',new Set(['id',...t.fields.map(f=>f.name.toLowerCase())]));t.fields.push({name:n,label:'Новое поле',type:'text',required:true})}
  else if(b.dataset.ctRemoveField){const [i,j]=b.dataset.ctRemoveField.split(':').map(Number);d.tables[i].fields.splice(j,1)}
  else if(b.dataset.ctRemoveTable!==undefined){const i=+b.dataset.ctRemoveTable,t=d.tables[i];if(d.tables.some((x,j)=>j!==i&&x.fields.some(f=>f.ref===t.name)))throw Error('Сначала удалите или измените внешние ключи, ссылающиеся на '+t.label+'.');d.tables.splice(i,1);for(const key of Object.keys(ctDraft.origin))if(ctDraft.origin[key]===t.name)delete ctDraft.origin[key]}
  else return;
  ctSave();ctRenderSchema();ctRenderLibrary();ctStatus('Черновик обновлён.');
 });
};
function ctImport(raw){const source=raw?.current||raw?.schema||raw,d=ctNormalize(source,true);if(ctDraft.schema.tables.length&&!confirm('Заменить текущий черновик импортированной схемой?'))return;ctDraft.schema=d;ctDraft.origin={};if(typeof source.assignment==='string')ctDraft.task=source.assignment.slice(0,1800);ctSave();ctRender();ctSetView('schema');ctStatus('Импортировано '+d.tables.length+' таблиц. Проверьте связи и подписи.')}
function ctParseResponse(text){
 const raw=String(text).trim().replace(/^\uFEFF/,'');try{return JSON.parse(raw)}catch{}
 const blocks=[...raw.matchAll(/```(?:json)?[ \t]*\r?\n([\s\S]*?)\r?\n?```/gi)];
 const parsed=blocks.flatMap(m=>{try{const obj=JSON.parse(m[1].trim());if(obj&&typeof obj==='object'&&Array.isArray((obj.current||obj.schema||obj).tables))return [obj]}catch{}return []});
 if(parsed.length!==1)throw Error('Нужен один валидный JSON-объект или один JSON-блок со схемой. Уберите лишние варианты.');
 return parsed[0];
}
$('ctImport').onclick=()=>ctSafely(()=>ctImport(ctParseResponse($('ctImportText').value)));
$('ctImportFileButton').onclick=()=>$('ctImportFile').click();
$('ctImportFile').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>1000000)throw Error('JSON больше 1 МБ');ctImport(ctParseResponse(await f.text()))}catch(err){ctStatus(err.message,true)}finally{e.target.value=''}};
$('ctExport').onclick=()=>ctSafely(()=>download('pegas-schema.json',J({...ctNormalize(ctDraft.schema),...(ctDraft.task?{assignment:ctDraft.task}:{})},null,2),'application/json'));
$('ctPrompt').onclick=()=>copyUltimate('Спроектируй учебную структуру SQLite по задаче ниже. Ответ только JSON вида {"title":"Название","tables":[{"name":"english_table","label":"Название","fields":[{"name":"english_field","label":"Поле","type":"text","required":true},{"name":"parent_id","label":"Связь","type":"int","required":true,"ref":"parent_table"}]}]}. 3–20 таблиц. Не включай id: Pegas создаст его автоматически. Типы text,int,real,date. FK только int, ref — существующая таблица. Не создавай циклов. Проверь названия и связи. Задача: '+ctDraft.task);
$('ctValidate').onclick=()=>ctSafely(()=>{const d=ctNormalize(ctDraft.schema);ctStatus('Проверено: '+d.tables.length+' таблиц, корректные имена, типы и внешние ключи. Схема готова к сборке.');});
$('ctApply').onclick=()=>ctSafely(()=>{
 const d=ctNormalize(ctDraft.schema);
 // Store constructor content independently; do not modify any catalog entry.
 ctSave();ctDialog.close();if(!wizardIsOpen())setWizardMode(true);
 current=copy(d);if(ctDraft.task.trim())current.assignment=ctDraft.task.trim();wizSelection=-1;wizDirty=true;editorError='';selectedData=0;persist();list();render();wizardRender();saveWizard();guideSetStep(1);notify('Своя предметная область выбрана.');
});
ctRender();
