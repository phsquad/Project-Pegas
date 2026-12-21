const layoutDefaults={theme:'system',profile:'auto',font:100,code:100,density:'adaptive',sidebar:290,wrap:false,columns:'auto',formOpen:true,autoSquare:true,squareLimit:720};
let layoutPrefs={...layoutDefaults,...ultimateRead('layout-v1',{})};
const settingsDialog=document.createElement('dialog');settingsDialog.id='uiSettings';settingsDialog.setAttribute('aria-labelledby','uiSettingsTitle');
settingsDialog.innerHTML=`
<div class="settings-head"><h2 id="uiSettingsTitle">Настройки интерфейса</h2><button id="closeUiSettings" aria-label="Закрыть настройки">✕</button></div>
<div class="settings-fields">
<label>Цветовая тема<select id="uiTheme"><option value="system">Как в системе</option><option value="light">Светлая</option><option value="dark">Тёмная</option></select></label>
<label>Профиль оформления<select id="uiProfile"><option value="auto">Хамелеон — авто</option><option value="flight">Flight · индиго</option><option value="data">Data · нефрит</option><option value="studio">Studio · медь</option></select></label>
<label>Размер текста <output id="uiFontValue"></output><input id="uiFont" type="range" min="85" max="130" step="5"></label>
<label>Размер кода <output id="uiCodeValue"></output><input id="uiCode" type="range" min="85" max="150" step="5"></label>
<label>Плотность<select id="uiDensity"><option value="adaptive">Автоматическая</option><option value="comfortable">Обычная</option><option value="compact">Плотная</option></select></label>
<label>Ширина каталога <output id="uiSidebarValue"></output><input id="uiSidebar" type="range" min="180" max="420" step="10"></label>
<label>Карточки справочника<select id="uiColumns"><option value="auto">Автоматически</option><option value="single">Одна колонка</option></select></label>
<label class="settings-check"><input id="uiWrap" type="checkbox">Переносить длинные строки кода</label>
<label class="settings-check"><input id="uiAutoSquare" type="checkbox">Автоматически открывать панель кода в компактном квадратном окне</label>
<label>Порог компактного окна<select id="uiSquareLimit"><option value="500">До 500 × 500</option><option value="720">До 720 × 720</option><option value="900">До 900 × 900</option></select></label>
</div>
<div class="settings-footer"><button id="resetUiSettings">Сбросить вид</button><button id="uiCheckUpdates">Проверить обновления</button><button id="uiResetCache" type="button" title="Перезагрузить файлы сайта, сохранив проекты и настройки">Сбросить кеш</button><button id="doneUiSettings" class="primary">Готово</button></div>
<p class="muted" id="uiCacheNote">Сброс кеша обновляет файлы сайта. Проекты, избранное, настройки и сохранённые скриншоты не удаляются.</p>
<p id="uiUpdateInfo" class="muted" role="status">Версия: <span id="uiRelease"></span></p>`;
document.body.append(settingsDialog);
const systemTheme=matchMedia('(prefers-color-scheme: dark)');
function applyLayout(){
 const root=document.documentElement;
 const dark=layoutPrefs.theme==='dark'||(layoutPrefs.theme==='system'&&systemTheme.matches);
 root.dataset.theme=dark?'dark':'light';
 root.dataset.density=layoutPrefs.density==='adaptive'?(innerWidth<760||innerHeight<480?'compact':'comfortable'):layoutPrefs.density;
 root.dataset.referenceColumns=layoutPrefs.columns;
 root.dataset.wrapCode=String(layoutPrefs.wrap);
 root.style.setProperty('--ui-scale',layoutPrefs.font/100);
 root.style.setProperty('--code-scale',layoutPrefs.code/100);
 root.style.setProperty('--catalog-width',layoutPrefs.sidebar+'px');
 $('projectFormBody').hidden=!layoutPrefs.formOpen;
 $('toggleProjectForm').textContent=layoutPrefs.formOpen?'Свернуть':'Развернуть';
 $('toggleProjectForm').setAttribute('aria-expanded',String(layoutPrefs.formOpen));if(typeof applyPegasTheme==='function')applyPegasTheme();
}
function syncLayoutFields(){
 for(const [id,key] of [['uiTheme','theme'],['uiProfile','profile'],['uiFont','font'],['uiCode','code'],['uiDensity','density'],['uiSidebar','sidebar'],['uiColumns','columns']])$(id).value=layoutPrefs[key];
 $('uiWrap').checked=layoutPrefs.wrap;
 $('uiAutoSquare').checked=layoutPrefs.autoSquare!==false;$('uiSquareLimit').value=String(layoutPrefs.squareLimit);
 $('uiFontValue').textContent=layoutPrefs.font+'%';$('uiCodeValue').textContent=layoutPrefs.code+'%';$('uiSidebarValue').textContent=layoutPrefs.sidebar+' px';
}
function saveLayout(){ultimateWrite('layout-v1',layoutPrefs);applyLayout();syncLayoutFields();document.dispatchEvent(new CustomEvent('pm11-layout-changed'))}
for(const [id,key] of [['uiTheme','theme'],['uiProfile','profile'],['uiFont','font'],['uiCode','code'],['uiDensity','density'],['uiSidebar','sidebar'],['uiColumns','columns'],['uiWrap','wrap'],['uiAutoSquare','autoSquare'],['uiSquareLimit','squareLimit']]){
 const el=$(id);el.addEventListener('input',()=>{layoutPrefs[key]=el.type==='checkbox'?el.checked:(el.type==='range'||key==='squareLimit')?Number(el.value):el.value;saveLayout()})
}
systemTheme.addEventListener('change',applyLayout);
function settingsIsOpen(){return settingsDialog.open}
function openSettings(){if(settingsDialog.open)return;syncLayoutFields();settingsDialog.showModal()}
function closeSettings(){if(settingsDialog.open)settingsDialog.close()}
$('uiSettingsButton').onclick=openSettings;$('referenceSettings').onclick=openSettings;
$('closeUiSettings').onclick=closeSettings;$('doneUiSettings').onclick=closeSettings;
settingsDialog.addEventListener('cancel',e=>{e.preventDefault();closeSettings()});
$('resetUiSettings').onclick=()=>{layoutPrefs={...layoutDefaults};saveLayout()};
$('toggleProjectForm').onclick=()=>{layoutPrefs.formOpen=!layoutPrefs.formOpen;saveLayout()};
$('uiCheckUpdates').onclick=()=>{if(typeof checkAppUpdates==='function')checkAppUpdates(true)};
applyLayout();syncLayoutFields();
