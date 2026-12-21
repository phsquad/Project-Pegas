/* Pegas Chameleon: presentation layer only; keeps real application identity visible. */
const pegasProfiles={flight:'Flight',data:'Data',studio:'Studio'};
const pegasStatus=document.createElement('footer');pegasStatus.className='pegas-status';
pegasStatus.innerHTML='<span id="pegasConnection"></span><span id="pegasAppearance"></span><button id="pegasAppearanceSettings">Настроить оформление</button>';
document.body.insertBefore(pegasStatus,$('notice'));
$('pegasAppearanceSettings').onclick=openSettings;
const pegasGutter=document.createElement('div');pegasGutter.className='pegas-gutter';pegasGutter.setAttribute('aria-hidden','true');pegasGutter.hidden=true;pegasGutter.innerHTML='<pre></pre>';
$('studioCode').before(pegasGutter);
let pegasLineCount=-1;
function refreshPegasGutter(){
 const pre=$('studioCode'),wrap=pre.classList.contains('studio-wrap');
 pegasGutter.hidden=wrap||innerWidth<=350;
 if(pegasGutter.hidden)return;
 const count=Math.max(1,studioRaw.split('\n').length);
 if(count!==pegasLineCount){pegasGutter.firstElementChild.textContent=Array.from({length:count},(_,i)=>i+1).join('\n');pegasLineCount=count}
 const css=getComputedStyle(pre);pegasGutter.style.fontSize=css.fontSize;pegasGutter.style.lineHeight=css.lineHeight;pegasGutter.style.paddingTop=css.paddingTop;pegasGutter.firstElementChild.style.transform='translateY('+(-pre.scrollTop)+'px)';
}
$('studioCode').addEventListener('scroll',refreshPegasGutter,{passive:true});
$('studioWrap').addEventListener('click',()=>requestAnimationFrame(refreshPegasGutter));
function applyPegasTheme(){
 const root=document.documentElement;
 const auto=layoutPrefs.profile==='auto'||!Object.hasOwn(pegasProfiles,layoutPrefs.profile);
 const profile=auto?(wizardIsOpen()?'data':innerWidth<730?'studio':'flight'):layoutPrefs.profile;
 root.dataset.pegasProfile=profile;
 if(layoutPrefs.density==='adaptive')root.dataset.density=innerWidth<760||innerHeight<480?'compact':'comfortable';
 $('pegasConnection').textContent=navigator.onLine?'Подключение: доступно':'Подключение: офлайн';
 $('pegasAppearance').textContent=(auto?'Хамелеон · ':'')+pegasProfiles[profile]+' · '+(root.dataset.theme==='dark'?'тёмная':'светлая')+' · '+(root.dataset.density==='compact'?'компактная':'обычная');
 const meta=document.querySelector('meta[name=theme-color]');if(meta)meta.content=getComputedStyle(root).getPropertyValue('--nav').trim();
 if(studioIsOpen())requestAnimationFrame(refreshPegasGutter);
}
let pegasResizeTimer;window.addEventListener('resize',()=>{clearTimeout(pegasResizeTimer);pegasResizeTimer=setTimeout(applyPegasTheme,80)},{passive:true});
window.addEventListener('online',applyPegasTheme);window.addEventListener('offline',applyPegasTheme);
new MutationObserver(applyPegasTheme).observe(document.body,{attributes:true,attributeFilter:['class']});
applyPegasTheme();
