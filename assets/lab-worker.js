importScripts('../vendor/sql-wasm.js');
const engine = initSqlJs({locateFile: f => '../vendor/'+f});
const DEMO = `PRAGMA foreign_keys=ON;
CREATE TABLE categories(id INTEGER PRIMARY KEY,name TEXT NOT NULL UNIQUE);
CREATE TABLE products(id INTEGER PRIMARY KEY,name TEXT NOT NULL,category_id INTEGER REFERENCES categories(id),price REAL NOT NULL CHECK(price>=0),stock INTEGER NOT NULL CHECK(stock>=0));
CREATE TABLE orders(id INTEGER PRIMARY KEY, created_at TEXT NOT NULL);
CREATE TABLE order_items(order_id INTEGER REFERENCES orders(id),product_id INTEGER REFERENCES products(id),qty INTEGER CHECK(qty>0),unit_price REAL CHECK(unit_price>=0),PRIMARY KEY(order_id,product_id));
INSERT INTO categories VALUES(1,'Канцелярия'),(2,'Техника'),(3,'Пустая категория');
INSERT INTO products VALUES(1,'Ручка',1,50,12),(2,'Тетрадь',1,150,4),(3,'Клавиатура',2,1800,3),(4,'Мышь',2,900,0),(5,'Папка',1,200,7);
INSERT INTO orders VALUES(1,'2026-01-15'),(2,'2026-01-16');
INSERT INTO order_items VALUES(1,1,2,50),(1,3,1,1800),(2,2,4,150);`;
let db;
function reset(SQL,bytes){if(db)db.close();db=bytes?new SQL.Database(new Uint8Array(bytes)):new SQL.Database();db.run('PRAGMA foreign_keys=ON');if(!bytes)db.run(DEMO)}
function describe(){return db.exec("SELECT name,sql FROM sqlite_master WHERE type IN ('table','view') AND name NOT LIKE 'sqlite_%' ORDER BY name")[0]?.values||[]}
self.onmessage=async({data:m})=>{try{
 const SQL=await engine;if(!db)reset(SQL);
 if(m.type==='reset'){reset(SQL,m.bytes);postMessage({ok:true,schema:describe(),message:'База загружена'});return}
 if(m.type==='export'){let bytes=db.export();db.run('PRAGMA foreign_keys=ON');postMessage({ok:true,bytes},[bytes.buffer]);return}
 if(m.type==='schema'){postMessage({ok:true,schema:describe()});return}
 if(m.type!=='run')throw Error('Неизвестная команда');
 if(m.sql.length>150000)throw Error('Скрипт слишком большой (максимум 150 000 символов).');
 const results=[];const iter=db.iterateStatements(m.sql);
 try{for(const stmt of iter){const columns=stmt.getColumnNames(),values=[];let truncated=false;
   while(stmt.step()){if(values.length<200)values.push(stmt.get().map(v=>v instanceof Uint8Array?'BLOB ('+v.length+' байт)':v));else {truncated=true;break}}
   if(columns.length)results.push({columns,values,truncated});
   else results.push({changes:db.getRowsModified()});
   if(results.length>=50)throw Error('Не более 50 выражений за один запуск.');
 }}finally{iter.return?.()}
 postMessage({ok:true,results,schema:describe(),message:'Выполнено. Данные находятся только в учебной базе.'});
 }catch(e){postMessage({ok:false,message:e.message||String(e)})}};
