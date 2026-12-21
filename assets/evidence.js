/* Authentic report evidence: browser-local uploads, no image generation or external transfer. */
const evidenceSlots=[
 {id:'erd',title:'ER-диаграмма',required:true,how:'DBeaver: раскройте SQLite → Tables; выберите таблицы/схему → ER Diagram. Покажите все сущности, PK, FK и линии связей.',check:'Видны названия таблиц, ключи и связи 1:N.'},
 {id:'script',title:'Создание базы / SQL-скрипт',required:false,how:'Если используете SQL, выполните скрипт через Alt+X и покажите результат. Если открыли готовую .db, покажите подключение SQLite и список таблиц; исполнять скрипт повторно не нужно.',check:'Видны активное подключение и результат создания или открытия базы.'},
 {id:'data',title:'Данные таблицы',required:true,how:'Обновите Tables (F5), раскройте нужную таблицу, откройте вкладку Данные. Покажите заголовки столбцов, ID и реальные тестовые строки.',check:'Видна таблица с данными, а не только число записей.',query:()=> 'SELECT * FROM '+qt(current.tables[0].name)+' ORDER BY "id";'},
 {id:'select',title:'Проверочный запрос',required:true,how:'Выполните SELECT / JOIN через Ctrl+Enter. Захватите текст запроса и его результат в одном кадре.',check:'Видны запрос, результат и связанные данные.',query:()=>{const r=relations()[0];return r?'SELECT a.*, b.* FROM '+qt(r.to)+' a JOIN '+qt(r.from)+' b ON a.'+qt(r.field)+' = b."id";':'SELECT COUNT(*) AS "Записей" FROM '+qt(current.tables[0].name)+';'}},
 {id:'integrity',title:'Проверка целостности и связей',required:false,how:'Запустите PRAGMA integrity_check; и запрос количества нарушений FK. Снимите результат. Ноль нарушений — нормальный результат.',check:'Целостность ok, количество нарушений 0.',query:()=> 'SELECT (SELECT integrity_check FROM pragma_integrity_check LIMIT 1) AS "Целостность", (SELECT COUNT(*) FROM pragma_foreign_key_check) AS "Нарушений FK";'},
 {id:'gui',title:'Работа приложения',required:false,how:'Запустите своё Tkinter/PyQt6 приложение, откройте таблицу, покажите данные и элементы управления. Не используйте веб-предпросмотр вместо нативного запуска.',check:'Видно открытое приложение и данные из вашей БД.'},
 {id:'protection',title:'Проверка защиты / ролей',required:false,how:'Проверьте обязательные поля, некорректный ввод или роль наблюдателя; покажите фактическое предупреждение либо недоступную операцию. Не раскрывайте пароли.',check:'Видна проверка ограничения и реакция программы.'}
];
const evidenceDialog=document.createElement('dialog');evidenceDialog.id='evidenceDialog';
evidenceDialog.setAttribute('aria-labelledby','evidenceTitle');evidenceDialog.innerHTML='<header class="evidence-head"><div><h2 id="evidenceTitle">Отчёт · реальные скриншоты</h2><p id="evidenceProject"></p></div><button id="evidenceClose">Назад</button></header><div class="evidence-scroll"><p class="evidence-banner">Сделайте собственные скриншоты: Win + Shift + S → выберите окно → Ctrl + V в карточку. Можно загрузить PNG, JPEG, WebP или перетащить файл. Изображения остаются в вашем браузере и включаются в DOCX.</p><div id="evidenceProgress" role="status"></div><div id="evidenceSlots"></div><label class="ev-sql-option"><input id="evidenceIncludeSQL" type="checkbox"> Включить SQL-скрипт в приложение отчёта</label><p id="evidenceStatus" role="status"></p></div><footer><button id="evidenceDocx" class="primary">Скачать DOCX</button><button id="evidenceZip">Скачать проект ZIP</button></footer>';
document.body.append(evidenceDialog);
let evidenceKey='',evidenceData={},evidencePending=null,evidenceActive=null,evidenceDbPromise=null,evidenceMemory=new Map(),evidenceBusy=0,evidenceStored=true;
function evidenceIsOpen(){return evidenceDialog.open}
function projectEvidenceKey(){const c=cfg();return JSON.stringify([current.title,current.tables,c.student,c.ticket,c.dataSeed,c.rows,c.dataProfile,c.dataPeriod,c.year,c.appTheme,c.appLayout,c.appFeatures,c.framework,c.security])}
function evidenceDB(){if(!evidenceDbPromise)evidenceDbPromise=new Promise((resolve,reject)=>{try{const r=indexedDB.open('pegas-evidence-v1',1);r.onupgradeneeded=()=>r.result.createObjectStore('projects');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Хранилище занято'))}catch(e){reject(e)}});return evidenceDbPromise}
async function evidenceLoad(key){if(evidenceMemory.has(key))return evidenceMemory.get(key);try{const db=await evidenceDB();const v=await new Promise((ok,fail)=>{const r=db.transaction('projects').objectStore('projects').get(key);r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error)});evidenceStored=true;return v||{}}catch{evidenceStored=false;return {}}}
async function ensureEvidence(){
 if(evidenceBusy)throw Error('Дождитесь сохранения скриншота.');
 const key=projectEvidenceKey();
 if(key===evidenceKey&&!evidencePending)return;
 if(evidencePending?.key===key)return evidencePending.promise;
 const promise=evidenceLoad(key).then(d=>{if(projectEvidenceKey()===key){evidenceKey=key;evidenceData=d;evidenceMemory.set(key,d)}if(evidencePending?.key===key)evidencePending=null});
 evidencePending={key,promise};await promise;
}
async function evidenceSave(key,data){evidenceMemory.set(key,data);try{const db=await evidenceDB();await new Promise((ok,fail)=>{const tx=db.transaction('projects','readwrite');tx.objectStore('projects').put(data,key);tx.oncomplete=ok;tx.onerror=()=>fail(tx.error);tx.onabort=()=>fail(tx.error)});evidenceStored=true}catch{evidenceStored=false}evidenceStatus(evidenceStored?'Сохранено в этом браузере.':'Локальное хранилище недоступно: скачайте DOCX/ZIP до перезагрузки.')}
function evidenceStatus(msg){$('evidenceStatus').textContent=msg}
function evidenceImageURL(file){return new Promise((ok,fail)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>fail(r.error);r.readAsDataURL(file)})}
function imageFromURL(url){return new Promise((ok,fail)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>fail(Error('Не удалось открыть изображение'));im.src=url})}
async function evidenceAdd(id,file){
 if(!file||!/^image\/(png|jpeg|webp)$/.test(file.type))throw Error('Выберите PNG, JPEG или WebP.');
 if(file.size>12*1024*1024)throw Error('Файл больше 12 МБ.');
 const key=evidenceKey;const target=evidenceData;evidenceBusy++;evidenceStatus('Обработка изображения…');
 try{
  let url=await evidenceImageURL(file),im=await imageFromURL(url),width=im.naturalWidth,height=im.naturalHeight,ext=file.type==='image/jpeg'?'jpeg':'png';
  if(!width||!height||width*height>50000000)throw Error('Слишком большое изображение.');
  if(file.type==='image/webp'||Math.max(width,height)>2400){const ratio=Math.min(1,2400/Math.max(width,height)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(width*ratio));canvas.height=Math.max(1,Math.round(height*ratio));const ctx=canvas.getContext('2d');ctx.drawImage(im,0,0,canvas.width,canvas.height);url=canvas.toDataURL('image/png');width=canvas.width;height=canvas.height;ext='png'}
  if(projectEvidenceKey()!==key)throw Error('Проект изменился. Откройте его отчёт заново.');
  target[id]={...target[id],url,width,height,ext,filename:file.name||'clipboard.png'};
  await evidenceSave(key,target);renderEvidence();
 }finally{evidenceBusy--}
}
function evidenceProgress(){const req=evidenceSlots.filter(s=>s.required);return req.filter(s=>evidenceData[s.id]?.url).length+' из '+req.length+' основных скриншотов · '+evidenceSlots.filter(s=>evidenceData[s.id]?.url).length+' всего'}
function renderEvidence(){
 const shortcut={mint:"Print Screen или приложение Снимок экрана",windows:"Win + Shift + S",mac:"Cmd + Shift + 4"}[targetSystem()];evidenceDialog.querySelector('.evidence-banner').textContent="Сделайте собственные скриншоты: "+shortcut+" → выберите окно → вставьте Ctrl+V (если снимок в буфере) или загрузите PNG, JPEG, WebP. Изображения остаются в вашем браузере и включаются в DOCX.";
 $('evidenceIncludeSQL').checked=!!evidenceData._opts?.includeSQL;
 $('evidenceProject').textContent=current.title+' · билет '+($('ticket').value||'не указан');$('evidenceProgress').textContent=evidenceProgress();
 $('evidenceSlots').innerHTML=evidenceSlots.map((s,i)=>{const d=evidenceData[s.id]||{};return '<article class="evidence-card '+(evidenceActive===s.id?'target':'')+'" data-slot="'+s.id+'"><div class="evidence-card-head"><h3>'+E((i+1)+'. '+s.title)+'</h3><span>'+E(d.url?'✓ Добавлен':s.required?'Основной':'Дополнительно')+'</span></div><p>'+E(s.how)+'</p><p class="evidence-check">Что должно быть видно: '+E(s.check)+'</p>'+(s.query?'<button data-ev-copy="'+s.id+'">Копировать запрос</button>':'')+'<div class="evidence-drop" data-ev-target="'+s.id+'" tabindex="0" role="button" aria-label="Выбрать место для вставки скриншота">'+(d.url?'<img src="'+E(d.url)+'" alt="'+E(s.title)+'">':'Нажмите сюда для вставки Ctrl+V или перетащите файл')+'</div><div class="evidence-actions"><label class="ev-file">Выбрать файл<input type="file" accept="image/png,image/jpeg,image/webp" data-ev-file="'+s.id+'"></label><button data-ev-target="'+s.id+'">Вставить сюда</button>'+(d.url?'<button data-ev-remove="'+s.id+'">Удалить фото</button>':'')+'</div><label>Фактический результат / подпись<textarea data-ev-note="'+s.id+'" rows="2" placeholder="Например: после выполнения запроса получено 5 строк">'+E(d.note||'')+'</textarea></label></article>'}).join('');
}
async function openEvidencePanel(){await ensureEvidence();evidenceActive=evidenceSlots.find(s=>!evidenceData[s.id]?.url)?.id||evidenceSlots[0].id;renderEvidence();if(!evidenceIsOpen())evidenceDialog.showModal();evidenceStatus(evidenceStored?'Изображения сохраняются только локально.':'Хранилище недоступно; экспортируйте перед закрытием.')}
function closeEvidencePanel(){if(evidenceIsOpen())evidenceDialog.close()}
$('openEvidence').onclick=async()=>{try{if(wizardIsOpen()){wizardApply();}await openEvidencePanel()}catch(e){notify(e.message)}};
$('evidenceClose').onclick=closeEvidencePanel;
evidenceDialog.addEventListener('cancel',e=>{e.preventDefault();closeEvidencePanel()});
document.addEventListener('click',e=>{if(e.target.closest('#reportEvidenceButton'))openEvidencePanel()});
function selectEvidenceTarget(id){evidenceActive=id;for(const c of evidenceDialog.querySelectorAll('[data-slot]'))c.classList.toggle('target',c.dataset.slot===id);evidenceStatus('Выбрано место: '+evidenceSlots.find(s=>s.id===id).title+' · нажмите Ctrl+V')}
$('evidenceSlots').addEventListener('click',async e=>{const b=e.target.closest('[data-ev-target],[data-ev-copy],[data-ev-remove]');if(!b)return;try{if(b.dataset.evTarget){selectEvidenceTarget(b.dataset.evTarget)}else if(b.dataset.evCopy){const s=evidenceSlots.find(s=>s.id===b.dataset.evCopy);await copyUltimate(s.query())}else if(b.dataset.evRemove&&confirm('Удалить этот скриншот?')){const d=evidenceData[b.dataset.evRemove];if(d){delete d.url;delete d.width;delete d.height;delete d.ext;delete d.filename}await evidenceSave(evidenceKey,evidenceData);renderEvidence()}}catch(err){evidenceStatus(err.message)}});
$('evidenceSlots').addEventListener('change',async e=>{if(e.target.dataset.evFile){try{await evidenceAdd(e.target.dataset.evFile,e.target.files[0])}catch(err){evidenceStatus(err.message)}}});
$('evidenceSlots').addEventListener('input',e=>{const id=e.target.dataset.evNote;if(!id)return;evidenceData[id]={...evidenceData[id],note:e.target.value};evidenceSave(evidenceKey,evidenceData)});
$('evidenceSlots').addEventListener('dragover',e=>{if(e.target.closest('[data-slot]'))e.preventDefault()});
$('evidenceSlots').addEventListener('drop',async e=>{const c=e.target.closest('[data-slot]');if(!c)return;e.preventDefault();try{await evidenceAdd(c.dataset.slot,e.dataTransfer.files[0])}catch(err){evidenceStatus(err.message)}});
document.addEventListener('paste',async e=>{if(!evidenceIsOpen())return;const file=[...e.clipboardData.items].find(x=>x.type.startsWith('image/'))?.getAsFile();if(!file)return;e.preventDefault();try{await evidenceAdd(evidenceActive||evidenceSlots.find(s=>!evidenceData[s.id]?.url)?.id||'erd',file)}catch(err){evidenceStatus(err.message)}});
$('evidenceSlots').addEventListener('keydown',e=>{const b=e.target.closest('.evidence-drop');if(b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();selectEvidenceTarget(b.dataset.evTarget)}});
$('evidenceIncludeSQL').onchange=()=>{evidenceData._opts={includeSQL:$('evidenceIncludeSQL').checked};evidenceSave(evidenceKey,evidenceData)};
$('evidenceDocx').onclick=async()=>{try{if(evidenceBusy)throw Error('Дождитесь загрузки изображения.');await ensureEvidence();download('pegas-report.docx',docx(),'application/vnd.openxmlformats-officedocument.wordprocessingml.document');evidenceStatus('DOCX подготовлен: '+evidenceProgress())}catch(e){evidenceStatus(e.message)}};
$('evidenceZip').onclick=async()=>{try{if(evidenceBusy)throw Error('Дождитесь загрузки изображения.');await ensureEvidence();download('pegas-project-'+($('ticket').value||'practice')+'.zip',pack(),'application/zip');evidenceStatus('ZIP подготовлен.')}catch(e){evidenceStatus(e.message)}};
function evidenceXmlText(s){return E(String(s??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,''))}
function reportEvidenceParts(){
 const data=evidenceKey===projectEvidenceKey()?evidenceData:{},media={},rels=[],nodes=[];
 const para=(v,style='')=>'<w:p><w:pPr>'+style+'</w:pPr><w:r><w:t xml:space="preserve">'+evidenceXmlText(v)+'</w:t></w:r></w:p>';
 nodes.push(para('Приложение. Фактические результаты и скриншоты','<w:pStyle w:val="Heading1"/>'));
 let n=0;
 for(const [i,s] of evidenceSlots.entries()){
  const d=data[s.id];if(!s.required&&!d?.url&&!d?.note)continue;
  nodes.push(para((i+1)+'. '+s.title,'<w:keepNext/>'));
  if(d?.url){
   n++;const name='evidence-'+n+'.'+d.ext,id='rIdEvidence'+n,raw=Uint8Array.from(atob(d.url.split(',')[1]),c=>c.charCodeAt(0));
   media['word/media/'+name]=raw;rels.push('<Relationship Id="'+id+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/'+name+'"/>');
   const scale=Math.min(5600000/d.width,3900000/d.height),cx=Math.round(d.width*scale),cy=Math.round(d.height*scale);
   nodes.push('<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="'+cx+'" cy="'+cy+'"/><wp:docPr id="'+n+'" name="Screenshot '+n+'" descr="'+evidenceXmlText(s.title)+'"/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="'+n+'" name="'+name+'"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="'+id+'"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="'+cx+'" cy="'+cy+'"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>');
   nodes.push(para('Рисунок '+n+' — '+s.title,'<w:jc w:val="center"/>'));
  }else nodes.push(para('Не добавлен. '+s.how));
  if(d?.note)nodes.push(para('Результат (заполнен пользователем): '+d.note));
 }
 if(data._opts?.includeSQL){
  nodes.push(para('Приложение. SQL-скрипт','<w:pStyle w:val="Heading1"/>'));
  const script=sqlDependencyOrder(current.tables)?dbeaverSetup():sql();
  for(const line of script.split('\n'))nodes.push('<w:p><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/><w:sz w:val="18"/></w:rPr><w:t xml:space="preserve">'+evidenceXmlText(line)+'</w:t></w:r></w:p>');
 }
 return {xml:nodes.join(''),rels:rels.join(''),media};
}

function evidenceChecklist(){
 return 'Project Pegas — чек-лист фактических скриншотов\n'+current.title+'\n\n'+evidenceSlots.map((s,i)=>(i+1)+'. '+s.title+' ('+(s.required?'основной':'дополнительный')+')\n'+s.how+'\nПроверить: '+s.check+(s.query?'\n'+s.query():'')).join('\n\n');
}
