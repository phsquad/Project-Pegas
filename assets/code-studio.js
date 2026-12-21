/* Complete, independently copyable source files for the currently selected project. */
function extendedQueries(){
 const out=['-- Расширенные запросы SQLite. Выполнять после schema.sql или на готовой database.sqlite.','-- Скрипт только читает данные. DBeaver: Alt+X — весь скрипт; Ctrl+Enter — один запрос.','PRAGMA foreign_keys = ON;'];
 for(const t of current.tables){
  const n=qt(t.name), label=String(t.label).replace(/[\r\n]/g,' ');
  out.push('-- '+label,
   'SELECT * FROM '+n+';',
   'SELECT * FROM '+n+' WHERE "id" = 1;',
   'SELECT * FROM '+n+' ORDER BY "id" DESC LIMIT 10;',
   'SELECT COUNT(*) AS "Количество" FROM '+n+';',
   'PRAGMA table_info('+n+');');
  const text=t.fields.find(f=>f.type==='text'&&!f.ref);
  if(text)out.push('SELECT * FROM '+n+' WHERE '+qt(text.name)+" LIKE '%"+String(value(text,0,t)).slice(0,12).replace(/'/g,"''")+"%';");
  const numeric=t.fields.filter(f=>!f.ref&&['int','real'].includes(f.type));
  for(const f of numeric){const q=qt(f.name);out.push('SELECT MIN('+q+') AS "Минимум", MAX('+q+') AS "Максимум", AVG('+q+') AS "Среднее", SUM('+q+') AS "Сумма" FROM '+n+';')}
 }
 for(const r of relations()){
  const a=qt(r.to),b=qt(r.from),fk=qt(r.field);
  out.push('-- Связь '+r.to+'.'+r.field+' → '+r.from,
   'SELECT a.*, b.* FROM '+a+' AS a JOIN '+b+' AS b ON a.'+fk+' = b."id";',
   'SELECT b."id", COUNT(a."id") AS "Количество связанных записей" FROM '+b+' AS b LEFT JOIN '+a+' AS a ON a.'+fk+' = b."id" GROUP BY b."id" ORDER BY b."id";');
 }
 out.push('PRAGMA integrity_check;','SELECT COUNT(*) AS "Нарушений внешних ключей" FROM pragma_foreign_key_check;');
 return out.join('\n\n')+'\n'
}
function fullSQLiteScript(){return dbeaverSetup()+'\n-- Расширенные запросы для проверки\n'+extendedQueries()+'\n'+verifySQLite()}
function crudPractice(){
 const out=['-- Учебная демонстрация CRUD на КОПИИ базы SQLite.','-- Никакие изменения не сохраняются при успешном выполнении всего скрипта.','-- Если таблица пустая, демонстрация копирования записи ничего не добавит.','-- При ошибке выполните ROLLBACK TO pm11_demo; RELEASE pm11_demo;','PRAGMA foreign_keys = ON;','SAVEPOINT pm11_demo;','CREATE TEMP TABLE "__pm11_demo_id" ("id" INTEGER PRIMARY KEY);'];
 for(const t of current.tables){
  const n=qt(t.name),fields=t.fields.map(f=>qt(f.name)),f=t.fields.find(f=>!f.ref)||t.fields[0];
  out.push('-- '+String(t.label).replace(/[\r\n]/g,' '),'DELETE FROM temp."__pm11_demo_id";','INSERT INTO temp."__pm11_demo_id" SELECT COALESCE(MAX("id"),0)+1 FROM '+n+';',
  'INSERT INTO '+n+' ("id", '+fields.join(', ')+') SELECT (SELECT "id" FROM temp."__pm11_demo_id"), '+fields.join(', ')+' FROM '+n+' ORDER BY "id" LIMIT 1;',
  'SELECT * FROM '+n+' WHERE "id" = (SELECT "id" FROM temp."__pm11_demo_id");');
  if(f)out.push('UPDATE '+n+' SET '+qt(f.name)+' = '+(f.type==='text'&&!f.ref?sqlValue('Учебное изменение'):qt(f.name))+' WHERE "id" = (SELECT "id" FROM temp."__pm11_demo_id");');
  out.push('DELETE FROM '+n+' WHERE "id" = (SELECT "id" FROM temp."__pm11_demo_id");');
 }
 out.push('ROLLBACK TO pm11_demo;','RELEASE pm11_demo;','PRAGMA foreign_key_check;');
 return out.join('\n\n')+'\n'
}
const studioFiles=[
 {id:'full',name:'full_sql.sql',label:'DBeaver · SQL целиком',lang:'sql',info:'SQLite: вставьте весь файл, снимите выделение, Alt+X или SQL Editor → Execute SQL Script. Затем Refresh / F5. Можно повторять без дублей.',read:fullSQLiteScript},
 {id:'setup',name:'dbeaver_setup.sql',label:'DBeaver · создать все таблицы',lang:'sql',info:'Отдельная база SQLite, Auto-commit, Alt+X. После выполнения обновите Tables (F5).',read:dbeaverSetup},
 {id:'verify',name:'verify.sql',label:'DBeaver · проверить таблицы',lang:'sql',info:'Показывает путь файла, имена таблиц, нарушения связей и количество строк. Последний запрос можно выполнить Ctrl+Enter.',read:verifySQLite},
 {id:'schema',name:'schema.sql',label:'SQLite · схема для Python / CLI',lang:'sql',info:'Для Python/SQLite CLI; содержит транзакцию. Для DBeaver выберите отдельный файл создания таблиц.',read:sql},
 {id:'queries',name:'queries_full.sql',label:'SQL · все запросы проверки',lang:'sql',info:'SELECT, фильтры, сортировки, агрегаты, JOIN, диагностика. Для существующей базы.',read:extendedQueries},
 {id:'crud',name:'crud_demo.sql',label:'SQL · демонстрация CRUD',lang:'sql',info:'Учебные INSERT, SELECT, UPDATE, DELETE с откатом. Запускайте на копии базы целиком.',read:crudPractice},
 {id:'tk',name:'app_tkinter.py',label:'Python · Tkinter',lang:'python',info:'Сохраните .py рядом с database.sqlite или schema.sql. Запуск: python app_tkinter.py.',read:()=>python('tk')},
 {id:'qt',name:'app_pyqt6.py',label:'Python · PyQt6',lang:'python',info:'Сохраните .py рядом с базой. Установите PyQt6 и запустите приложение.',read:()=>python('qt')},
 {id:'deps',name:'requirements.txt',label:'Python · зависимости',lang:'text',info:'Установка из файла: python -m pip install -r requirements.txt',read:()=>'PyQt6\n'},
 {id:'launch',name:'launch.txt',label:'Команды запуска',lang:'text',info:'Выберите одну из двух библиотек GUI. Команды запускайте в терминале папки проекта.',read:()=> '# Tkinter\npython app_tkinter.py\n\n# PyQt6\npython -m pip install PyQt6\npython app_pyqt6.py\n'},
 {id:'readme',name:'README.txt',label:'Инструкция проекта',lang:'text',info:'Запуск, DBeaver, схема и проверка приложения.',read:readme},
 {id:'json',name:'project.json',label:'JSON · структура и настройки',lang:'text',info:'Сохраните для переноса настроек между браузерами.',read:()=>J({current,settings:cfg()},null,2)}
];
const studioDialog=document.createElement('dialog');studioDialog.id='codeStudio';studioDialog.setAttribute('aria-labelledby','studioTitle');
studioDialog.innerHTML=`
<header class="studio-head"><div class="studio-title-block"><h1 id="studioTitle">Код проекта</h1><p id="studioProject"></p></div><div class="studio-head-actions"><button type="button" id="studioCatalog">Каталог</button><button type="button" id="studioSettings" aria-label="Настройки интерфейса">Настройки</button><button type="button" id="studioClose" aria-label="Закрыть панель кода">← Назад</button></div></header>
<div class="studio-controls"><label class="studio-file-select"><span>Файл</span><select id="studioFile" aria-label="Выберите исходный файл">${studioFiles.map(f=>'<option value="'+f.id+'">'+E(f.label)+'</option>').join('')}</select></label>
<div class="studio-copy-actions"><button class="primary" id="studioCopy">Копировать целиком</button><button id="studioDownload">Скачать файл</button><button id="studioWrap" aria-pressed="false">Перенос</button><button id="studioFind" aria-expanded="false">Найти</button></div>
<div class="studio-meta"><span id="studioInfo"></span><span id="studioShortInfo"></span><span id="studioCount"></span></div></div>
<div id="studioFindBar" class="studio-find-bar" hidden><input id="studioFindInput" type="search" placeholder="Поиск в коде" aria-label="Поиск в коде"><span id="studioFindCount" role="status">0 / 0</span><button id="studioFindPrev" aria-label="Предыдущее совпадение">↑</button><button id="studioFindNext" aria-label="Следующее совпадение">↓</button><button id="studioFindClose" aria-label="Закрыть поиск">✕</button></div>
<div class="studio-preview"><pre id="studioCode" class="code studio-code" tabindex="0" aria-label="Просмотр исходного кода"></pre></div>
<footer class="studio-footer"><span id="studioStatus" role="status">Готово</span><div class="studio-extra"><button id="studioSelect" aria-label="Выделить весь код">Выделить</button><button id="studioFragment" aria-label="Копировать выделенный фрагмент">Фрагмент</button><button id="studioDb">SQLite ↓</button><button id="studioZip">ZIP ↓</button></div></footer>`;
document.body.append(studioDialog);
let studioOpenMode='manual';
let studioSelected=ultimateRead('studio-file','full'),studioRaw='',studioPreviousFocus=null,studioScroll=0,studioOverflow='',studioLineWrap=ultimateRead('studio-wrap',innerWidth<=720);
function studioIsOpen(){return studioDialog.open}
function activeStudioFile(){return studioFiles.find(f=>f.id===studioSelected)||studioFiles[0]}
function renderStudio(){
 const f=activeStudioFile();studioSelected=f.id;$('studioFile').value=f.id;
 $('studioProject').textContent=current.title+' · '+f.name;
 $('studioInfo').textContent=f.info;$('studioShortInfo').textContent=({full:'Alt+X · Refresh / F5',setup:'Alt+X · Refresh / F5',verify:'Проверка · Ctrl+Enter',schema:'Python / SQLite CLI',queries:'Готовая БД · Alt+X',crud:'На копии БД · откат',tk:'Файл рядом с БД',qt:'PyQt6 · файл рядом с БД'})[f.id]||f.name;$('studioShortInfo').title=f.info;
 try{studioRaw=f.read();$('studioCopy').disabled=false;$('studioDownload').disabled=false;studioStatus('Готово')}catch(e){studioRaw='';$('studioCopy').disabled=true;$('studioDownload').disabled=true;studioStatus('Не удалось создать файл: '+e.message)}
 const pre=$('studioCode');pre.textContent=studioRaw;pre.dataset.language=f.lang;pre.dataset.ultimateEnhanced='1';highlightCode(pre);pre.scrollTop=0;pre.scrollLeft=0; if(typeof refreshStudioFind==='function')refreshStudioFind();if(typeof studioSelectedFragment!=='undefined')studioSelectedFragment='';
 $('studioCount').textContent=studioRaw.split('\n').length+' строк · '+new TextEncoder().encode(studioRaw).length+' байт';
 pre.classList.toggle('studio-wrap',studioLineWrap);$('studioWrap').setAttribute('aria-pressed',String(studioLineWrap));if(typeof refreshPegasGutter==='function')requestAnimationFrame(refreshPegasGutter);
}
function studioStatus(s){$('studioStatus').textContent=s}
function openStudio(id,mode='manual'){
 if(studioIsOpen())return;
 studioOpenMode=mode;studioDialog.dataset.openMode=mode;
 if(id&&studioFiles.some(f=>f.id===id))studioSelected=id;
 studioPreviousFocus=document.activeElement;studioScroll=window.scrollY;studioOverflow=document.body.style.overflow;
 studioDialog.showModal();document.body.style.overflow='hidden';renderStudio();$('studioFile').focus({preventScroll:true})
}
function closeStudio(reason='manual'){
 if(!studioIsOpen())return;const mode=studioOpenMode;studioDialog.close();document.body.style.overflow=studioOverflow;
 studioPreviousFocus?.focus?.({preventScroll:true});window.scrollTo({top:studioScroll,behavior:'instant'});studioOpenMode='manual';delete studioDialog.dataset.openMode;document.dispatchEvent(new CustomEvent('pm11-studio-closed',{detail:{reason:reason==='auto'?'auto':'manual',mode}}))
}
async function studioCopy(){
 if(!studioRaw)return;
 try{await navigator.clipboard.writeText(studioRaw);studioStatus('Скопирован весь файл: '+activeStudioFile().name);if(typeof flashStudioCopy==='function')flashStudioCopy();return}catch{}
 const t=document.createElement('textarea');t.value=studioRaw;t.style.cssText='position:fixed;left:8px;top:8px;width:1px;height:1px;opacity:0';studioDialog.append(t);t.select();try{studioStatus(document.execCommand('copy')?'Скопирован весь файл: '+activeStudioFile().name:'Копирование недоступно. Используйте «Выделить весь код».')}catch{studioStatus('Копирование недоступно. Используйте «Выделить весь код».')}finally{t.remove()}
}
$('studioFile').onchange=e=>{studioSelected=e.target.value;ultimateWrite('studio-file',studioSelected);renderStudio()};
$('studioCopy').onclick=studioCopy;$('studioClose').onclick=closeStudio;$('studioSettings').onclick=openSettings;
$('studioDownload').onclick=()=>{if(studioRaw){download(activeStudioFile().name,studioRaw,'text/plain;charset=utf-8');studioStatus('Файл готов: '+activeStudioFile().name)}};
$('studioWrap').onclick=()=>{studioLineWrap=!studioLineWrap;ultimateWrite('studio-wrap',studioLineWrap);$('studioCode').classList.toggle('studio-wrap',studioLineWrap);$('studioWrap').setAttribute('aria-pressed',String(studioLineWrap))};
$('studioSelect').onclick=()=>{const r=document.createRange();r.selectNodeContents($('studioCode'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);studioStatus('Весь код выделен. Нажмите Ctrl+C.')};
$('studioDb').onclick=()=>{try{download('database.sqlite',sqlite());studioStatus('База готова')}catch(e){studioStatus(e.message)}};
$('studioZip').onclick=async()=>{try{if(typeof ensureEvidence==='function')await ensureEvidence();download('pegas-project-'+($('ticket').value||'practice')+'.zip',pack());studioStatus('Архив готов')}catch(e){studioStatus(e.message)}};
studioDialog.addEventListener('cancel',e=>{e.preventDefault();closeStudio()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-open-studio]');if(!b)return;e.stopImmediatePropagation();openStudio(b.dataset.openStudio||undefined)},true);
$('squareCatalog').onclick=()=>{if(document.body.classList.contains('compact'))$('ultimateCompact').click();document.querySelector('.workspace aside').scrollIntoView({block:'start'});$('search').focus({preventScroll:true})};
