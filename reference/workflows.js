const WORKFLOW_LESSONS=[
{category:"Практические проекты",title:"От задания до рабочего приложения — полный маршрут",steps:["Выпишите сущности и обязательные поля задания; выберите PK и FK, устраните списки внутри полей.","Создайте schema.sql. В пустом SQLite выполните скрипт, затем PRAGMA integrity_check и foreign_key_check. Добавьте 3–5 тестовых записей в каждую таблицу в порядке родитель → ребёнок.","В DBeaver откройте файл, проверьте таблицы и связи, выполните SELECT и JOIN, сохраните ER-диаграмму.","В VS Code или PyCharm создайте .venv, выберите интерпретатор, установите только нужные зависимости. Напишите слой БД, отдельно интерфейс; подключите кнопки CRUD.","Проверьте обязательные поля, неверный ввод, связанные записи, доступ по ролям. Проведите тесты на копии базы.","Составьте отчёт с фактическими результатами, запустите программу на чистом окружении и приложите исходники и файл БД."]},
{category:"Практические проекты",title:"Как запустить сгенерированный ZIP без ошибок",steps:["Распакуйте ZIP полностью, не запускайте .py из окна архиватора.","Откройте содержащую database.sqlite папку в IDE. Если база готова, не выполняйте schema.sql повторно поверх неё.","Выберите Python 3 и виртуальное окружение. Для PyQt6 установите зависимости; Tkinter часто поставляется вместе с Python.","Запустите один из app_pyqt6.py или app_tkinter.py. Уточните учётные записи в README.txt конкретного проекта. Проверяйте права каждой роли.","Если не запускается: прочтите traceback, проверьте интерпретатор и путь к БД. Не переименовывайте database.sqlite без изменения конфигурации."],code:"python -m venv .venv\n# Затем выберите .venv в IDE\npython -m pip install -r requirements.txt\npython app_pyqt6.py",lang:"bash"},
{category:"Практические проекты",title:"Архитектура учебного CRUD — папки и ответственность",steps:["db.py: подключение, создание схемы и параметризованные операции. ui.py: поля, таблицы и кнопки. main.py: запуск. tests/: сценарии проверки. Отдельно schema.sql, requirements.txt, README.md.","Не передавайте SQL из формы напрямую. Передайте слой данных через функции add_client, list_clients, update_client и delete_client. Возвращайте строки или понятные исключения.","Обновляйте таблицу после успешной записи. Сохраняйте ID выбранной записи, проверяйте его перед UPDATE и DELETE. Подтверждайте удаление."],code:"project/\n  main.py\n  db.py\n  ui.py\n  schema.sql\n  database.sqlite\n  requirements.txt\n  README.md\n  tests/",lang:"text"},
{category:"Практические проекты",title:"CRUD-слой SQLite для клиента — полный минимальный пример",steps:["Сохраните как db.py. Файл clients.sqlite создаётся рядом с модулем. Используйте функции из обработчиков GUI. Для удаления сначала подтверждайте действие и проверяйте права. Параметры передаются отдельно от SQL."],lang:"python",code:`import sqlite3
from pathlib import Path
from contextlib import contextmanager, closing

DB = Path(__file__).resolve().with_name("clients.sqlite")

@contextmanager
def connect():
    with closing(sqlite3.connect(DB)) as db:
        db.execute("PRAGMA foreign_keys=ON")
        with db:
            yield db

def init():
    with connect() as db:
        db.execute("""CREATE TABLE IF NOT EXISTS clients(
            id INTEGER PRIMARY KEY,
            name TEXT NOT NULL CHECK(length(trim(name)) > 0),
            phone TEXT
        )""")

def list_clients():
    with connect() as db:
        return db.execute("SELECT id,name,phone FROM clients ORDER BY id").fetchall()

def add_client(name, phone):
    with connect() as db:
        return db.execute("INSERT INTO clients(name,phone) VALUES(?,?)",
                          (name.strip(), phone)).lastrowid

def update_client(key, name, phone):
    with connect() as db:
        return db.execute("UPDATE clients SET name=?,phone=? WHERE id=?",
                          (name.strip(), phone, key)).rowcount

def delete_client(key):
    with connect() as db:
        return db.execute("DELETE FROM clients WHERE id=?", (key,)).rowcount

if __name__ == "__main__":
    init()
    print(list_clients())`},
{category:"Практические проекты",title:"Пример тестирования CRUD через unittest",steps:["Тест использует временную БД в памяти, не реальные данные. Запишите в test_db.py и запустите python -m unittest -v. В реальном проекте тестируйте функции своего db.py на отдельной базе."],lang:"python",code:`import sqlite3, unittest

class CrudTest(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.db.execute("CREATE TABLE c(id INTEGER PRIMARY KEY,name TEXT NOT NULL)")
    def tearDown(self):
        self.db.close()
    def test_insert(self):
        self.db.execute("INSERT INTO c(name) VALUES (?)", ("Анна",))
        self.assertEqual(self.db.execute("SELECT name FROM c").fetchone()[0], "Анна")
    def test_invalid(self):
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO c(name) VALUES (?)", (None,))

if __name__ == "__main__":
    unittest.main()`},
{category:"SQL",title:"Топ товаров по выручке — отчёт по продажам",steps:["Используйте unit_price из строки заказа, чтобы изменение текущей цены не исказило прошлые продажи. SUM количества и суммы вычисляются по каждой группе товаров. Запрос работает в учебной базе магазина."],lang:"sql",code:`SELECT p.name, SUM(i.qty) AS sold,
       SUM(i.qty*i.unit_price) AS revenue
FROM order_items i JOIN products p ON p.id=i.product_id
GROUP BY p.id,p.name
ORDER BY revenue DESC;`},
{category:"SQL",title:"Продажи по месяцам и даты SQLite",steps:["ISO 8601 позволяет сортировать даты как строки. strftime('%Y-%m', дата) группирует по месяцу. Для интервалов с временем удобно использовать начало включительно и конец исключительно."],lang:"sql",code:`SELECT strftime('%Y-%m', o.created_at) AS month,
       SUM(i.qty*i.unit_price) AS revenue
FROM orders o JOIN order_items i ON i.order_id=o.id
GROUP BY month ORDER BY month;`},
{category:"Python библиотеки",title:"pandas — чтение SQL и экспорт таблицы",steps:["pandas нужен для анализа и табличных отчётов, не обязателен для CRUD. Установите python -m pip install pandas. Подключение откройте отдельно и закрывайте."],lang:"python",code:`import sqlite3
from contextlib import closing
import pandas as pd

with closing(sqlite3.connect(":memory:")) as db:
    db.execute("CREATE TABLE goods(name TEXT,price INTEGER)")
    db.executemany("INSERT INTO goods VALUES(?,?)", [("Ручка",50),("Линейка",30)])
    df = pd.read_sql_query("SELECT * FROM goods", db)
    print(df)
    df.to_csv("goods.csv", index=False, encoding="utf-8-sig")`},
{category:"Python библиотеки",title:"openpyxl — простой отчёт XLSX",steps:["Установите python -m pip install openpyxl. Workbook создаёт книгу, append добавляет строки; save записывает файл. В учебной работе экспортируйте только выбранные колонки, не пароли."],lang:"python",code:`from openpyxl import Workbook
wb = Workbook()
ws = wb.active
ws.title = "Ведомость"
ws.append(["Название","Количество","Цена"])
ws.append(["Ручка",2,50])
ws["A4"] = "Итого"
ws["B4"] = "=B2*C2"
wb.save("report.xlsx")`},
{category:"Python библиотеки",title:"python-docx — отчёт Word",steps:["Установите python -m pip install python-docx. Не путайте с устаревшим пакетом docx. Форматирование согласуйте с методичкой; вывод тестов переносите только после реальной проверки."],lang:"python",code:`from docx import Document
doc = Document()
doc.add_heading("Отчёт ПМ.11", 0)
doc.add_heading("Реализация базы данных", 1)
doc.add_paragraph("Описание проекта и выбранной СУБД.")
table = doc.add_table(rows=1, cols=2)
table.rows[0].cells[0].text = "Тест"
table.rows[0].cells[1].text = "Результат"
doc.save("practice_report.docx")`},
{category:"Python библиотеки",title:"logging — журнал приложения",steps:["Используйте logging вместо бессистемного print. Уровни DEBUG, INFO, WARNING, ERROR. Не пишите в журнал секреты, пароли и полные персональные данные."],lang:"python",code:`import logging
logging.basicConfig(filename="app.log", encoding="utf-8",
                    level=logging.INFO,
                    format="%(asctime)s %(levelname)s %(message)s")
logging.info("Приложение запущено")
try:
    int("abc")
except ValueError:
    logging.warning("Некорректный числовой ввод")`},
{category:"Python библиотеки",title:"re и datetime — валидация телефона и даты",steps:["Регулярные выражения проверяют формат, не достоверность номера. datetime.date.fromisoformat проверяет реальную календарную дату. Для обязательных полей проверяйте strip()."],lang:"python",code:`import re
from datetime import date
phone = "+79000000000"
print(bool(re.fullmatch(r"\\+7\\d{10}", phone)))
try:
    print(date.fromisoformat("2026-02-28"))
except ValueError:
    print("Неверная дата")`},
{category:"Ошибки",title:"pip не найден / команда python не распознана",steps:["Проверьте python --version или py --version на Windows, python3 --version на Linux/macOS. Установите Python официальным способом и включите PATH, если требуется. В IDE выберите правильный интерпретатор. Используйте python -m pip вместо отдельного pip."],lang:"bash",code:"python --version\npython -m pip --version\npython -m pip list"},
{category:"Ошибки",title:"Отладка проблем с файлами и UTF-8",steps:["FileNotFoundError: выведите абсолютный путь и проверьте существование файла. PermissionError: закройте программу, использующую файл, либо найдите доступную папку. UnicodeDecodeError: уточните реальную кодировку файла; не игнорируйте ошибки наугад."],lang:"python",code:"from pathlib import Path\np = Path('database.sqlite').resolve()\nprint(p, p.exists())"},
{category:"Проектирование БД",title:"Практическое упражнение: библиотека и выдача книг",steps:["Спроектируйте книги, читателей, экземпляры и выдачи. Книга описывает издание, экземпляр — физическую единицу, выдача — факт передачи экземпляра читателю. Признак возврата можно выразить nullable return_date.","Проверьте, как получить просроченные выдачи и доступные экземпляры. Продумайте ограничение одной активной выдачи на экземпляр. В SQLite подходит частичный уникальный индекс WHERE return_date IS NULL.","Сравните с собственным проектом: в реальном задании набор атрибутов определяется текстом билета."]},
];
HELP.push(...WORKFLOW_LESSONS.map(h=>({...h,keywords:h.category+" "+h.title,ultimate:true,lang:h.lang||"",code:h.code||""})));
