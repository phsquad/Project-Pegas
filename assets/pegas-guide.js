/* Optional guided flow, without changing any project fields or generators. */
const pegasGuide=document.createElement('section');pegasGuide.className='pegas-guide';pegasGuide.setAttribute('aria-label','Пошаговый мастер');
pegasGuide.innerHTML='<div class="guide-head"><div class="guide-switch"><button id="guideSteps" aria-pressed="false">Пошагово</button><button id="guideAll" aria-pressed="true">Все настройки</button></div><span id="guideProgress"></span></div><nav id="guideNav" aria-label="Шаги мастера"></nav><p id="guideInstruction"></p><div id="guideControls"><button id="guidePrev">← Назад</button><button id="guideNext" class="primary">Далее</button></div>';
wizard.querySelector('.wizard-title').after(pegasGuide);
const guideCards=[...wizard.querySelectorAll('.wizard-card')];wizard.querySelector('.wizard-grid').after($('guideControls'));
const guideLabels=['Предметная область','Данные отчёта','Тестовые данные','Дизайн программы'];
const guideInstructions=[
 'Введите 1–3 ключевых слова из задачи (например, «клиенты заказы»). Выберите область и проверьте список таблиц. Номер из каталога — только ссылка на учебный шаблон.',
 'Укажите данные для своего отчёта. Номер билета можно оставить пустым, если он неизвестен. Дополнительные требования к структуре проверяются в экспертном режиме.',
 'Выберите число строк, период и стиль. Ключ генерации сохраняет одинаковые данные в SQL и SQLite; «Новые данные» меняет набор.',
 'Выберите библиотеку и внешний вид. Скачайте проект или перейдите к отчёту после фактического запуска. В экспертном режиме можно уточнить структуру БД.'
];
let guideMode=ultimateRead('pegas-guide-mode','steps'),guideStep=Math.max(0,Math.min(3,Number(ultimateRead('pegas-guide-step',0))||0));
function guideRender(){
 const steps=guideMode==='steps';if(steps&&!wizardDomain())guideStep=0;wizard.classList.toggle('guided',steps);$('guideSteps').setAttribute('aria-pressed',String(steps));$('guideAll').setAttribute('aria-pressed',String(!steps));
 guideCards.forEach((card,i)=>{card.hidden=steps&&i!==guideStep});
 $('guideNav').hidden=!steps;$('guideControls').hidden=!steps;$('guideInstruction').hidden=!steps;
 $('guideProgress').textContent=steps?'Шаг '+(guideStep+1)+' из 4':'Все параметры';
 $('guideNav').innerHTML=guideLabels.map((s,i)=>'<button data-guide-step="'+i+'" aria-current="'+(i===guideStep?'step':'false')+'"><span>'+(i+1)+'</span>'+E(s)+'</button>').join('');
 $('guideInstruction').textContent=guideInstructions[guideStep];$('guidePrev').disabled=guideStep===0;$('guideNext').hidden=guideStep===3;
 wizard.querySelector('.wizard-finish').hidden=steps&&guideStep!==3;
 $('guideAfter').hidden=steps&&guideStep!==3;
 ultimateWrite('pegas-guide-mode',guideMode);ultimateWrite('pegas-guide-step',guideStep);
}
function guideSetStep(i){
 if(i>0&&!wizardDomain()){guideStep=0;guideRender();$('guideInstruction').textContent='Сначала выберите предметную область в результатах поиска.';$('wizSearch').focus();return}
 guideStep=Math.max(0,Math.min(3,i));guideRender();pegasGuide.scrollIntoView({block:'start',behavior:'instant'});
}
$('guideSteps').onclick=()=>{guideMode='steps';guideRender()};
$('guideAll').onclick=()=>{guideMode='all';guideRender()};
$('guidePrev').onclick=()=>guideSetStep(guideStep-1);$('guideNext').onclick=()=>guideSetStep(guideStep+1);
$('guideNav').onclick=e=>{const b=e.target.closest('[data-guide-step]');if(b)guideSetStep(+b.dataset.guideStep)};
const after=document.createElement('details');after.id='guideAfter';after.className='guide-after';
after.innerHTML='<summary>Что делать после скачивания проекта?</summary><ol><li>Распакуйте ZIP в отдельную папку, не запускайте файлы из архива напрямую.</li><li>Если в ZIP есть database.db, откройте его через новое подключение SQLite в DBeaver. Если выбраны только SQL-скрипты, создайте БД запуском приложения или выполните schema.sql по инструкции.</li><li>Обновите список Tables (F5) и проверьте данные. Для проверки используйте запросы из справочника или verify.sql, если он включён в ZIP.</li><li>Откройте терминал в папке проекта. Для Tkinter: python app_tkinter.py; для PyQt6: python -m pip install PyQt6, затем python app_pyqt6.py.</li><li>Проверьте фактическую работу и загрузите собственные скриншоты в «Отчёт и фото»; оформите выводы.</li></ol><p>Если условия отличаются от шаблона, уточните поля и связи в экспертном редакторе.</p>';
wizard.querySelector('.wizard-finish').after(after);
guideRender();
