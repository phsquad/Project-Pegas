/* Six optional read-only tools, parameterized by the selected schema. */
const featureIds=['summary','filter','related','card','group','html'];
function enabledFeatures(value=$('appFeatures').value){return featureIds.filter(id=>String(value||'').split(',').includes(id))}
function featureDefinitions(d=current){
 const ts=d?.tables||[],first=ts[0]?.label||'Таблица',last=ts.at(-1)?.label||'Записи';
 const numeric=ts.flatMap(t=>t.fields.filter(f=>!f.ref&&['int','real'].includes(f.type)).map(f=>f.label));
 const field=ts.flatMap(t=>t.fields.filter(f=>!f.ref&&f.type==='text').map(f=>f.label))[0]||'ID';
 const relations=ts.flatMap(t=>t.fields.filter(f=>f.ref).map(f=>[t.label,ts.find(x=>x.name===f.ref)?.label])).filter(r=>r[1]);
 return [
 {id:'summary',title:'Сводка и показатели',detail:'Подсчёт записей по всем таблицам'+(numeric.length?', а также минимум, максимум, среднее и сумма по числовым полям выбранной таблицы (например, «'+numeric[0]+'»).':'.')},
 {id:'filter',title:'Расширенный фильтр',detail:'Выбор поля и поиск по его значению, например «'+field+'». Результат выводится в отдельном окне без изменения базы.'},
 {id:'related',title:'Связанные записи',detail:relations.length?'Показывает связанные объекты выбранной строки, например «'+relations[0][0]+'» ↔ «'+relations[0][1]+'».':'Показывает прямые связи по FK, если они заданы; иначе сообщает об их отсутствии.'},
 {id:'card',title:'Карточка записи',detail:'Открывает подробные сведения по выделенной записи, например из таблицы «'+first+'», с названиями каждого поля.'},
 {id:'group',title:'Группировка и частоты',detail:'Подсчитывает, сколько записей приходится на каждое значение выбранного поля, например в «'+last+'».'},
 {id:'html',title:'Отчёт HTML',detail:'Сохраняет локальный HTML-отчёт с количеством записей, показателями и данными выбранной таблицы. Открывается в браузере.'}
 ];
}
const extraCore=String.raw`
def feature_fields(t):
    return [{"name":"id","label":"ID"}]+t["fields"]

def feature_table_text(t, rows, limit=100):
    lines = [" | ".join(f["label"] for f in feature_fields(t))]
    lines.extend(" | ".join("—" if v is None else str(v) for v in r) for r in rows[:limit])
    if len(rows)>limit: lines.append(f"Показано {limit} из {len(rows)} строк")
    if not rows: lines.append("Нет записей")
    return "\n".join(lines)

def feature_summary(t):
    lines=["Число записей по таблицам:"]
    with connect() as db:
        for obj in SCHEMA:
            count=db.execute("SELECT COUNT(*) FROM "+qi(obj["name"])).fetchone()[0]
            lines.append(f"{obj['label']}: {count}")
        lines.append("\nЧисловые показатели — "+t["label"]+":")
        numeric=[f for f in t["fields"] if f["type"] in ("int","real") and not f.get("ref")]
        if not numeric:lines.append("В выбранной таблице нет числовых показателей.")
        for f in numeric:
            col=qi(f["name"])
            a=db.execute(f"SELECT MIN({col}), MAX({col}), AVG({col}), SUM({col}) FROM "+qi(t["name"])).fetchone()
            fmt=lambda v: "—" if v is None else f"{v:.2f}"
            lines.append(f"{f['label']}: мин {fmt(a[0])}; макс {fmt(a[1])}; среднее {fmt(a[2])}; сумма {fmt(a[3])}")
    return "\n".join(lines)

def feature_filter(t, field, term):
    names=columns(t); idx=names.index(field)
    rows=[r for r in query(t) if term.casefold() in str(r[idx] if r[idx] is not None else "").casefold()]
    return f"Найдено: {len(rows)}\n"+feature_table_text(t, rows)

def feature_card(t,row):
    return "\n".join(f"{f['label']}: {v if v is not None else '—'}" for f,v in zip(feature_fields(t),row))

def feature_related(t,row):
    lines=[]
    with connect() as db:
        for i,f in enumerate(t["fields"],1):
            if f.get("ref"):
                target=next(obj for obj in SCHEMA if obj["name"]==f["ref"])
                rows=db.execute("SELECT "+", ".join(map(qi,columns(target)))+" FROM "+qi(target["name"])+" WHERE id=?", (row[i],)).fetchall()
                lines.append("Родитель: "+target["label"]+"\n"+feature_table_text(target,rows))
        for child in SCHEMA:
            for f in child["fields"]:
                if f.get("ref")==t["name"]:
                    rows=db.execute("SELECT "+", ".join(map(qi,columns(child)))+" FROM "+qi(child["name"])+" WHERE "+qi(f["name"])+"=? ORDER BY id", (row[0],)).fetchall()
                    lines.append("Зависимые записи: "+child["label"]+" / "+f["label"]+"\n"+feature_table_text(child,rows))
    return "\n\n".join(lines) or "Прямых связей для выбранной записи не задано."

def feature_group(t,field):
    if field not in columns(t):raise ValueError("Неизвестное поле")
    col=qi(field)
    with connect() as db:
        rows=db.execute("SELECT "+col+", COUNT(*) FROM "+qi(t["name"])+" GROUP BY "+col+" ORDER BY COUNT(*) DESC, "+col).fetchall()
    return "\n".join(f"{v if v is not None else 'NULL'}: {n}" for v,n in rows[:100]) or "Нет записей."

def feature_html(t,target):
    from html import escape
    path=Path(target).resolve()
    if path == DB.resolve() or path.suffix.lower() not in (".html",".htm"):raise ValueError("Выберите отдельный файл .html")
    esc=lambda v:escape("—" if v is None else str(v))
    rows=query(t)
    head="".join("<th>"+esc(f["label"])+"</th>" for f in feature_fields(t))
    body="".join("<tr>"+"".join("<td>"+esc(v)+"</td>" for v in r)+"</tr>" for r in rows)
    html="<!doctype html><html lang='ru'><meta charset='utf-8'><title>"+esc(TITLE)+"</title><style>body{font:15px system-ui;margin:32px;color:#18323a}table{border-collapse:collapse;width:100%}td,th{border:1px solid #cbd6da;padding:8px;text-align:left}th{background:#e5f0f3}pre{white-space:pre-wrap;background:#f2f6f7;padding:15px}</style><h1>"+esc(TITLE)+"</h1><h2>Показатели</h2><pre>"+esc(feature_summary(t))+"</pre><h2>"+esc(t["label"])+"</h2><p>Записей: "+str(len(rows))+"</p><table><thead><tr>"+head+"</tr></thead><tbody>"+body+"</tbody></table></html>"
    path.write_text(html,encoding="utf-8")
`;
const tkMethods=String.raw`
    def feature_show(self,title,text):
        dlg=tk.Toplevel(self.root);dlg.title(title);dlg.geometry("800x460");dlg.transient(self.root)
        outer=ttk.Frame(dlg,padding=10);outer.pack(fill="both",expand=True)
        ttk.Label(outer,text=title,font=("Segoe UI",13,"bold")).pack(anchor="w",pady=(0,8))
        box=ttk.Frame(outer);box.pack(fill="both",expand=True)
        area=tk.Text(box,wrap="word",font=("Consolas",10));scroll=ttk.Scrollbar(box,command=area.yview)
        area.configure(yscrollcommand=scroll.set);scroll.pack(side="right",fill="y");area.pack(fill="both",expand=True)
        area.insert("1.0",text);area.configure(state="disabled")
        ttk.Button(outer,text="Закрыть",command=dlg.destroy).pack(anchor="e",pady=6)
    def feature_choose(self,t):
        fs=feature_fields(t)
        dlg=tk.Toplevel(self.root);dlg.title("Выберите поле");dlg.transient(self.root);dlg.grab_set()
        outer=ttk.Frame(dlg,padding=12);outer.pack(fill="both",expand=True)
        combo=ttk.Combobox(outer,state="readonly",values=[f["label"] for f in fs]);combo.pack(fill="x");combo.current(0)
        result=[]
        def accept():
            result.append(fs[combo.current()]["name"]);dlg.destroy()
        ttk.Button(outer,text="Выбрать",command=accept).pack(pady=8)
        dlg.wait_window();return result[0] if result else None
    def feature_run(self,ident):
        try:
            t=self.table();spec=next(f for f in APP_FEATURES if f["id"]==ident);title=spec["title"]
            if ident=="summary":self.feature_show(title,feature_summary(t))
            elif ident in ("related","card"):
                row=self.selected()
                if row:self.feature_show(title,feature_related(t,row) if ident=="related" else feature_card(t,row))
            elif ident in ("filter","group"):
                field=self.feature_choose(t)
                if field is None:return
                if ident=="filter":
                    term=simpledialog.askstring(title,"Введите фрагмент значения",parent=self.root)
                    if term is None:return
                    text=feature_filter(t,field,term)
                else:text=feature_group(t,field)
                self.feature_show(title,text)
            elif ident=="html":
                path=filedialog.asksaveasfilename(defaultextension=".html",filetypes=[("HTML","*.html")])
                if path:feature_html(t,path);messagebox.showinfo(title,"Отчёт сохранён: "+path)
        except Exception as exc:messagebox.showerror("Ошибка",str(exc),parent=self.root)
    def feature_help(self):
        self.feature_show("Назначение инструментов","\n\n".join(f["title"]+"\n"+f["detail"] for f in APP_FEATURES))
`;
const qtMethods=String.raw`
    def feature_show(self,title,text):
        d=QDialog(self);d.setWindowTitle(title);d.resize(800,460);layout=QVBoxLayout(d)
        info=QLabel(title);info.setStyleSheet("font-weight:bold;font-size:16px");layout.addWidget(info)
        area=QPlainTextEdit();area.setReadOnly(True);area.setPlainText(text);layout.addWidget(area)
        close=QPushButton("Закрыть");close.clicked.connect(d.accept);layout.addWidget(close);d.exec()
    def feature_choose(self,t):
        fs=feature_fields(t);labels=[f"{f['label']} ({f['name']})" for f in fs]
        selected,ok=QInputDialog.getItem(self,"Выбор поля","Поле",labels,0,False)
        return fs[labels.index(selected)]["name"] if ok else None
    def feature_run(self,ident):
        try:
            t=self.table();spec=next(f for f in APP_FEATURES if f["id"]==ident);title=spec["title"]
            if ident=="summary":self.feature_show(title,feature_summary(t))
            elif ident in ("related","card"):
                row=self.selected()
                if row:self.feature_show(title,feature_related(t,row) if ident=="related" else feature_card(t,row))
            elif ident in ("filter","group"):
                field=self.feature_choose(t)
                if field is None:return
                if ident=="filter":
                    term,ok=QInputDialog.getText(self,title,"Введите фрагмент значения")
                    if not ok:return
                    text=feature_filter(t,field,term)
                else:text=feature_group(t,field)
                self.feature_show(title,text)
            elif ident=="html":
                path,_=QFileDialog.getSaveFileName(self,title,"report.html","HTML (*.html)")
                if path:
                    if not path.lower().endswith((".html",".htm")):path+=".html"
                    feature_html(t,path);QMessageBox.information(self,title,"Отчёт сохранён: "+path)
        except Exception as exc:QMessageBox.critical(self,"Ошибка",str(exc))
    def feature_help(self):
        self.feature_show("Назначение инструментов","\n\n".join(f["title"]+"\n"+f["detail"] for f in APP_FEATURES))
`;
const pythonBeforeExtras=python;
python=function(kind){
 let code=pythonBeforeExtras(kind),selected=featureDefinitions().filter(f=>enabledFeatures().includes(f.id)),design=designConfig(),side=design.layout==='sidebar';
 // Always show a concise actual overview in the native program.
 if(kind==='tk'){
  code=code.replace('ttk.Label(header,text=role).pack(side="right")','ttk.Label(header,text=role).pack(side="right")\n        ttk.Label(root,text=f"Рабочее пространство · {len(SCHEMA)} таблиц · выберите таблицу для просмотра",padding=(16,2,16,6)).pack(fill="x")');
  code=code.replace('self.status.configure(text=f"Записей: {len(rows)}   |   {DB.name}")','self.status.configure(text=f"{t[\'label\']}   |   Записей: {len(rows)}   |   {DB.name}")');
 }else{
  code=code.replace('layout.addLayout(head)','layout.addLayout(head)\n        subtitle=QLabel(f"Рабочее пространство · {len(SCHEMA)} таблиц · выберите таблицу для просмотра");layout.addWidget(subtitle)');
  code=code.replace('f"Записей: {len(rows)}   |   {DB.name}"','f"{t[\'label\']}   |   Записей: {len(rows)}   |   {DB.name}"');
 }
 if(!selected.length)return code;
 const common='\nAPP_FEATURES = json.loads('+J(J(selected))+')\n'+extraCore+'\n';
 if(kind==='tk'){
  code=code.replace('import tkinter as tk',common+'\nimport tkinter as tk');
  const box=side?'bar':'root',columns=side?1:3;
  const panel='        feature_box=ttk.LabelFrame('+box+',text="Дополнительные инструменты",padding=7);feature_box.pack(fill="x",padx=5,pady=4)\n        for idx,spec in enumerate(APP_FEATURES):\n            ttk.Button(feature_box,text=spec["title"],command=lambda ident=spec["id"]:self.feature_run(ident)).grid(row=idx//'+columns+',column=idx%'+columns+',sticky="ew",padx=2,pady=2)\n        ttk.Button(feature_box,text="Назначение функций",command=self.feature_help).grid(row=(len(APP_FEATURES)+'+(columns-1)+')//'+columns+',column=0,columnspan='+columns+',sticky="ew",pady=3)\n';
  code=code.replace('        box=ttk.Frame(root',panel+'        box=ttk.Frame(root');
  code=code.replace('    def table(self):',tkMethods+'\n    def table(self):');
 }else{
  code=code.replace('from PyQt6.QtWidgets import (',common+'\nfrom PyQt6.QtWidgets import (QGridLayout,QPlainTextEdit,');
  const panel='        featureLayout=QGridLayout();'+(side?'bar':'layout')+'.addLayout(featureLayout)\n        for idx,spec in enumerate(APP_FEATURES):\n            b=QPushButton(spec["title"]);b.setToolTip(spec["detail"]);b.clicked.connect(lambda checked=False,ident=spec["id"]:self.feature_run(ident));featureLayout.addWidget(b,idx//'+(side?1:3)+',idx%'+(side?1:3)+')\n        helpButton=QPushButton("Назначение функций");helpButton.clicked.connect(self.feature_help);featureLayout.addWidget(helpButton,(len(APP_FEATURES)+'+(side?0:2)+')//'+(side?1:3)+',0,1,'+(side?1:3)+')\n';
  code=code.replace('        self.grid=QTableWidget()',panel+'        self.grid=QTableWidget()');
  code=code.replace('    def table(self):',qtMethods+'\n    def table(self):');
 }
 return code;
};
const baseReportParts=reportParts;
reportParts=function(){const parts=baseReportParts();const features=featureDefinitions().filter(f=>enabledFeatures().includes(f.id));if(features.length)parts.splice(parts.findIndex(p=>p.h==='6. Защита информации и права доступа'),0,{h:'Дополнительные инструменты приложения',p:'Выбранные функции доступны для просмотра и анализа данных. Они не изменяют таблицы.',table:[['Функция','Назначение'],...features.map(f=>[f.title,f.detail])]});return parts};
