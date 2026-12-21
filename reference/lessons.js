const ULTIMATE_LESSONS = [
  {
    "category": "SQL",
    "title": "SELECT — выборка и псевдонимы",
    "keywords": "SQL SELECT — выборка и псевдонимы",
    "steps": [
      "Выбирайте только необходимые столбцы; AS задаёт имя в результате. Таблица products из учебной песочницы имеет id, name, category_id, price, stock. Сначала FROM, затем WHERE, затем SELECT, затем сортировка."
    ],
    "code": "SELECT id, name AS \"Товар\", price FROM products ORDER BY price DESC;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "WHERE — фильтрация, сравнения и логика",
    "keywords": "SQL WHERE — фильтрация, сравнения и логика",
    "steps": [
      "Используйте AND, OR и NOT; скобки явно задают приоритет. BETWEEN включает обе границы. IN удобен для списка значений."
    ],
    "code": "SELECT * FROM products\nWHERE price BETWEEN 100 AND 2000 AND (stock > 0 OR category_id IN (1, 2));",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "LIKE, NULL и COALESCE",
    "keywords": "SQL LIKE, NULL и COALESCE",
    "steps": [
      "% соответствует любой последовательности, _ одному символу. NULL проверяется IS NULL, а не = NULL. COALESCE возвращает первое не-NULL значение. SQLite имеет особенности регистра для кириллицы."
    ],
    "code": "SELECT name, COALESCE(stock, 0) AS quantity\nFROM products WHERE name LIKE '%ка%' OR stock IS NULL;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "ORDER BY, LIMIT, OFFSET, DISTINCT",
    "keywords": "SQL ORDER BY, LIMIT, OFFSET, DISTINCT",
    "steps": [
      "ASC по возрастанию, DESC по убыванию. LIMIT ограничивает выдачу; OFFSET пропускает строки. Для стабильной пагинации добавьте уникальный id в ORDER BY."
    ],
    "code": "SELECT DISTINCT category_id FROM products;\nSELECT * FROM products ORDER BY price DESC, id LIMIT 5 OFFSET 0;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "Агрегаты COUNT, SUM, AVG, MIN, MAX",
    "keywords": "SQL Агрегаты COUNT, SUM, AVG, MIN, MAX",
    "steps": [
      "COUNT(*) считает строки, COUNT(column) только непустые значения. AVG игнорирует NULL. SUM по пустому набору возвращает NULL."
    ],
    "code": "SELECT COUNT(*) AS items, SUM(stock) AS total_stock,\n       ROUND(AVG(price), 2) AS average_price, MIN(price), MAX(price)\nFROM products;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "GROUP BY и HAVING",
    "keywords": "SQL GROUP BY и HAVING",
    "steps": [
      "GROUP BY формирует группы. WHERE фильтрует строки до группировки, HAVING — группы после неё. Выбирайте агрегаты и столбцы группировки."
    ],
    "code": "SELECT category_id, COUNT(*) AS n, SUM(stock) AS total\nFROM products WHERE price > 0\nGROUP BY category_id HAVING COUNT(*) >= 2 ORDER BY total DESC;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "INNER JOIN и LEFT JOIN",
    "keywords": "SQL INNER JOIN и LEFT JOIN",
    "steps": [
      "INNER JOIN возвращает совпадения. LEFT JOIN сохраняет все строки левой таблицы, даже без пары. Соединяйте PK и FK; условие на правой таблице в WHERE может убрать пустые пары."
    ],
    "code": "SELECT c.name AS category, p.name AS product\nFROM categories c LEFT JOIN products p ON p.category_id = c.id;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "Соединение трёх таблиц",
    "keywords": "SQL Соединение трёх таблиц",
    "steps": [
      "Таблица order_items связывает orders и products. Сумма строки равна количеству × цене на момент заказа. Не используйте текущую цену товара для старых продаж."
    ],
    "code": "SELECT o.id, p.name, i.qty, i.unit_price, i.qty*i.unit_price AS total\nFROM orders o JOIN order_items i ON i.order_id=o.id\nJOIN products p ON p.id=i.product_id;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "Подзапросы и EXISTS",
    "keywords": "SQL Подзапросы и EXISTS",
    "steps": [
      "Скалярный подзапрос должен возвращать одно значение. EXISTS проверяет наличие строки; NOT EXISTS надёжнее NOT IN при возможных NULL."
    ],
    "code": "SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products);\nSELECT name FROM categories c WHERE NOT EXISTS (SELECT 1 FROM products p WHERE p.category_id=c.id);",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "CASE и вычисляемые столбцы",
    "keywords": "SQL CASE и вычисляемые столбцы",
    "steps": [
      "CASE формирует значение по условию, не изменяя данные. Деление на ноль предотвращайте NULLIF. ROUND округляет отображаемый результат."
    ],
    "code": "SELECT name, price*stock AS inventory_value,\n CASE WHEN stock=0 THEN 'Нет' WHEN stock<5 THEN 'Мало' ELSE 'Есть' END AS status\nFROM products;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "UNION и UNION ALL",
    "keywords": "SQL UNION и UNION ALL",
    "steps": [
      "Обе выборки должны иметь одинаковое количество совместимых столбцов. UNION удаляет дубликаты, UNION ALL сохраняет их."
    ],
    "code": "SELECT name AS label FROM products\nUNION ALL SELECT name FROM categories ORDER BY label;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "INSERT, UPDATE, DELETE — CRUD",
    "keywords": "SQL INSERT, UPDATE, DELETE — CRUD",
    "steps": [
      "Указывайте столбцы при INSERT. Перед изменением выполните SELECT с тем же WHERE. Для эксперимента выполните транзакцию с ROLLBACK."
    ],
    "code": "BEGIN;\nINSERT INTO products(name,category_id,price,stock) VALUES ('Тест',1,99,3);\nUPDATE products SET stock=stock+1 WHERE name='Тест';\nDELETE FROM products WHERE name='Тест';\nROLLBACK;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "CREATE TABLE и ограничения",
    "keywords": "SQL CREATE TABLE и ограничения",
    "steps": [
      "PRIMARY KEY идентифицирует строку. NOT NULL требует значение, UNIQUE исключает дубликаты, CHECK проверяет условие, DEFAULT задаёт значение при отсутствии. В SQLite включайте внешние ключи отдельно."
    ],
    "code": "CREATE TABLE IF NOT EXISTS suppliers (\n id INTEGER PRIMARY KEY,\n name TEXT NOT NULL UNIQUE,\n phone TEXT,\n rating INTEGER DEFAULT 0 CHECK(rating BETWEEN 0 AND 5)\n);",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "FOREIGN KEY и ON DELETE",
    "keywords": "SQL FOREIGN KEY и ON DELETE",
    "steps": [
      "Ссылка должна вести на уникальный ключ. RESTRICT запрещает удаление родителя, CASCADE удаляет зависимые строки, SET NULL требует допуска NULL. Выбирайте действие по предметной области."
    ],
    "code": "PRAGMA foreign_keys=ON;\nCREATE TABLE IF NOT EXISTS shipments(\n id INTEGER PRIMARY KEY,\n product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,\n qty INTEGER NOT NULL CHECK(qty>0)\n);",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "ALTER TABLE и миграции",
    "keywords": "SQL ALTER TABLE и миграции",
    "steps": [
      "Добавление простого столбца возможно через ADD COLUMN. Для изменения существующих ограничений SQLite часто нужна новая таблица и перенос данных. Сначала резервная копия."
    ],
    "code": "CREATE TABLE IF NOT EXISTS demo_migration(id INTEGER PRIMARY KEY, title TEXT);\nALTER TABLE demo_migration ADD COLUMN note TEXT DEFAULT '';",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "VIEW — представление",
    "keywords": "SQL VIEW — представление",
    "steps": [
      "Представление сохраняет запрос, а не независимую копию данных. Используйте для отчётов; обычное представление SQLite без INSTEAD OF-триггера не редактируется."
    ],
    "code": "CREATE VIEW IF NOT EXISTS available_products AS\nSELECT id,name,price,stock FROM products WHERE stock>0;\nSELECT * FROM available_products;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "INDEX и EXPLAIN QUERY PLAN",
    "keywords": "SQL INDEX и EXPLAIN QUERY PLAN",
    "steps": [
      "Индекс ускоряет фильтрацию и JOIN, но замедляет изменения и занимает место. Индексируйте поля внешних ключей и проверяйте фактический план. Не создавайте индексы вслепую."
    ],
    "code": "CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);\nEXPLAIN QUERY PLAN SELECT * FROM products WHERE category_id=1;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "Триггер — автоматическое действие",
    "keywords": "SQL Триггер — автоматическое действие",
    "steps": [
      "Триггер выполняется при событии таблицы. NEW содержит новую, OLD старую строку. Не дублируйте ограничения, которые можно выразить CHECK."
    ],
    "code": "CREATE TABLE IF NOT EXISTS price_log(product_id INTEGER, old_price REAL, new_price REAL);\nCREATE TRIGGER IF NOT EXISTS log_price AFTER UPDATE OF price ON products\nWHEN OLD.price <> NEW.price\nBEGIN\n INSERT INTO price_log VALUES(NEW.id, OLD.price, NEW.price);\nEND;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "Транзакции, SAVEPOINT и ACID",
    "keywords": "SQL Транзакции, SAVEPOINT и ACID",
    "steps": [
      "Транзакция делает набор изменений атомарным. COMMIT фиксирует, ROLLBACK отменяет. SAVEPOINT позволяет откатить часть работы. ACID: атомарность, согласованность, изоляция, долговечность."
    ],
    "code": "BEGIN;\nUPDATE products SET stock=stock+10 WHERE id=1;\nSAVEPOINT extra;\nUPDATE products SET price=0 WHERE id=1;\nROLLBACK TO extra;\nRELEASE extra;\nROLLBACK;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQL",
    "title": "CTE и оконные функции",
    "keywords": "SQL CTE и оконные функции",
    "steps": [
      "WITH именует промежуточный набор. ROW_NUMBER нумерует строки внутри раздела; в отличие от GROUP BY оконные функции сохраняют детализацию."
    ],
    "code": "WITH ranked AS (\n SELECT name,category_id,price,\n ROW_NUMBER() OVER(PARTITION BY category_id ORDER BY price DESC,id) AS rn\n FROM products\n)\nSELECT * FROM ranked WHERE rn=1;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQLite",
    "title": "Типы SQLite и даты",
    "keywords": "SQLite Типы SQLite и даты",
    "steps": [
      "SQLite использует storage classes NULL, INTEGER, REAL, TEXT, BLOB; объявленный тип задаёт affinity. Даты обычно хранятся ISO 8601 как TEXT. Для денег предпочтительны целые копейки. INTEGER PRIMARY KEY связан с rowid."
    ],
    "code": "SELECT date('now'), strftime('%Y-%m','now'), typeof(42), typeof('42');",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQLite",
    "title": "Диагностика PRAGMA",
    "keywords": "SQLite Диагностика PRAGMA",
    "steps": [
      "table_info показывает поля, foreign_key_list — связи, integrity_check — целостность файла, foreign_key_check — нарушения связей. Включайте foreign_keys в каждом новом подключении до транзакции."
    ],
    "code": "PRAGMA foreign_keys=ON;\nPRAGMA table_info(products);\nPRAGMA foreign_key_list(products);\nPRAGMA integrity_check;\nPRAGMA foreign_key_check;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQLite",
    "title": "UPSERT и конфликт уникальности",
    "keywords": "SQLite UPSERT и конфликт уникальности",
    "steps": [
      "ON CONFLICT применяется к UNIQUE/PK. DO UPDATE обновляет существующую строку; excluded означает предлагаемые значения. Не путайте с INSERT OR REPLACE, который может удалить старую строку."
    ],
    "code": "INSERT INTO categories(id,name) VALUES(1,'Канцелярия')\nON CONFLICT(id) DO UPDATE SET name=excluded.name;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "SQLite",
    "title": "Резервная копия и восстановление",
    "keywords": "SQLite Резервная копия и восстановление",
    "steps": [
      "Для активной базы используйте SQLite backup API, а не произвольное копирование файла при открытой записи. Проверьте копию integrity_check и откройте отдельно. WAL-файлы нельзя игнорировать."
    ],
    "code": "import sqlite3\nfrom contextlib import closing\nwith closing(sqlite3.connect(\"database.sqlite\")) as src, closing(sqlite3.connect(\"backup.sqlite\")) as dst:\n    src.backup(dst)\n    print(dst.execute(\"PRAGMA integrity_check\").fetchone())",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "PostgreSQL",
    "title": "Подключение и создание базы",
    "keywords": "PostgreSQL Подключение и создание базы",
    "steps": [
      "PostgreSQL — серверная СУБД. Создайте базу с правами администратора, затем переподключитесь к ней. ID GENERATED BY DEFAULT AS IDENTITY — стандартный способ генерации ключа. Команды подключения psql отличаются от SQL."
    ],
    "code": "CREATE DATABASE practice;\n-- После подключения к practice:\nCREATE TABLE clients (\n id BIGINT GENERATED BY DEFAULT AS IDENTITY PRIMARY KEY,\n name TEXT NOT NULL,\n created_at TIMESTAMPTZ DEFAULT now()\n);",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "PostgreSQL",
    "title": "Роли, GRANT и REVOKE",
    "keywords": "PostgreSQL Роли, GRANT и REVOKE",
    "steps": [
      "Не используйте суперпользователя в приложении. Выдавайте CONNECT, USAGE схемы и минимальные права на объекты. Пароль задайте отдельно безопасным способом; идентификаторы таблиц замените на свои."
    ],
    "code": "CREATE ROLE practice_reader LOGIN;\nGRANT CONNECT ON DATABASE practice TO practice_reader;\nGRANT USAGE ON SCHEMA public TO practice_reader;\nGRANT SELECT ON TABLE clients TO practice_reader;\nREVOKE INSERT ON TABLE clients FROM practice_reader;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "PostgreSQL",
    "title": "RETURNING, ILIKE и JSONB",
    "keywords": "PostgreSQL RETURNING, ILIKE и JSONB",
    "steps": [
      "RETURNING возвращает изменённые строки. ILIKE — регистронезависимый поиск. JSONB удобен для структурированных дополнительных атрибутов, но основные поля лучше нормализовать."
    ],
    "code": "INSERT INTO clients(name) VALUES ('Анна') RETURNING id, name;\nSELECT * FROM clients WHERE name ILIKE '%ан%';\nSELECT '{\"city\":\"Казань\"}'::jsonb ->> 'city';",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "MySQL",
    "title": "База, таблица и кодировка",
    "keywords": "MySQL База, таблица и кодировка",
    "steps": [
      "MySQL — серверная СУБД. Используйте utf8mb4 для Unicode и InnoDB для транзакций и внешних ключей. AUTO_INCREMENT отличается от SQLite INTEGER PRIMARY KEY."
    ],
    "code": "CREATE DATABASE practice CHARACTER SET utf8mb4;\nUSE practice;\nCREATE TABLE clients (\n id BIGINT AUTO_INCREMENT PRIMARY KEY,\n name VARCHAR(150) NOT NULL\n) ENGINE=InnoDB;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "MySQL",
    "title": "Пользователи и привилегии",
    "keywords": "MySQL Пользователи и привилегии",
    "steps": [
      "Учетная запись состоит из имени и хоста. Замените учебный пароль на уникальный пароль, не храните его в репозитории. CREATE USER выполняет администратор."
    ],
    "code": "CREATE USER 'reader'@'localhost' IDENTIFIED BY 'REPLACE_WITH_STRONG_PASSWORD';\nGRANT SELECT ON practice.* TO 'reader'@'localhost';\nSHOW GRANTS FOR 'reader'@'localhost';",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "MySQL",
    "title": "Отличия диалектов",
    "keywords": "MySQL Отличия диалектов",
    "steps": [
      "CONCAT объединяет строки, NOW возвращает дату и время, LIMIT поддерживает OFFSET. Для PostgreSQL и SQLite часто применяется ||. Не переносите DDL между движками без проверки."
    ],
    "code": "SELECT CONCAT('ID: ', id), NOW() FROM clients LIMIT 10 OFFSET 0;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "DBeaver",
    "title": "Подключить готовый SQLite-файл",
    "keywords": "DBeaver Подключить готовый SQLite-файл",
    "steps": [
      "Распакуйте проект. Создайте новое подключение SQLite, укажите абсолютный путь к database.sqlite, проверьте подключение и завершите мастер. При первом запуске драйвер может потребовать интернет. Раскройте Tables и проверьте данные."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "DBeaver",
    "title": "Выполнить один запрос или SQL-скрипт",
    "keywords": "DBeaver Выполнить один запрос или SQL-скрипт",
    "steps": [
      "Откройте SQL Editor для нужного подключения. Для отдельного выражения выделите его и выполните Execute SQL Statement (часто Ctrl+Enter). Для dbeaver_setup.sql или full_sql.sql снимите выделение и выполните Alt+X (SQL Editor → Execute SQL Script). При выключенной автофиксации нажмите Commit после успешного выполнения. Сценарий можно повторить в той же базе: существующие ID сохраняются. При изменении структуры создайте отдельный файл SQLite."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "DBeaver",
    "title": "Создание таблицы и связь FK",
    "keywords": "DBeaver Создание таблицы и связь FK",
    "steps": [
      "В навигаторе Tables создайте таблицу или выполните DDL в SQL Editor. Добавьте поля и первичный ключ, затем внешний ключ к родительской таблице. Сохраните изменения, обновите дерево и проверьте PRAGMA foreign_key_list."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "DBeaver",
    "title": "ER-диаграмма и экспорт",
    "keywords": "DBeaver ER-диаграмма и экспорт",
    "steps": [
      "Откройте вкладку ER Diagram у таблицы или схемы; проверьте, что связи действительно заданы как FK. Расположите сущности без пересечений, экспортируйте диаграмму через панель инструментов. Для отчёта подпишите PK, FK и кардинальности."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "DBeaver",
    "title": "Импорт CSV и экспорт результатов",
    "keywords": "DBeaver Импорт CSV и экспорт результатов",
    "steps": [
      "Выберите Import Data для целевой таблицы, CSV, UTF-8, разделитель и заголовки. Сопоставьте колонки и типы, запустите импорт и сравните COUNT. Экспорт результатов через Export Data; не перепутайте текущий набор с полной таблицей."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "DBeaver",
    "title": "Редактирование и транзакции",
    "keywords": "DBeaver Редактирование и транзакции",
    "steps": [
      "В Data Editor меняйте выбранные ячейки, сохраните изменения и проверьте режим Auto-commit/Manual commit. В ручном режиме Commit подтверждает, Rollback отменяет. При readonly проверьте права, ключ и режим соединения."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "DBeaver",
    "title": "Пропали таблицы или database is locked",
    "keywords": "DBeaver Пропали таблицы no such table already exists UNIQUE constraint failed database is locked Alt X F5 красные подчёркивания",
    "steps": [
      "Выполните PRAGMA database_list; — проверьте реальный путь файла. Выполните запрос к sqlite_master: если таблиц нет, запустите dbeaver_setup.sql полностью через Alt+X, а не только INSERT. INSERT с разными ID — разные записи, удалять их не нужно. Если таблицы есть, нажмите правой кнопкой на Tables → Refresh (F5). Красное подчёркивание может быть результатом проверки метаданных редактора, а не ошибкой выполнения. Смотрите фактическое сообщение SQL Error. При блокировке завершите незакрытые транзакции; не удаляйте WAL вручную."
    ],
    "code": "PRAGMA database_list;\nSELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name;\nPRAGMA integrity_check;\nSELECT COUNT(*) AS violations FROM pragma_foreign_key_check;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "Python",
    "title": "Переменные, типы и преобразования",
    "keywords": "Python Переменные, типы и преобразования",
    "steps": [
      "int, float, str, bool, list, dict, tuple, set — базовые типы. input возвращает строку. int может вызвать ValueError. Имена чувствительны к регистру."
    ],
    "code": "name = \"Анна\"\nquantity = int(\"5\")\nprice = 120.5\nprint(f\"{name}: {quantity * price:.2f} руб.\")",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python",
    "title": "Условия, циклы, enumerate",
    "keywords": "Python Условия, циклы, enumerate",
    "steps": [
      "Отступы формируют блоки; обычно 4 пробела. for перебирает элементы, while повторяет по условию. break завершает цикл, continue пропускает итерацию."
    ],
    "code": "for i, stock in enumerate([5, 0, 3], start=1):\n    if stock == 0:\n        continue\n    print(i, \"В наличии\", stock)",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python",
    "title": "Списки, словари и сортировка",
    "keywords": "Python Списки, словари и сортировка",
    "steps": [
      "Список хранит последовательность, словарь пары ключ-значение. get допускает значение по умолчанию. sorted создаёт новый список; lambda задаёт ключ сортировки."
    ],
    "code": "items = [{\"name\": \"Ручка\", \"price\": 50}, {\"name\": \"Тетрадь\", \"price\": 100}]\nfor item in sorted(items, key=lambda x: x[\"price\"], reverse=True):\n    print(item.get(\"name\"))",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python",
    "title": "Функции, параметры, return",
    "keywords": "Python Функции, параметры, return",
    "steps": [
      "Функция отделяет повторяемую логику. return возвращает значение. Не используйте изменяемые значения по умолчанию вроде списка: применяйте None."
    ],
    "code": "def total(price: float, qty: int = 1) -> float:\n    return price * qty\n\nprint(total(150, 3))",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python",
    "title": "Обработка исключений и finally",
    "keywords": "Python Обработка исключений и finally",
    "steps": [
      "Перехватывайте конкретные ошибки, выводите понятное сообщение и не скрывайте неожиданную проблему. finally выполняется при выходе из try."
    ],
    "code": "try:\n    qty = int(\"abc\")\nexcept ValueError:\n    print(\"Введите целое число\")\nfinally:\n    print(\"Проверка завершена\")",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python",
    "title": "Классы и dataclass",
    "keywords": "Python Классы и dataclass",
    "steps": [
      "Класс объединяет данные и поведение, self указывает на экземпляр. dataclass автоматически формирует конструктор и представление."
    ],
    "code": "from dataclasses import dataclass\n\n@dataclass\nclass Product:\n    name: str\n    price: float\n    def total(self, qty: int) -> float:\n        return self.price * qty\n\nprint(Product(\"Ручка\", 50).total(3))",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python",
    "title": "Файлы, pathlib и JSON",
    "keywords": "Python Файлы, pathlib и JSON",
    "steps": [
      "Используйте Path(__file__).resolve().parent для пути относительно скрипта. with закрывает файл; явно задавайте UTF-8. JSON подходит для настроек, но не для хранения открытых паролей."
    ],
    "code": "from pathlib import Path\nimport json\npath = Path(\"settings.json\")\npath.write_text(json.dumps({\"theme\": \"light\"}, ensure_ascii=False), encoding=\"utf-8\")\nprint(json.loads(path.read_text(encoding=\"utf-8\")))",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python",
    "title": "CSV: чтение и запись",
    "keywords": "Python CSV: чтение и запись",
    "steps": [
      "newline='' предотвращает лишние пустые строки на Windows. UTF-8-sig удобен для некоторых версий Excel. DictReader использует заголовки."
    ],
    "code": "import csv\nwith open(\"products.csv\", \"w\", encoding=\"utf-8-sig\", newline=\"\") as f:\n    writer = csv.writer(f, delimiter=\";\")\n    writer.writerow([\"name\", \"price\"])\n    writer.writerow([\"Ручка\", 50])",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python",
    "title": "Модули, точка входа и импорт",
    "keywords": "Python Модули, точка входа и импорт",
    "steps": [
      "Разделите db.py, ui.py и main.py. Блок if __name__ == \"__main__\" запускается только при прямом запуске. Не называйте файлы sqlite3.py, json.py, PyQt6.py."
    ],
    "code": "def main():\n    print(\"Приложение запущено\")\n\nif __name__ == \"__main__\":\n    main()",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python sqlite3",
    "title": "Подключение и создание базы",
    "keywords": "Python sqlite3 Подключение и создание базы",
    "steps": [
      "sqlite3 входит в стандартную библиотеку. Connection как контекст управляет транзакцией, но не закрывает соединение. closing закрывает его. Для первого запуска используйте CREATE TABLE IF NOT EXISTS."
    ],
    "code": "import sqlite3\nfrom contextlib import closing\nwith closing(sqlite3.connect(\"demo.sqlite\")) as db, db:\n    db.execute(\"PRAGMA foreign_keys=ON\")\n    db.execute(\"CREATE TABLE IF NOT EXISTS clients(id INTEGER PRIMARY KEY, name TEXT NOT NULL)\")\n    db.execute(\"INSERT INTO clients(name) VALUES (?)\", (\"Анна\",))\n    print(db.execute(\"SELECT * FROM clients\").fetchall())",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python sqlite3",
    "title": "CRUD с параметрами",
    "keywords": "Python sqlite3 CRUD с параметрами",
    "steps": [
      "Передавайте значения отдельно от SQL через ?. Для одного параметра нужна запятая в кортеже. Имена таблиц и столбцов параметризовать нельзя — используйте разрешённый список."
    ],
    "code": "import sqlite3\nwith sqlite3.connect(\":memory:\") as db:\n    db.execute(\"CREATE TABLE clients(id INTEGER PRIMARY KEY,name TEXT)\")\n    cur = db.execute(\"INSERT INTO clients(name) VALUES (?)\", (\"Иван\",))\n    key = cur.lastrowid\n    db.execute(\"UPDATE clients SET name=? WHERE id=?\", (\"Анна\", key))\n    print(db.execute(\"SELECT * FROM clients WHERE id=?\", (key,)).fetchone())\n    db.execute(\"DELETE FROM clients WHERE id=?\", (key,))\ndb.close()",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python sqlite3",
    "title": "executemany и Row",
    "keywords": "Python sqlite3 executemany и Row",
    "steps": [
      "executemany вставляет множество однотипных строк. row_factory позволяет обращаться по именам столбцов. Не используйте fetchall для необъятных таблиц."
    ],
    "code": "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.row_factory = sqlite3.Row\ndb.execute(\"CREATE TABLE goods(name TEXT, price REAL)\")\ndb.executemany(\"INSERT INTO goods VALUES(?,?)\", [(\"Ручка\", 50), (\"Линейка\", 30)])\nfor row in db.execute(\"SELECT * FROM goods\"):\n    print(row[\"name\"], row[\"price\"])\ndb.close()",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Python sqlite3",
    "title": "Проверка ошибок целостности",
    "keywords": "Python sqlite3 Проверка ошибок целостности",
    "steps": [
      "IntegrityError возникает при нарушении UNIQUE, FK, CHECK и других ограничений. Откатитесь, покажите пользователю понятное сообщение и оставьте его данные в форме."
    ],
    "code": "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE users(login TEXT UNIQUE)\")\ntry:\n    with db:\n        db.execute(\"INSERT INTO users VALUES (?)\", (\"demo\",))\n        db.execute(\"INSERT INTO users VALUES (?)\", (\"demo\",))\nexcept sqlite3.IntegrityError as exc:\n    print(\"Запись не сохранена:\", exc)\ndb.close()",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "PyQt6",
    "title": "Минимальное приложение и сигнал clicked",
    "keywords": "PyQt6 Минимальное приложение и сигнал clicked",
    "steps": [
      "Установите python -m pip install PyQt6. QApplication создаётся один раз; окно получает layout, сигнал кнопки подключается к функции. app.exec запускает цикл событий."
    ],
    "code": "import sys\nfrom PyQt6.QtWidgets import QApplication, QWidget, QVBoxLayout, QPushButton, QLabel\napp = QApplication(sys.argv)\nwindow = QWidget()\nlayout = QVBoxLayout(window)\nlabel = QLabel(\"Готово\")\nbutton = QPushButton(\"Нажать\")\nbutton.clicked.connect(lambda: label.setText(\"Нажато\"))\nlayout.addWidget(label)\nlayout.addWidget(button)\nwindow.show()\nsys.exit(app.exec())",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "PyQt6",
    "title": "Форма, проверка и QMessageBox",
    "keywords": "PyQt6 Форма, проверка и QMessageBox",
    "steps": [
      "Используйте QLineEdit для текста и QSpinBox для целых чисел. Проверяйте пустые значения до обращения к базе. QMessageBox.warning показывает предупреждение."
    ],
    "code": "import sys\nfrom PyQt6.QtWidgets import QApplication, QWidget, QFormLayout, QLineEdit, QSpinBox, QPushButton, QMessageBox\napp = QApplication(sys.argv)\nw = QWidget(); form = QFormLayout(w)\nname = QLineEdit(); qty = QSpinBox(); qty.setRange(1, 999)\nsave = QPushButton(\"Сохранить\")\ndef submit():\n    if not name.text().strip():\n        QMessageBox.warning(w, \"Ошибка\", \"Введите название\")\n        return\n    QMessageBox.information(w, \"Готово\", f\"{name.text()}: {qty.value()}\")\nsave.clicked.connect(submit)\nform.addRow(\"Название\", name); form.addRow(\"Количество\", qty); form.addRow(save)\nw.show(); sys.exit(app.exec())",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "PyQt6",
    "title": "QTableWidget — вывод SQL-таблицы",
    "keywords": "PyQt6 QTableWidget — вывод SQL-таблицы",
    "steps": [
      "Установите число строк и столбцов перед setItem. Сохраняйте в первой колонке ID, а не ориентируйтесь по номеру строки после сортировки. Пример использует память."
    ],
    "code": "import sys, sqlite3\nfrom PyQt6.QtWidgets import QApplication, QTableWidget, QTableWidgetItem\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE goods(id INTEGER PRIMARY KEY,name TEXT)\")\ndb.execute(\"INSERT INTO goods(name) VALUES(?)\", (\"Ручка\",))\nrows = db.execute(\"SELECT * FROM goods\").fetchall()\napp = QApplication(sys.argv)\ntable = QTableWidget(len(rows), 2)\ntable.setHorizontalHeaderLabels([\"ID\", \"Название\"])\nfor r, row in enumerate(rows):\n    for c, value in enumerate(row):\n        table.setItem(r, c, QTableWidgetItem(str(value)))\ntable.show()\napp.exec()\ndb.close()",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "PyQt6",
    "title": "Обновление таблицы, QComboBox и FK",
    "keywords": "PyQt6 Обновление таблицы, QComboBox и FK",
    "steps": [
      "Храните связанный ID как userData в QComboBox: addItem(название, id), currentData() возвращает ID. После commit перечитайте SELECT и заполните таблицу заново. Не храните FK как текстовое название."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "PyQt5",
    "title": "Различия PyQt5 и PyQt6",
    "keywords": "PyQt5 Различия PyQt5 и PyQt6",
    "steps": [
      "PyQt5 и PyQt6 не смешивают в одном приложении. В PyQt5 часто app.exec_(), Qt.AlignCenter; в PyQt6 app.exec(), Qt.AlignmentFlag.AlignCenter. Проверяйте версии интерпретатора и Qt."
    ],
    "code": "import sys\nfrom PyQt5.QtWidgets import QApplication, QLabel\nfrom PyQt5.QtCore import Qt\napp = QApplication(sys.argv)\nlabel = QLabel(\"PyQt5\")\nlabel.setAlignment(Qt.AlignCenter)\nlabel.resize(240, 100)\nlabel.show()\nsys.exit(app.exec_())",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Tkinter",
    "title": "Окно, layout и событие кнопки",
    "keywords": "Tkinter Окно, layout и событие кнопки",
    "steps": [
      "Tkinter обычно входит в Python, на Linux может требоваться системный пакет python3-tk. Не смешивайте pack и grid в одном родителе. mainloop запускает события."
    ],
    "code": "import tkinter as tk\nfrom tkinter import ttk\nroot = tk.Tk()\nroot.title(\"Учёт товаров\")\nlabel = ttk.Label(root, text=\"Готово\")\nlabel.pack(padx=12, pady=12)\nttk.Button(root, text=\"Обновить\", command=lambda: label.config(text=\"Обновлено\")).pack()\nroot.mainloop()",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Tkinter",
    "title": "Treeview, ID и таблица",
    "keywords": "Tkinter Treeview, ID и таблица",
    "steps": [
      "Treeview показывает строки и колонки. iid может соответствовать первичному ключу. selection возвращает выбранные iid. Для обновления удалите старые элементы и вставьте новые."
    ],
    "code": "import tkinter as tk\nfrom tkinter import ttk\nroot = tk.Tk()\ntree = ttk.Treeview(root, columns=(\"name\", \"price\"), show=\"headings\")\ntree.heading(\"name\", text=\"Товар\"); tree.heading(\"price\", text=\"Цена\")\ntree.insert(\"\", \"end\", iid=\"1\", values=(\"Ручка\", 50))\ntree.pack(fill=\"both\", expand=True)\nroot.mainloop()",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Tkinter",
    "title": "Форма и messagebox",
    "keywords": "Tkinter Форма и messagebox",
    "steps": [
      "StringVar связывает поле и переменную, get возвращает введённый текст. Перед записью проверьте строку и преобразуйте числа. Для опасного удаления используйте askyesno."
    ],
    "code": "import tkinter as tk\nfrom tkinter import ttk, messagebox\nroot = tk.Tk()\nname = tk.StringVar()\nttk.Entry(root, textvariable=name).pack()\ndef save():\n    if not name.get().strip():\n        messagebox.showwarning(\"Ошибка\", \"Введите имя\")\n        return\n    messagebox.showinfo(\"Готово\", name.get())\nttk.Button(root, text=\"Сохранить\", command=save).pack()\nroot.mainloop()",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "SQLAlchemy",
    "title": "SQLAlchemy 2.0 Core",
    "keywords": "SQLAlchemy SQLAlchemy 2.0 Core",
    "steps": [
      "Установите python -m pip install sqlalchemy. Engine управляет подключениями. engine.begin автоматически фиксирует успешный блок и откатывает исключения. text поддерживает именованные параметры."
    ],
    "code": "from sqlalchemy import create_engine, text\nengine = create_engine(\"sqlite:///:memory:\")\nwith engine.begin() as conn:\n    conn.execute(text(\"CREATE TABLE clients(id INTEGER PRIMARY KEY,name TEXT)\"))\n    conn.execute(text(\"INSERT INTO clients(name) VALUES (:name)\"), {\"name\": \"Анна\"})\n    print(conn.execute(text(\"SELECT * FROM clients\")).all())",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "SQLAlchemy",
    "title": "ORM: модель, Session, select",
    "keywords": "SQLAlchemy ORM: модель, Session, select",
    "steps": [
      "DeclarativeBase создаёт базовый класс. mapped_column описывает поля. Session управляет объектами и транзакцией. Для изменения существующей схемы используйте миграции, create_all не заменяет их."
    ],
    "code": "from sqlalchemy import create_engine, select\nfrom sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, Session\nclass Base(DeclarativeBase):\n    pass\nclass Client(Base):\n    __tablename__ = \"clients\"\n    id: Mapped[int] = mapped_column(primary_key=True)\n    name: Mapped[str]\nengine = create_engine(\"sqlite:///:memory:\")\nBase.metadata.create_all(engine)\nwith Session(engine) as session:\n    session.add(Client(name=\"Анна\"))\n    session.commit()\n    print(session.scalars(select(Client)).first().name)",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "VS Code",
    "title": "Настройка проекта с виртуальным окружением",
    "keywords": "VS Code Настройка проекта с виртуальным окружением",
    "steps": [
      "Откройте распакованную папку через File → Open Folder. Установите расширение Python от Microsoft. В терминале создайте .venv, затем Python: Select Interpreter и выберите .venv. Выполняйте программу из папки проекта."
    ],
    "code": "python -m venv .venv\n# Windows:\n.venv\\Scripts\\python.exe -m pip install PyQt6\n.venv\\Scripts\\python.exe app_pyqt6.py\n# Linux/macOS:\n.venv/bin/python -m pip install PyQt6\n.venv/bin/python app_pyqt6.py",
    "lang": "bash",
    "ultimate": true
  },
  {
    "category": "VS Code",
    "title": "Отладка, точки останова и терминал",
    "keywords": "VS Code Отладка, точки останова и терминал",
    "steps": [
      "Откройте .py файл, кликните слева от номера строки для breakpoint, выберите Run and Debug → Python File. Step Over выполняет строку, Step Into входит в функцию. Проверяйте переменные и Call Stack. Не запускайте один и тот же GUI дважды."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "VS Code",
    "title": "ModuleNotFoundError и выбор интерпретатора",
    "keywords": "VS Code ModuleNotFoundError и выбор интерпретатора",
    "steps": [
      "Частая причина — пакет установлен в другой Python. Сравните sys.executable и путь из python -m pip --version. Выберите нужный интерпретатор и устанавливайте пакеты через него."
    ],
    "code": "python -c \"import sys; print(sys.executable)\"\npython -m pip --version\npython -m pip show PyQt6",
    "lang": "bash",
    "ultimate": true
  },
  {
    "category": "PyCharm",
    "title": "Создание или открытие проекта",
    "keywords": "PyCharm Создание или открытие проекта",
    "steps": [
      "Откройте папку с проектом через File → Open. В настройках Python Interpreter выберите существующую .venv или создайте окружение. В терминале установите зависимости; правый клик на main.py → Run. Проверьте Working directory в конфигурации запуска."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "PyCharm",
    "title": "Отладка и управление зависимостями",
    "keywords": "PyCharm Отладка и управление зависимостями",
    "steps": [
      "Поставьте breakpoint кликом рядом со строкой. Запустите Debug, смотрите Variables, Step Over и Evaluate Expression. requirements.txt содержит пакеты; sqlite3, json и pathlib не надо устанавливать."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Qt Designer",
    "title": "Создание .ui и подсоединение сигналов",
    "keywords": "Qt Designer Создание .ui и подсоединение сигналов",
    "steps": [
      "Создайте Main Window или Widget, добавьте поля и кнопки, назначьте objectName (например saveButton), установите layout и сохраните form.ui. Инструмент Designer можно установить вместе с подходящим комплектом Qt; pyside6-designer относится к PySide6. Для PyQt6 преобразуйте файл утилитой pyuic6."
    ],
    "code": "pyuic6 form.ui -o ui_form.py\n# Для PyQt5:\npyuic5 form.ui -o ui_form.py",
    "lang": "bash",
    "ultimate": true
  },
  {
    "category": "Qt Designer",
    "title": "Загрузка .ui напрямую в PyQt6",
    "keywords": "Qt Designer Загрузка .ui напрямую в PyQt6",
    "steps": [
      "Храните form.ui рядом с app.py. uic.loadUi загружает форму. objectName должен совпадать с именем виджета в коде; не редактируйте сгенерированный UI вручную."
    ],
    "code": "import sys\nfrom pathlib import Path\nfrom PyQt6 import uic\nfrom PyQt6.QtWidgets import QApplication\napp = QApplication(sys.argv)\nwindow = uic.loadUi(str(Path(__file__).resolve().parent / \"form.ui\"))\nwindow.show()\nsys.exit(app.exec())",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "PyInstaller",
    "title": "Сборка EXE и папка dist",
    "keywords": "PyInstaller Сборка EXE и папка dist",
    "steps": [
      "Установите PyInstaller в том же окружении. Для диагностики сначала собирайте с консолью и --onedir. --windowed скрывает консоль обычного GUI. Сборка зависит от ОС: Windows EXE собирайте на Windows. Базу храните рядом с приложением, не во временной папке onefile."
    ],
    "code": "python -m pip install pyinstaller\npython -m PyInstaller --onedir app_pyqt6.py\npython -m PyInstaller --onefile --windowed app_pyqt6.py",
    "lang": "bash",
    "ultimate": true
  },
  {
    "category": "PyInstaller",
    "title": "Путь к базе в собранной программе",
    "keywords": "PyInstaller Путь к базе в собранной программе",
    "steps": [
      "__file__ указывает на место модуля; в onefile ресурсы распаковываются во временную папку. Для изменяемой SQLite-базы используйте каталог рядом с executable или папку данных пользователя. Проверяйте права записи."
    ],
    "code": "import sys\nfrom pathlib import Path\nbase = Path(sys.executable).resolve().parent if getattr(sys, \"frozen\", False) else Path(__file__).resolve().parent\ndb_path = base / \"database.sqlite\"\nprint(db_path)",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Git",
    "title": "init, add, commit, status, diff",
    "keywords": "Git init, add, commit, status, diff",
    "steps": [
      "Git хранит историю. Перед add проверьте status и diff. Не коммитьте базы с личными данными, пароли, .venv и build. Создайте .gitignore."
    ],
    "code": "git init\ngit status\ngit add .\ngit diff --cached\ngit commit -m \"Initial project\"",
    "lang": "bash",
    "ultimate": true
  },
  {
    "category": "Git",
    "title": "Ветка, удалённый репозиторий и push",
    "keywords": "Git Ветка, удалённый репозиторий и push",
    "steps": [
      "Создайте пустой репозиторий, затем добавьте его адрес. Для первого пуша установите upstream. Перед обновлениями проверяйте локальные изменения; не используйте force push без причины."
    ],
    "code": "git branch -M main\ngit remote add origin https://github.com/USERNAME/REPOSITORY.git\ngit push -u origin main",
    "lang": "bash",
    "ultimate": true
  },
  {
    "category": "Git",
    "title": "GitHub Pages и .gitignore",
    "keywords": "Git GitHub Pages и .gitignore",
    "steps": [
      "GitHub Pages обслуживает статические файлы. В Settings → Pages выберите публикацию из main и / (root). Относительные пути ./ нужны для сайта проекта. Python и серверная БД на Pages не выполняются."
    ],
    "code": ".venv/\n__pycache__/\nbuild/\ndist/\n*.spec\n.env\ndatabase.sqlite",
    "lang": "text",
    "ultimate": true
  },
  {
    "category": "Проектирование БД",
    "title": "Инфологическая, логическая и физическая модель",
    "keywords": "Проектирование БД Инфологическая, логическая и физическая модель",
    "steps": [
      "Инфологическая: сущности, смыслы, связи. Логическая: таблицы, PK, FK, нормализация. Физическая: конкретные типы, индексы, DDL, ограничения и СУБД. Для каждой таблицы обоснуйте ключ и назначение."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Проектирование БД",
    "title": "Связи 1:1, 1:N, M:N",
    "keywords": "Проектирование БД Связи 1:1, 1:N, M:N",
    "steps": [
      "1:N реализуется FK на стороне N. 1:1 — FK с UNIQUE. M:N — таблица-посредник с двумя FK и уникальной парой. Например заказ и товар связывает order_items с количеством и ценой."
    ],
    "code": "CREATE TABLE IF NOT EXISTS product_tags(\n product_id INTEGER REFERENCES products(id),\n tag TEXT NOT NULL,\n PRIMARY KEY(product_id,tag)\n);",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "Проектирование БД",
    "title": "Нормализация 1НФ, 2НФ, 3НФ",
    "keywords": "Проектирование БД Нормализация 1НФ, 2НФ, 3НФ",
    "steps": [
      "1НФ: атомарные значения, без списков в одном поле. 2НФ: неключевые поля зависят от всего составного ключа. 3НФ: нет транзитивной зависимости неключевых атрибутов. Разделите клиента, заказ и строки заказа, чтобы не повторять телефон клиента в каждом товаре."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Проектирование БД",
    "title": "Словарь данных и критерии выбора СУБД",
    "keywords": "Проектирование БД Словарь данных и критерии выбора СУБД",
    "steps": [
      "Словарь: таблица, поле, тип, обязательность, ключ, ограничение, назначение. SQLite хорош для локального однопользовательского варианта; PostgreSQL/MySQL для серверного многопользовательского доступа. Сравнивайте требования задачи, администрирование и резервное копирование."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Защита информации",
    "title": "SQL-инъекции и параметризация",
    "keywords": "Защита информации SQL-инъекции и параметризация",
    "steps": [
      "Не склеивайте SQL из пользовательского ввода. Применяйте placeholders, разрешённый список имён и минимальные права. Валидация не заменяет параметризацию."
    ],
    "code": "import sqlite3\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"CREATE TABLE users(login TEXT)\")\ndb.execute(\"INSERT INTO users VALUES (?)\", (\"demo\",))\nlogin = \"demo\"\nprint(db.execute(\"SELECT * FROM users WHERE login=?\", (login,)).fetchall())\ndb.close()",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Защита информации",
    "title": "Хеширование пароля с солью",
    "keywords": "Защита информации Хеширование пароля с солью",
    "steps": [
      "Не храните открытый пароль, MD5 или один SHA-256. В реальном приложении используйте Argon2id либо подходящую библиотеку password hashing; пример PBKDF2 демонстрирует соль, количество итераций и сравнение. Параметры храните вместе с хешем, пароль не логируйте."
    ],
    "code": "import hashlib, secrets, hmac\nfrom getpass import getpass\npassword = getpass(\"Новый пароль: \").encode()\nsalt = secrets.token_bytes(16)\niterations = 600_000\ndigest = hashlib.pbkdf2_hmac(\"sha256\", password, salt, iterations)\ncandidate = getpass(\"Повтор: \").encode()\ncheck = hashlib.pbkdf2_hmac(\"sha256\", candidate, salt, iterations)\nprint(hmac.compare_digest(digest, check))",
    "lang": "python",
    "ultimate": true
  },
  {
    "category": "Защита информации",
    "title": "Матрица прав и авторизация",
    "keywords": "Защита информации Матрица прав и авторизация",
    "steps": [
      "Администратор: управление данными и пользователями; оператор: назначенные чтение и изменения; наблюдатель: только чтение. Проверяйте право при выполнении операции, а не только скрывайте кнопки. SQLite не имеет серверных ролей: права приложения и доступ к файлу разные уровни."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Защита информации",
    "title": "Резервные копии, аудит и персональные данные",
    "keywords": "Защита информации Резервные копии, аудит и персональные данные",
    "steps": [
      "Храните несколько независимых копий, тестируйте восстановление. Журналируйте действие, время и id пользователя, не пароли. Используйте фиктивные данные в учебном проекте. Не публикуйте секреты или базы с персональными данными на GitHub."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Сети",
    "title": "Топология и схема локальной сети",
    "keywords": "Сети Топология и схема локальной сети",
    "steps": [
      "Для учебного офиса покажите ПК пользователей → коммутатор → маршрутизатор; сервер БД подключается к коммутатору при серверной СУБД. Подпишите устройства, соединения, подсеть и назначение. SQLite-файл локального приложения не требует отдельного сервера."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Сети",
    "title": "IPv4, маска, шлюз, DNS",
    "keywords": "Сети IPv4, маска, шлюз, DNS",
    "steps": [
      "Пример частной сети 192.168.10.0/24: шлюз 192.168.10.1, сервер 192.168.10.10, ПК 192.168.10.20–30. /24 означает маску 255.255.255.0. DNS преобразует имена в адреса. Номера адресов согласуйте с реальной конфигурацией."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Сети",
    "title": "Спецификация и проверка соединения",
    "keywords": "Сети Спецификация и проверка соединения",
    "steps": [
      "Укажите количество ПК, коммутатор с достаточным количеством портов, маршрутизатор, кабели и при необходимости UPS. Для диагностики проверьте IP, маршрут и доступность нужного сервиса. Ping не гарантирует, что порт БД открыт."
    ],
    "code": "# Windows\nipconfig\nping 192.168.10.10\n# Linux\nip addr\nip route",
    "lang": "bash",
    "ultimate": true
  },
  {
    "category": "Отчёт DOCX",
    "title": "Структура отчёта по ПМ.11",
    "keywords": "Отчёт DOCX Структура отчёта по ПМ.11",
    "steps": [
      "Титульный лист по образцу колледжа; постановка задачи; инфологическая модель; выбор СУБД; физическая модель и словарь данных; реализация, тесты; защита и права; сеть при требовании билета; интерфейс; заключение и приложения. Вставляйте скриншоты собственного запуска с подписями."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Отчёт DOCX",
    "title": "Тест-кейсы и доказательства работоспособности",
    "keywords": "Отчёт DOCX Тест-кейсы и доказательства работоспособности",
    "steps": [
      "Таблица: номер, действие, входные данные, ожидаемый результат, фактический результат, статус. Проверьте добавление, выборку, изменение, удаление, неверный ввод, FK и роль наблюдателя. Не отмечайте тест успешным до запуска."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Отчёт DOCX",
    "title": "Оформление диаграмм и листингов",
    "keywords": "Отчёт DOCX Оформление диаграмм и листингов",
    "steps": [
      "Подпишите каждый рисунок и таблицу; укажите на них в тексте. Скриншот должен быть читаемым, без лишних персональных данных. Полные исходники вынесите в приложение или приложенный архив. Требования к полям, шрифту и нумерации берите из методички колледжа."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Ошибки",
    "title": "no such table / no such column",
    "keywords": "Ошибки no such table / no such column",
    "steps": [
      "Проверьте имя и путь к БД. Выполните sqlite_master и PRAGMA table_info, сравните SQL и схему. Если приложение создало пустой файл, исправьте путь и используйте исходный database.sqlite."
    ],
    "code": "SELECT name FROM sqlite_master WHERE type='table';\nPRAGMA table_info(products);",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "Ошибки",
    "title": "FOREIGN KEY constraint failed",
    "keywords": "Ошибки FOREIGN KEY constraint failed",
    "steps": [
      "Родитель с таким ID отсутствует или удаляется при существующих дочерних строках. Сначала INSERT родителя, затем ребёнка. Для удаления оцените зависимые записи. Не выключайте FK для обхода ошибки."
    ],
    "code": "PRAGMA foreign_key_check;\nSELECT * FROM categories;",
    "lang": "sql",
    "ultimate": true
  },
  {
    "category": "Ошибки",
    "title": "UNIQUE, NOT NULL, CHECK constraint failed",
    "keywords": "Ошибки UNIQUE, NOT NULL, CHECK constraint failed",
    "steps": [
      "UNIQUE — дубликат, NOT NULL — отсутствующее значение, CHECK — нарушено условие. Покажите пользователю конкретное сообщение и не повторяйте INSERT вслепую. Проверяйте верхний и нижний предел числа."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Ошибки",
    "title": "Python SyntaxError, IndentationError, NameError",
    "keywords": "Ошибки Python SyntaxError, IndentationError, NameError",
    "steps": [
      "SyntaxError: проверьте двоеточие, кавычки и скобки в предыдущей строке. IndentationError: выровняйте отступы пробелами. NameError: переменная или импорт не определены. Читайте последнюю строку traceback и место возникновения."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  },
  {
    "category": "Ошибки",
    "title": "GUI не запускается: Qt platform plugin / tkinter",
    "keywords": "Ошибки GUI не запускается: Qt platform plugin / tkinter",
    "steps": [
      "Уточните окружение и наличие графического сеанса. Проверьте импорт PyQt6 и не смешивайте pip из других интерпретаторов. Для Linux Qt может требовать системные зависимости XCB; для Tkinter — python3-tk. Сначала запустите минимальное окно."
    ],
    "code": "",
    "lang": "",
    "ultimate": true
  }
];
HELP.push(...ULTIMATE_LESSONS);
