/* OS-specific setup and a standalone database bootstrap command. */
function targetSystem(value=$('targetOS').value){return ['mint','windows','mac'].includes(value)?value:'mint'}
function setupGuide(os=targetSystem(),framework=$('framework').value,mode=databaseExportMode()){
 const mint=os==='mint',win=os==='windows',py=win?'py':'python3',venv=win?'.venv\\Scripts\\python':'.venv/bin/python';
 const app=framework==='qt'?'app_pyqt6.py':'app_tkinter.py';
 const install=mint?['sudo apt update','sudo apt install python3 python3-venv python3-tk sqlite3']:win?['Установите Python 3 с python.org, включите добавление в PATH.']:['Установите Python 3 с python.org или через ваш пакетный менеджер.'];
 const commands=framework==='qt'?[...install,py+' -m venv .venv',venv+' -m pip install PyQt6',venv+' '+app]:[...install,py+' '+app];
 const db=mode==='db'||mode==='both'?'В ZIP уже есть database.db.':mode==='sql'?'В ZIP есть SQL; готового файла БД нет.':'В ZIP нет файлов БД и SQL.';
 return {os:mint?'Linux Mint':win?'Windows':'macOS',commands,bootstrap:py+' '+app+' --init-db',db,
 dbeaverDb:'Создайте подключение Database → New Database Connection → SQLite. В поле Path укажите полный путь к database.db (или существующему .sqlite). Нажмите Test Connection / Finish. При первом подключении может понадобиться загрузка драйвера. Раскройте Tables, обновите F5, откройте нужную таблицу → Data.',
 dbeaverSql:'Создайте отдельное SQLite-подключение к новому файлу database.db. Откройте SQL Editor → New SQL Script и загрузите файл с диска (Ctrl+Alt+Shift+O) или вставьте его содержимое. Для DBeaver используйте dbeaver_setup.sql, если он имеется. Проверьте подключение и Auto-commit, снимите выделение, выполните весь скрипт через Alt+X (или SQL Editor → Execute SQL Script). При выключенном Auto-commit подтвердите Commit после успешного выполнения. Обновите Tables (F5). Для schema.sql с BEGIN/COMMIT надёжная альтернатива в Linux: sqlite3 database.db < schema.sql. Для других ОС используйте --init-db или установленную SQLite CLI.',
 installDbeaver:mint?'Скачайте официальный .deb с dbeaver.io/download/ и откройте его в менеджере пакетов Mint или выполните sudo apt install ./dbeaver-ce_<версия>_amd64.deb из папки загрузки (замените имя на фактическое). Запустите DBeaver из меню приложений.':win?'Скачайте установщик с dbeaver.io/download/ и запустите DBeaver.':'Скачайте пакет для своей архитектуры с dbeaver.io/download/ и откройте DBeaver.'};
}
function guideText(os=targetSystem(),framework=$('framework').value,mode=databaseExportMode()){
 const g=setupGuide(os,framework,mode);
 return [g.os+' — запуск проекта','Распакуйте архив в отдельную папку, откройте её в файловом менеджере и терминале. В Linux Mint: правой кнопкой → Open in Terminal / Открыть в терминале. Не запускайте файлы из ZIP.',...g.commands,'','Восстановление только базы, без GUI и установки PyQt6:',g.bootstrap,g.db,'Если база отсутствует либо пуста (нет пользовательских таблиц), команда создаст database.db из встроенной схемы и демонстрационных данных. Уже существующие записи не добавляются повторно и не перезаписываются. При несовпадении структуры сохраните файл отдельно. Изменённые или удалённые пользовательские данные не восстанавливаются без резервной копии.','','Установка DBeaver: '+g.installDbeaver,'','Если есть .db или .sqlite: '+g.dbeaverDb,'','Если есть .sql: '+g.dbeaverSql,'','Проверка: SELECT name FROM sqlite_master WHERE type = \'table\'; PRAGMA integrity_check; PRAGMA foreign_key_check; В verify.sql столбец «Совпадения без ID» показывает одинаковые наборы полей; это диагностика, не автоматическое удаление.','Официальные инструкции: https://dbeaver.com/docs/dbeaver/Installation/ ; https://dbeaver.com/docs/dbeaver/SQL-Editor/ ; https://dbeaver.com/docs/dbeaver/Shortcuts/'].join('\n');
}
const beforeMintPython=python;
python=function(kind){
 let code=beforeMintPython(kind);
 const marker=kind==='tk'?'import tkinter as tk':'from PyQt6.QtWidgets import (';
 return code.replace(marker,'# CLI: создать/проверить базу без GUI и сторонних пакетов\nif __name__ == "__main__" and "--init-db" in sys.argv:\n    try:\n        init(); print("База готова:", DB)\n    except Exception as exc:\n        print("Ошибка базы:", exc, file=sys.stderr); sys.exit(1)\n    sys.exit(0)\n\n'+marker)
};
const beforeMintReadme=readme;
readme=function(){
 const c=cfg(),mode=databaseExportMode();
 // Use one coherent OS-specific guide rather than repeated, contradictory instructions.
 return 'ПРОЕКТ: '+current.title+'\nБилет №'+c.ticket+' | '+c.student+' | '+c.group+'\n\n'+guideText()+'\n\nОтчёт: откройте report.docx, добавьте собственные скриншоты фактической проверки.\n'+(c.security==='roles'?'Учебные роли: admin / admin123; operator / operator123; viewer / viewer123. Роли проверяются только приложением.\n':'Вход отключён.\n')+'Данные вымышлены. Дополнительные требования: '+c.notes+'\n';
};
const beforeMintReport=reportParts;
reportParts=function(){
 const parts=beforeMintReport(),p=parts.find(x=>x.h==='7. Проверка работы');
 if(p)p.p='При отсутствии файла БД запустить Python с --init-db. Открыть database.db в DBeaver, проверить таблицы и связи через ER Diagram. Запустить приложение и проверить просмотр данных, корректное добавление, отклонение неверного ввода, запрет удаления связанной записи, изменение и экспорт. Выполнить PRAGMA integrity_check; и PRAGMA foreign_key_check;.';
 return parts;
};
function uniqueTicketResults(results){
 const groups=new Map();
 for(const x of results){
  const k=J([projectTopic(x.d).toLowerCase(),x.d.tables]);
  const prev=groups.get(k);
  if(!prev||x.d.official&&!prev.d.official)groups.set(k,x);
 }
 return [...groups.values()];
}
