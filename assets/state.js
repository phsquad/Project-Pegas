const copy=x=>JSON.parse(J(x));
function projectTopic(d){return d.title.replace(/^Билет\s*№\s*\d+\s*[—–-]?\s*/i,'').replace(/\s*\(билет\s*№\s*\d+\)\s*$/i,'')}
function selectCatalogProject(i){const d=copy(catalog[i]);d.sourceCatalogIndex=i;d.sourceTitle=d.title;d.title=projectTopic(d);return d}
let current=selectCatalogProject(0),tab='model',editorError='',toastTimer;
const inputs=['student','group','ticket','college','teacher','year','rows','framework','security','notes','dataSeed','dataProfile','dataPeriod','appTheme','appLayout','appFeatures','dbFormat','targetOS'];
function databaseExportMode(value=$('dbFormat').value){return ['db','sql','both','py'].includes(value)?value:'both'}
const cfg=()=>Object.fromEntries(inputs.map(k=>[k,$(k).value]));
function notify(t){$('notice').textContent=t;$('notice').style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('notice').style.display='none',3500)}
function persist(){try{localStorage.setItem('basepraktika-v1',J({current,settings:cfg()}))}catch(e){}}
function validate(d){if(!d||typeof d.title!=='string'||!d.title.trim()||!Array.isArray(d.tables)||d.tables.length<3||d.tables.length>20)throw Error('Нужно от 3 до 20 таблиц и название области.');let names=new Set;const identifier=/^[a-zA-Z][a-zA-Z0-9_]{0,40}$/;for(let t of d.tables){if(!identifier.test(t.name)||t.name.toLowerCase().startsWith('sqlite_')||names.has(t.name.toLowerCase())||!t.label||!Array.isArray(t.fields)||!t.fields.length||t.fields.length>20)throw Error('Некорректная таблица: '+t.name);names.add(t.name.toLowerCase());let fs=new Set(['id']);for(let f of t.fields){if(!identifier.test(f.name)||fs.has(f.name.toLowerCase())||!f.label||!['text','int','real','date'].includes(f.type)||f.ref&&f.type!=='int')throw Error('Некорректное поле: '+t.name+'.'+f.name);fs.add(f.name.toLowerCase())}}for(let t of d.tables)for(let f of t.fields)if(f.ref&&!d.tables.some(x=>x.name===f.ref))throw Error('Не найдена таблица связи: '+f.ref);return d}
function restore(o){validate(o.current);current=copy(o.current);for(let k of inputs)if(o.settings&&k in o.settings)$(k).value=o.settings[k];}
try{let s=localStorage.getItem('basepraktika-v1');if(s)restore(JSON.parse(s))}catch(e){}
for(const c of [...new Set(catalog.map(x=>x.category))])$('category').add(new Option(c,c));
function list(){let q=$('search').value.trim(),cat=$('category').value, found=findDomains(q,cat);$('count').textContent=found.length+' из '+catalog.length+' областей';$('domains').innerHTML=found.map(({d,i})=>'<button class="domain '+(current.title===d.title?'active':'')+'" data-index="'+i+'">'+highlight(d.title,q)+'<small>'+E(d.category)+(q?' · '+E(d.tables.map(t=>t.label).join(', ')):'')+'</small></button>').join('')||'<p class="muted">Ничего не найдено</p>'}

$('search').oninput=list;$('category').onchange=list;$('domains').onclick=e=>{let b=e.target.closest('[data-index]');if(!b)return;current=selectCatalogProject(+b.dataset.index);editorError='';persist();list();render()};$('custom').onclick=()=>{current=copy({category:'Своя область',title:'Мой проект',tables:catalog[1].tables});tab='editor';persist();list();render()};
