/* Reproducible synthetic data and native application style; no external services. */
function newProjectSeed(){try{return Array.from(crypto.getRandomValues(new Uint32Array(2)),x=>x.toString(36)).join('-')}catch{return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10)}}
if(!$('dataSeed').value)$('dataSeed').value=newProjectSeed();
function seedHash(s){let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}h^=h>>>16;h=Math.imul(h,0x7feb352d);h^=h>>>15;h=Math.imul(h,0x846ca68b);return (h^(h>>>16))>>>0}
function projectHash(...p){return seedHash([$('dataSeed').value,current.title,...p].join('|'))}
const demoSurnames=['Волков','Смирнов','Новиков','Крылов','Фёдоров','Котов','Морозов','Громов','Лебедев','Соколов','Рябов','Зайцев','Орлов','Макаров','Тихонов','Беляев','Гусев','Кузнецов','Савельев','Ларионов','Киселёв','Романов','Павлов','Семенов','Борисов','Калинин','Гаврилов','Тарасов','Власов','Никитин','Быков','Соловьёв'];
const demoMale=['Артём','Даниил','Илья','Максим','Олег','Павел','Михаил','Андрей','Виктор','Роман','Никита','Сергей','Егор','Антон'];
const demoFemale=['Мария','Ирина','Вера','Анна','Полина','Алиса','Юлия','Ксения','Елена','Надежда','Виктория','Дарья','Софья','Екатерина'];
const demoPatr=['Александров','Игорев','Алексеев','Дмитриев','Олегов','Романов','Сергеев','Павлов','Андреев','Викторов','Михайлов'];
const demoCompany=['Альтаир','Кедр','Север','Вереск','Горизонт','Кварц','Атлас','Лазурь','Рассвет','Спектр','Орион','Меридиан','Фокус','Парус','Сфера','Контур','Акцент','Волна','Ритм','Факел','Аркада','Мост','Полярис','Каскад'];
const demoStreets=['Проектная','Лабораторная','Модельная','Учебная','Тестовая','Макетная','Схематическая','Чертёжная'];
function seedDate(i,t,f,h){
 let y=Number($('year').value)||2026;y=Math.max(1900,Math.min(2099,y));let span=+($('dataPeriod').value)||365;
 const b=projectHash(t.name,i,'date-base')%span;let offset=/end|due|expiry|возврат|оконч|срок|выезд/.test(f.name+' '+f.label.toLowerCase())?3+h%40:0;
 if(/birth|рождени/.test(f.name+' '+f.label.toLowerCase()))return new Date(Date.UTC(y-18-h%48, h%12, 1+(h>>>10)%28)).toISOString().slice(0,10);
 return new Date(Date.UTC(y,11,1)-b*86400000+offset*86400000).toISOString().slice(0,10);
}
value=function(f,i,t){
 const h=projectHash(t.name,f.name,i),n=i+1,k=(f.name+' '+f.label).toLowerCase().replace(/ё/g,'е'),prof=$('dataProfile').value||'realistic';
 const pick=(a,shift=0)=>a[(h+shift)%a.length],code=(h>>>0).toString(36).toUpperCase().padStart(7,'0')+'-'+n.toString(36).toUpperCase();
 if(f.ref){const max=Math.max(1,+$('rows').value||1);return 1+h%(f.ref===t.name?Math.min(max,n):max)}
 if(f.type==='date')return seedDate(i,t,f,h);
 if(f.type==='int'){
  if(/grade|оценк/.test(k))return 3+h%3;if(/score|балл/.test(k))return 40+h%61;if(/year|год выпуска/.test(k))return 1990+h%36;if(/age|возраст/.test(k))return 18+h%60;
  if(/час|hours|duration|минут/.test(k))return 1+h%120;return 1+h%250;
 }
 if(f.type==='real'){let lo=/salary|зарплат|оклад|balance/.test(k)?28000:/price|amount|cost|rate|fee|цена|сумма|стоимост/.test(k)?100:1;let span=lo===28000?110000:lo===100?15000:1500;return Math.round((lo+(h%100000)/100000*span)*100)/100}
 if(/пол$|gender(?!_limit)/.test(k))return h%2?'М':'Ж';
 if(/full_name|\bфио\b|фамилия|ф\.и\.о|имя клиента|owner|doctor|teacher|master|manager|inspector|director|educator|coach|leader|guide|mechanic|dentist/.test(k)){
  let base=projectHash(t.name,f.name,'names'),female=!!((base+i)&1),idx=(base+i*37)%(demoSurnames.length*demoMale.length*demoPatr.length),sur=demoSurnames[idx%demoSurnames.length],first=(female?demoFemale:demoMale)[Math.floor(idx/demoSurnames.length)%demoMale.length],pat=demoPatr[Math.floor(idx/(demoSurnames.length*demoMale.length))%demoPatr.length];if(female)sur+='а';
  return prof==='short'?sur+' '+first[0]+'.':sur+' '+first+' '+pat+(female?'на':'ич');
 }
 if(/phone|телефон/.test(k))return '+7 000 '+String(h%1000).padStart(3,'0')+'-'+String((h>>>7)%100).padStart(2,'0')+'-'+String((h>>>15)%100).padStart(2,'0');
 if(/email|электронная почта|e-mail/.test(k))return 'demo.'+code.toLowerCase()+'@example.invalid';
 if(/address|адрес/.test(k)&&!/ip.?адрес/.test(k))return 'Учебный город, ул. '+pick(demoStreets)+', '+(1+h%180);
 if(/ip.?адрес|\bip\b/.test(k))return '192.0.2.'+(1+h%254);
 if(/\btime\b|время/.test(k))return String(8+h%11).padStart(2,'0')+':'+String((h>>>8)%60).padStart(2,'0');
 if(/company|организаци|предприятие|работодатель/.test(k))return pick(['ООО','АО','ИП'])+' «'+demoCompany[(h>>>8)%demoCompany.length]+'-'+n+'»';
 if(sampleMap[f.name])return pick(sampleMap[f.name]);
 if(/статус|состояние/.test(k))return pick(['Новый','В работе','Завершён','На проверке']);
 if(/образование/.test(k))return pick(sampleMap.education);if(/профессия|должность/.test(k))return pick(sampleMap.profession);
 if(/_no|number|serial|vin|sku|document|policy|license|номер|код|паспорт|полис|лицензи/.test(k))return 'DEMO-'+code;
 if(prof==='technical')return 'TEST-'+code;
 if(/марка|модель|brand|model/.test(k))return pick(demoCompany)+' '+(10+h%90)+'-'+n;
 if(/название|наименование|title|name/.test(k))return prof==='short'?pick(demoCompany)+'-'+n:pick(demoCompany)+' / '+t.label+' '+code.slice(0,4)+'-'+n;
 return prof==='short'?f.label+' '+code.slice(0,4)+'-'+n:f.label+' — '+pick(demoCompany)+' '+code.slice(0,4)+'-'+n;
};
const projectPalettes={
 navy:['#f0f4fa','#ffffff','#20334c','#2459a6','#dae9ff','#e9eff8'],
 teal:['#eaf6f3','#ffffff','#143e39','#087d70','#c7efe6','#e1f4ef'],
 violet:['#f4effb','#ffffff','#35254c','#7450a8','#e6d9fc','#f2eafb'],
 forest:['#eff5eb','#ffffff','#263b26','#3f773e','#dbeacb','#e8f1e4'],
 amber:['#fcf3e5','#fffdf8','#493620','#a66016','#f5e1b5','#fbedd7'],
 dark:['#202735','#2a3445','#f1f5fb','#447bcc','#456082','#323d50']
};
function designConfig(theme=$('appTheme').value,layout=$('appLayout').value,seed=$('dataSeed').value,title=current.title){
 let h=seedHash(seed+'|'+title+'|design'),keys=Object.keys(projectPalettes);
 let selected=keys.includes(theme)?theme:keys[h%keys.length],layouts=['toolbar','sidebar','stacked'];
 const colors=[...projectPalettes[selected]];
 if(theme==='auto'||!keys.includes(theme)){const raw=colors[3].slice(1),factor=.77+((h>>>17)%24)/100;colors[3]='#'+[0,2,4].map(i=>Math.round(parseInt(raw.slice(i,i+2),16)*factor).toString(16).padStart(2,'0')).join('')}
 return {theme:selected,layout:layouts.includes(layout)?layout:layouts[(h>>>9)%layouts.length],colors,rowHeight:27+(h>>>23)%9,fontSize:10+(h>>>27)%3};
}
const basePython=python;
python=function(kind){
 let code=basePython(kind),d=designConfig(),[bg,panel,ink,accent,soft,alt]=d.colors,sidebar=d.layout==='sidebar',stack=d.layout==='stacked';
 if(kind==='tk'){
  code=code.replace('rowheight=30,font=("Segoe UI",10)','rowheight='+d.rowHeight+',font=("Segoe UI",'+d.fontSize+')');
  code=code.replace('root.geometry("1050x650")','root.geometry("1120x700"); root.minsize(650,420); root.configure(bg='+J(bg)+')');
  code=code.replace('style.configure("TButton",padding=7)', 'style.configure("TButton",padding=7,background='+J(accent)+',foreground="white")\n        style.map("TButton",background=[("active",'+J(accent)+'),("disabled",'+J(alt)+')],foreground=[("disabled",'+J(ink)+')])\n        style.configure("TFrame",background='+J(bg)+')\n        style.configure("TLabel",background='+J(bg)+',foreground='+J(ink)+')\n        style.configure("Treeview",background='+J(panel)+',fieldbackground='+J(panel)+',foreground='+J(ink)+')\n        style.configure("Treeview.Heading",background='+J(accent)+',foreground="white")\n        style.map("Treeview",background=[("selected",'+J(accent)+')],foreground=[("selected","white")])');
  code=code.replace('for row in rows:self.tree.insert("","end",values=', 'self.tree.tag_configure("alternate",background='+J(alt)+')\n        for idx,row in enumerate(rows):self.tree.insert("","end",tags=("alternate",) if idx%2 else (),values=');
  if(sidebar)code=code.replace('bar.pack(fill="x")','bar.pack(side="left",fill="y")').replace('self.selector.pack(side="left",padx=(0,8))','self.selector.pack(fill="x",pady=4)').replace('entry.pack(side="left")','entry.pack(fill="x",pady=4)').replace('.pack(side="left",padx=4)','.pack(fill="x",pady=4)').replace('.pack(side="left",padx=2)','.pack(fill="x",pady=3)');
  if(stack)code=code.replace('for label, fn, allowed in [','actions=ttk.Frame(root,padding=(16,0,16,10)); actions.pack(fill="x")\n        for label, fn, allowed in [').replace('ttk.Button(bar,text=label','ttk.Button(actions,text=label');
 }else{
  const sheet='QWidget{background:'+bg+';color:'+ink+';font-size:'+(d.fontSize+2)+'px} QPushButton{padding:7px 10px;background:'+accent+';color:white;border:0;border-radius:6px} QPushButton:disabled{background:'+alt+';color:'+ink+'} QLineEdit,QComboBox{background:'+panel+';color:'+ink+';padding:6px;border:1px solid '+soft+';border-radius:5px} QHeaderView::section{background:'+accent+';color:white;padding:8px} QTableWidget{background:'+panel+';alternate-background-color:'+alt+';gridline-color:'+soft+';selection-background-color:'+accent+';selection-color:white}';
  code=code.replace(/app.setStyleSheet\(".*?"\)/,'app.setStyleSheet('+J(sheet)+')');
  if(sidebar)code=code.replace('bar=QHBoxLayout();layout.addLayout(bar)','body=QHBoxLayout();layout.addLayout(body,1);bar=QVBoxLayout();body.addLayout(bar);bar.setSpacing(8)').replace('layout.addWidget(self.grid)','bar.addStretch();body.addWidget(self.grid,1)');
  if(stack)code=code.replace('for text, fn, allowed in [','actions=QHBoxLayout();layout.addLayout(actions)\n        for text, fn, allowed in [').replace('bar.addWidget(b)','actions.addWidget(b)');
 }
 return code;
};
persist();
