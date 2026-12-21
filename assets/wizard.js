/* Guided project configuration. Existing expert UI stays available. */
const wizard=document.createElement('section');wizard.id='projectWizard';wizard.className='wizard';wizard.setAttribute('aria-labelledby','wizardTitle');
wizard.innerHTML=`
<header class="wizard-title"><div><h1 id="wizardTitle">Собрать учебный проект</h1><p>Найдите предметную область по формулировке задания, настройте проект и скачайте комплект.</p></div><button id="wizardExpert">Открыть экспертный режим</button></header>
<div class="wizard-grid">
 <section class="wizard-card"><h2>1. Предметная область</h2><label>Поиск по заданию<input id="wizSearch" type="search" autocomplete="off" placeholder="Например: аренда, клиенты, IP-адрес"></label><div id="wizSelected" class="wiz-selected" role="status">Выберите подходящий вариант.</div><div id="wizResults" class="wiz-results"></div><button id="wizMore" hidden>Показать ещё</button><details id="wizAssignment" hidden><summary>Посмотреть условия и таблицы</summary><div id="wizAssignmentText"></div></details><p class="wiz-note">Номер шаблона не является номером вашего билета. Сверьте поля со своим заданием.</p></section>
 <section class="wizard-card"><h2>2. Данные для отчёта</h2><div class="wiz-fields"><label class="wide">ФИО<input id="wiz_student" placeholder="Фамилия Имя Отчество" autocomplete="off"></label><label>Группа<input id="wiz_group" placeholder="ИС-41"></label><label>Фактический № билета<input id="wiz_ticket" type="number" min="1" placeholder="Если известен"></label><label class="wide">Учебное заведение<input id="wiz_college"></label><label>Преподаватель<input id="wiz_teacher"></label><label>Год<input id="wiz_year" type="number" min="1900" max="2099"></label><label class="wide">Дополнительные условия<textarea id="wiz_notes" rows="2" placeholder="Перечислите отличия от шаблона"></textarea></label></div></section>
 <section class="wizard-card"><h2>3. Демонстрационные данные</h2><div class="wiz-fields"><label>Записей в таблице<select id="wiz_rows"><option>0</option><option>3</option><option>5</option><option>10</option><option>20</option></select></label><label>Период<select id="wiz_dataPeriod"><option value="90">90 дней</option><option value="365">Год</option><option value="1095">3 года</option></select></label><label class="wide">Стиль<select id="wiz_dataProfile"><option value="realistic">Разнообразные учебные</option><option value="short">Короткие подписи</option><option value="technical">Технические коды</option></select></label><label class="wide">Ключ воспроизводимости<div class="wiz-inline"><input id="wiz_dataSeed" autocomplete="off"><button id="wizRandomSeed">Новые данные</button></div></label></div><p class="wiz-note">Один ключ сохраняет согласованность SQL, SQLite и CSV. Измените его, чтобы получить другой набор.</p></section>
 <section class="wizard-card"><h2>4. Оформление программы</h2><div class="wiz-fields"><label>Основное приложение<select id="wiz_framework"><option value="qt">PyQt6</option><option value="tk">Tkinter</option></select></label><label>Вход<select id="wiz_security"><option value="roles">Учебные роли</option><option value="open">Без входа</option></select></label><label>Цветовая тема<select id="wiz_appTheme"><option value="auto">Автоматически</option><option value="navy">Синий — классика</option><option value="teal">Бирюзовый</option><option value="violet">Фиолетовый</option><option value="forest">Лесной</option><option value="amber">Янтарный</option><option value="slate">Сланцевый</option><option value="rose">Пыльная роза</option><option value="burgundy">Бордовый</option><option value="ocean">Океан</option><option value="mint">Мятный</option><option value="indigo">Индиго</option><option value="copper">Медный</option><option value="olive">Оливковый</option><option value="paper">Бумага / графит</option><option value="lavender">Лаванда</option><option value="dark">Тёмный / синий</option><option value="graphite">Тёмный / графит</option><option value="midnight">Полночный</option><option value="darkteal">Тёмный / бирюза</option><option value="darkviolet">Тёмный / фиолет</option><option value="darkforest">Тёмный / хвоя</option><option value="darkwine">Тёмный / гранат</option><option value="darkamber">Тёмный / бронза</option><option value="contrast">Высокий контраст</option></select><span class="palette-swatches" id="wiz_paletteSwatches"></span></label><label>Компоновка<select id="wiz_appLayout"><option value="auto">Автоматически</option><option value="toolbar">Панель сверху</option><option value="sidebar">Боковая панель</option><option value="stacked">Две строки управления</option></select></label></div><label class="export-form">Формат базы в ZIP<select id="wiz_dbFormat"><option value="both">SQLite .db + SQL (полный комплект)</option><option value="db">Только готовая SQLite .db</option><option value="sql">Только SQL-скрипты</option><option value="py">Без файлов БД и SQL (встроенное восстановление)</option></select><small id="wiz_formatInfo"></small></label><div class="wiz-inline export-quick"><button id="wizSingleDB" type="button">Скачать только .db</button><button id="wizSingleSQL" type="button">Скачать только .sql</button></div><label class="export-form">Операционная система<select id="wiz_targetOS"><option value="mint">Linux Mint (рекомендуется)</option><option value="windows">Windows</option><option value="mac">macOS</option></select></label><input id="wiz_appFeatures" type="hidden" value=""><section id="wizardFeatureList" class="app-feature-list"></section><div id="wizPreview" class="wiz-preview" aria-label="Схематический предпросмотр"></div><p class="wiz-note">Предпросмотр условный. Реальные виджеты зависят от ОС и GUI-библиотеки.</p></section>
</div><section class="wizard-finish"><div><strong id="wizSummary">Выберите предметную область</strong><small id="wizPackageInfo">ZIP: обе Python-версии, CSV, DOCX и настройки.</small><a class="evidence-tool" href="./reference/python-practice.html" target="_blank" rel="noopener">Дополнительный тренажёр программирования</a><p id="wizStatus" role="status"></p></div><div class="actions"><button id="wizEvidence">Отчёт и скриншоты</button><button id="wizToExpert">Применить и открыть редактор</button><button class="primary" id="wizDownload">Скачать готовый ZIP</button></div></section>`;
document.querySelector('.workspace').before(wizard);
const wizardKeys=inputs;
let wizSelection=null,wizLimit=8,wizDirty=false;
function wizardIsOpen(){return document.body.classList.contains('wizard-mode')}
function wizardDraft(){return {values:Object.fromEntries(wizardKeys.map(k=>[k,$('wiz_'+k).value])),selection:wizSelection,dirty:wizDirty,query:$('wizSearch').value}}
function saveWizard(){try{ultimateWrite('wizard-draft',wizardDraft())}catch{}}
function wizardDomain(){return wizSelection===-1?current:Number.isInteger(wizSelection)?catalog[wizSelection]:null}
function wizardSync(){
 for(const k of wizardKeys)$('wiz_'+k).value=$(k).value;
 wizSelection=Number.isInteger(current.sourceCatalogIndex)?current.sourceCatalogIndex:catalog.findIndex(d=>d.title===current.title);if(wizSelection<0)wizSelection=-1;
 $('wizSearch').value='';wizLimit=8;wizardRender();
}
function wizardRestore(){
 const draft=ultimateRead('wizard-draft',null);
 if(draft?.values){wizDirty=!!draft.dirty;for(const k of wizardKeys)$('wiz_'+k).value=draft.values[k]??$(k).value;wizSelection=Number.isInteger(draft.selection)?draft.selection:null;$('wizSearch').value=draft.query||'';}
 else{for(const k of wizardKeys)$('wiz_'+k).value=$(k).value; if(!ultimateRead('wizard-ever',false))$('wiz_ticket').value='';wizSelection=null}
 if(!$('wiz_dataSeed').value)$('wiz_dataSeed').value=newProjectSeed();
 wizardRender();
}
function wizardPreview(){
 const domain=wizardDomain(),d=designConfig($('wiz_appTheme').value,$('wiz_appLayout').value,$('wiz_dataSeed').value,domain?projectTopic(domain):'Проект'),[bg,panel,ink,accent,soft,alt]=d.colors,el=$('wizPreview');
 Object.assign(el.style,{'--preview-bg':bg,'--preview-panel':panel,'--preview-ink':ink,'--preview-accent':accent,'--preview-soft':soft,'--preview-alt':alt});
 for(const [k,v] of Object.entries({'--preview-bg':bg,'--preview-panel':panel,'--preview-ink':ink,'--preview-accent':accent,'--preview-soft':soft,'--preview-alt':alt}))el.style.setProperty(k,v);
 el.dataset.layout=d.layout;el.innerHTML='<header>'+E(domain?projectTopic(domain):'Приложение')+'</header><div class="wiz-preview-body"><div class="wiz-preview-nav"><span>'+E(domain?.tables[0]?.label||'Таблица')+'</span><span>Поиск</span><span>Добавить</span><span>Изменить</span></div><div class="wiz-preview-table"><div>ID　Название　　Статус</div><div>1　Демо-запись　✓</div><div>2　Демо-запись　✓</div></div></div>';
 $('wizSummary').textContent=domain?projectTopic(domain)+' · '+$('wiz_rows').value+' записей на таблицу · '+($('wiz_framework').value==='qt'?'PyQt6':'Tkinter'):'Выберите предметную область';
 $('wizDownload').disabled=$('wizToExpert').disabled=$('wizEvidence').disabled=!domain;
}
function wizardRender(){
 const q=$('wizSearch').value.trim(),found=ticketNumber(q)?findDomains(q):uniqueTicketResults(findDomains(q)),shown=found.slice(0,wizLimit),domain=wizardDomain();
 $('wizResults').innerHTML=shown.map(x=>'<button type="button" class="wiz-result '+(wizSelection===x.i?'chosen':'')+'" data-wiz-choose="'+x.i+'"><strong>'+highlight(projectTopic(x.d),q)+'</strong><small>'+E(x.d.official?'Исходный PDF №'+x.d.official:x.d.category)+' · '+E(x.d.tables.map(t=>t.label).join(', '))+'</small></button>').join('')||'<p class="muted">Нет совпадений. Попробуйте другое слово или создайте свою область в экспертном режиме.</p>';
 $('wizMore').hidden=found.length<=wizLimit;$('wizMore').textContent='Показать ещё ('+Math.max(0,found.length-wizLimit)+')';
 $('wizSelected').textContent=domain?'Выбрано: '+projectTopic(domain):'Выберите подходящий вариант.';
 $('wizAssignment').hidden=!domain;$('wizAssignmentText').textContent=domain?(domain.assignment||domain.tables.map(t=>t.label+': '+t.fields.map(f=>f.label).join(', ')).join('\n')):'';
 wizardPreview();
}
function setWizardMode(on){
 if(on&&!wizardIsOpen()){if(wizDirty)wizardRestore();else if(ultimateRead('wizard-ever',false))wizardSync();else wizardRestore()}
 document.body.classList.toggle('wizard-mode',on);wizard.hidden=!on;$('wizardMode').setAttribute('aria-pressed',String(on));$('expertMode').setAttribute('aria-pressed',String(!on));ultimateWrite('project-mode',on?'wizard':'expert');
 if(on)ultimateWrite('wizard-ever',true);window.scrollTo(0,0);
}
function wizardApply(){
 const d=wizardDomain();if(!d)throw Error('Выберите предметную область.');
 const form=wizardDraft().values;if(form.ticket&&(!/^\d+$/.test(form.ticket)||+form.ticket<1))throw Error('Укажите корректный номер или оставьте поле пустым.');
 if(!form.dataSeed.trim())form.dataSeed=newProjectSeed();
 if(!form.year||+form.year<1900||+form.year>2099)throw Error('Укажите год от 1900 до 2099.');
 validate(d);if(wizSelection!==-1&&current.sourceCatalogIndex!==wizSelection)current=selectCatalogProject(wizSelection);else if(wizSelection!==-1&&current.title===d.title)current=selectCatalogProject(wizSelection);
 for(const k of wizardKeys)$(k).value=form[k];$('wiz_dataSeed').value=form.dataSeed;
 editorError='';persist();list();render();wizDirty=false;saveWizard();
}
$('wizSearch').oninput=()=>{wizLimit=8;wizardRender();saveWizard()};
$('wizSearch').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('wizResults').querySelector('[data-wiz-choose]')?.click()}};
$('wizResults').onclick=e=>{const b=e.target.closest('[data-wiz-choose]');if(!b)return;wizSelection=+b.dataset.wizChoose;wizDirty=true;wizardRender();saveWizard()};
$('wizMore').onclick=()=>{wizLimit+=16;wizardRender()};
for(const k of wizardKeys)$('wiz_'+k).addEventListener('input',()=>{wizDirty=true;wizardPreview();saveWizard()});
$('wizRandomSeed').onclick=()=>{$('wiz_dataSeed').value=newProjectSeed();wizDirty=true;wizardPreview();saveWizard()};
$('wizDownload').onclick=async()=>{try{wizardApply();await ensureEvidence();download('pegas-project-'+($('ticket').value||'practice')+'.zip',pack(),'application/zip');$('wizStatus').textContent='ZIP собран. Распакуйте его и следуйте README.txt.'}catch(e){$('wizStatus').textContent=e.message}};
$('wizEvidence').onclick=async()=>{try{wizardApply();await openEvidencePanel()}catch(e){$('wizStatus').textContent=e.message}};
$('wizToExpert').onclick=()=>{try{wizardApply();setWizardMode(false)}catch(e){$('wizStatus').textContent=e.message}};
$('wizardMode').onclick=()=>setWizardMode(true);$('expertMode').onclick=$('wizardExpert').onclick=()=>setWizardMode(false);
wizardRestore();document.body.classList.toggle('wizard-mode',ultimateRead('project-mode','wizard')==='wizard');wizard.hidden=!wizardIsOpen();$('wizardMode').setAttribute('aria-pressed',String(wizardIsOpen()));$('expertMode').setAttribute('aria-pressed',String(!wizardIsOpen()));if(wizardIsOpen())ultimateWrite('wizard-ever',true);
