/* Configuration, preview and explanatory labels for the optional application tools. */
function renderFeatureList(id,inputId,domain){
 const root=$(id),input=$(inputId),defs=featureDefinitions(domain),selected=enabledFeatures(input.value);
 const key=J([domain?.title,defs,selected]);if(root.dataset.signature===key)return;root.dataset.signature=key;
 const focus=document.activeElement?.dataset?.feature;
 root.innerHTML='<header class="feature-heading"><div><strong>Дополнительные возможности</strong><small>Основные операции с таблицами остаются доступны. Включите нужные инструменты.</small></div><span class="feature-count">'+selected.length+' / 6</span></header><div class="feature-actions"><button type="button" data-features="all">Выбрать все</button><button type="button" data-features="none">Снять выбор</button></div><div class="feature-grid">'+defs.map(f=>'<label class="feature-option"><input type="checkbox" data-feature="'+f.id+'" '+(selected.includes(f.id)?'checked':'')+'><span><strong>'+E(f.title)+'</strong><small>'+E(f.detail)+'</small></span></label>').join('')+'</div><p class="feature-note">P.S. В собранной программе кнопка «Назначение функций» пояснит, как пользоваться выбранными инструментами. Они не изменяют данные.</p>';
 if(focus)root.querySelector('[data-feature="'+focus+'"]')?.focus({preventScroll:true});
 function update(ids){input.value=featureIds.filter(i=>ids.includes(i)).join(',');if(inputId.startsWith('wiz_'))input.dispatchEvent(new Event('input',{bubbles:true}));else{persist();render();}}
 root.onchange=e=>{if(e.target.matches('[data-feature]'))update([...root.querySelectorAll('input:checked')].map(e=>e.dataset.feature))};
 root.onclick=e=>{const b=e.target.closest('[data-features]');if(b)update(b.dataset.features==='all'?featureIds:[])};
}
const oldFeaturesPreview=wizardPreview;
wizardPreview=function(){
 oldFeaturesPreview();const domain=wizardDomain(),selected=enabledFeatures($('wiz_appFeatures').value),el=$('wizPreview'),tables=domain?.tables||[],t=tables[0],fields=t?['ID',...t.fields.map(f=>f.label)].slice(0,4):['ID','Название','Статус'];
 renderFeatureList('wizardFeatureList','wiz_appFeatures',domain);
 const tools=featureDefinitions(domain).filter(f=>selected.includes(f.id));
 el.innerHTML='<header class="app-preview-header"><div><small>РАБОЧЕЕ ПРОСТРАНСТВО</small><strong>'+E(domain?projectTopic(domain):'Приложение')+'</strong></div><span>'+E($('wiz_framework').value==='qt'?'PyQt6':'Tkinter')+'</span></header><div class="app-preview-metrics"><span><strong>'+tables.length+'</strong> таблиц</span><span><strong>'+E($('wiz_rows').value)+'</strong> демо-записей / таблицу</span><span><strong>'+selected.length+'</strong> доп. функций</span></div><div class="wiz-preview-body"><div class="wiz-preview-nav">'+(tables.slice(0,4).map((obj,i)=>'<span class="'+(i===0?'preview-current':'')+'">'+E(obj.label)+'</span>').join('')||'<span>Таблица</span>')+'</div><div class="app-preview-content"><div class="app-preview-toolbar"><span>Поиск</span><span>Добавить</span><span>Изменить</span><span>Удалить</span><span>Обновить</span></div><div class="app-preview-table-scroll"><table class="app-preview-table"><thead><tr>'+fields.map(f=>'<th>'+E(f)+'</th>').join('')+'</tr></thead><tbody>'+($('wiz_rows').value==='0'?'<tr><td colspan="'+fields.length+'">Нет демо-записей</td></tr>':[1,2].map(n=>'<tr>'+fields.map((f,i)=>'<td>'+E(i===0?String(n):'…')+'</td>').join('')+'</tr>').join(''))+'</tbody></table></div>'+(tools.length?'<div class="app-preview-tools"><small>Дополнительные инструменты</small><div>'+tools.map(f=>'<span>'+E(f.title)+'</span>').join('')+'<span>Назначение функций</span></div></div>':'')+'<div class="app-preview-status">Предпросмотр структуры · '+E(t?.label||'Таблица')+'</div></div></div>';
};
const oldFeaturesRender=render;
render=function(){oldFeaturesRender();renderFeatureList('expertFeatureList','appFeatures',current)};
wizardPreview();renderFeatureList('expertFeatureList','appFeatures',current);

/* Live palette chips and database delivery options. */
const exportHints={
 both:'Готовая база database.db и все SQL-скрипты. Можно открыть БД сразу или создать её с нуля.',
 db:'В ZIP будет database.db с таблицами и данными. SQL-файлы не включаются; Python работает с готовой БД.',
 sql:'В ZIP будут SQL-скрипты, без предварительно созданной БД. Python создаст database.db из встроенной схемы при первом запуске.'
};
function formatInfo(prefix){
 const mode=databaseExportMode($(prefix+'dbFormat').value);
 $(prefix+'formatInfo')?.replaceChildren(document.createTextNode(exportHints[mode]));
}
function paletteChips(prefix,domain){
 const root=$(prefix+'paletteSwatches');if(!root)return;
 const d=designConfig($(prefix+'appTheme').value,$(prefix+'appLayout').value,$(prefix+'dataSeed').value,domain?projectTopic(domain):'Проект');
 root.innerHTML='<span class="palette-pills">'+d.colors.slice(0,4).map((c,i)=>'<span style="background:'+c+'" title="'+['Фон','Панель','Текст','Акцент'][i]+' '+c+'"></span>').join('')+'</span><span>'+E(paletteLabels[d.theme])+'</span>';
}
const paletteWizardPreview=wizardPreview;
wizardPreview=function(){
 paletteWizardPreview();paletteChips('wiz_',wizardDomain());formatInfo('wiz_');
 // Wizard IDs use camelCase for the embedded note.
 $('wiz_formatInfo').textContent=exportHints[databaseExportMode($('wiz_dbFormat').value)];
 $('wizPackageInfo').textContent='ZIP: '+({both:'SQLite .db + SQL',db:'SQLite .db без SQL',sql:'SQL без готовой БД',py:'Только Python'})[databaseExportMode($('wiz_dbFormat').value)]+' · Python, CSV, DOCX и настройки.';
 $('wizSingleDB').disabled=$('wizSingleSQL').disabled=!wizardDomain();
};
const paletteExpertRender=render;
render=function(){paletteExpertRender();paletteChips('',current);formatInfo('');};
$('dbFormat').addEventListener('change',()=>{persist();render()});
$('wizSingleDB').onclick=()=>{try{wizardApply();download('database.db',sqlite(),'application/vnd.sqlite3');$('wizStatus').textContent='Готовый SQLite-файл создан.'}catch(e){$('wizStatus').textContent=e.message}};
$('wizSingleSQL').onclick=()=>{try{wizardApply();download('schema.sql',sql(),'text/plain;charset=utf-8');$('wizStatus').textContent='SQL-файл создан.'}catch(e){$('wizStatus').textContent=e.message}};
wizardPreview();paletteChips('',current);formatInfo('');
exportHints.py='В ZIP не будет .db и .sql. Python-приложения содержат встроенную схему и данные, с которыми создадут базу при запуске.';
function renderMintGuide(prefix){
 const mode=databaseExportMode($(prefix+'dbFormat').value),os=targetSystem($(prefix+'targetOS').value),framework=$(prefix+'framework').value,g=setupGuide(os,framework,mode);
 let root=$(prefix+'mintGuide');
 if(!root){
  root=document.createElement('details');root.id=prefix+'mintGuide';root.className='mint-guide';
  $(prefix+'targetOS').closest('label').after(root);
 }
 let text=guideText(os,framework,mode),key=J([os,framework,mode]);if(root.dataset.signature===key)return;root.dataset.signature=key;
 root.innerHTML='<summary>Как запустить и открыть базу — '+E(g.os)+'</summary><div class="mint-content"><p>'+E(g.db)+'</p><h4>Установка и запуск</h4><pre>'+E(g.commands.join('\n'))+'</pre><h4>Создать базу без графического интерфейса</h4><pre>'+E(g.bootstrap)+'</pre><p>Если базы нет или она пуста, Python создаст её. Уже имеющиеся данные не перезаписываются.</p><h4>Открыть .db / .sqlite в DBeaver</h4><p>'+E(g.dbeaverDb)+'</p><h4>Открыть .sql в DBeaver</h4><p>'+E(g.dbeaverSql)+'</p><h4>Установка DBeaver</h4><p>'+E(g.installDbeaver)+'</p><button type="button" class="mint-copy">Копировать инструкцию</button></div>';
 root.querySelector('.mint-copy').onclick=()=>copyUltimate(text);
}
const beforeMintPreview=wizardPreview;wizardPreview=function(){beforeMintPreview();const mode=databaseExportMode($('wiz_dbFormat').value);if(mode==='py')$('wizPackageInfo').textContent='ZIP: Python со встроенной БД · CSV, DOCX и настройки.';renderMintGuide('wiz_')};
const beforeMintRender=render;render=function(){beforeMintRender();renderMintGuide('')};
$('targetOS').addEventListener('change',()=>{persist();render()});
wizardPreview();renderMintGuide('');
