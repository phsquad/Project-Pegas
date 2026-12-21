/* Adapted from the user-supplied constructor; distinct from official tickets. */
const expandedCatalog=[
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Магазин техники (расширенная схема)",
  "tables": [
   {
    "name": "categories",
    "label": "Категории",
    "fields": [
     {
      "name": "category_name",
      "label": "Название категории",
      "type": "text",
      "required": true
     },
     {
      "name": "description",
      "label": "Описание",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "suppliers",
    "label": "Поставщики",
    "fields": [
     {
      "name": "company_name",
      "label": "Название компании",
      "type": "text",
      "required": true
     },
     {
      "name": "contact_phone",
      "label": "Контактный телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "city",
      "label": "Город",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "products",
    "label": "Товары",
    "fields": [
     {
      "name": "category_id",
      "label": "Категории (ID)",
      "type": "int",
      "required": true,
      "ref": "categories"
     },
     {
      "name": "supplier_id",
      "label": "Поставщики (ID)",
      "type": "int",
      "required": true,
      "ref": "suppliers"
     },
     {
      "name": "product_name",
      "label": "Название товара",
      "type": "text",
      "required": true
     },
     {
      "name": "model",
      "label": "Model",
      "type": "text",
      "required": true
     },
     {
      "name": "price",
      "label": "Цена",
      "type": "real",
      "required": true
     },
     {
      "name": "stock_quantity",
      "label": "Остаток",
      "type": "int",
      "required": true
     },
     {
      "name": "warranty_months",
      "label": "Warranty months",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "clients",
    "label": "Клиенты",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "email",
      "label": "Электронная почта",
      "type": "text",
      "required": false
     },
     {
      "name": "discount_rate",
      "label": "Скидка",
      "type": "real",
      "required": false
     }
    ]
   },
   {
    "name": "orders",
    "label": "Заказы",
    "fields": [
     {
      "name": "client_id",
      "label": "Клиенты (ID)",
      "type": "int",
      "required": true,
      "ref": "clients"
     },
     {
      "name": "order_date",
      "label": "Дата заказа",
      "type": "date",
      "required": true
     },
     {
      "name": "order_status",
      "label": "Статус заказа",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "order_items",
    "label": "Позиции заказа",
    "fields": [
     {
      "name": "order_id",
      "label": "Заказы (ID)",
      "type": "int",
      "required": true,
      "ref": "orders"
     },
     {
      "name": "product_id",
      "label": "Товары (ID)",
      "type": "int",
      "required": true,
      "ref": "products"
     },
     {
      "name": "quantity",
      "label": "Количество",
      "type": "int",
      "required": true
     },
     {
      "name": "unit_price",
      "label": "Цена за единицу",
      "type": "real",
      "required": true
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 1,
  "assignment": "Учебная предметная область: Магазин техники\n\nБаза данных предназначена для учета продаж электроники и бытовой техники. В системе хранятся сведения о категориях, поставщиках, товарах на складе, клиентах и оформленных заказах с составом позиций.\n\nИсходные рекомендации по нормализации:\nВсе атрибуты приведены к неделимому (атомарному) виду. ФИО покупателей хранятся в виде отдельных полей, контактные телефоны и адреса атомарны. В одной ячейке хранится только одно значение, исключены списки товаров через запятую.\nБаза находится в 1NF. В промежуточной таблице позиций заказа 'order_items' с составным ключом (order_id, product_id) все характеристики зависят от полного ключа (количество и цена на момент продажи). Данные о самом товаре (название, бренд, гарантия) вынесены в таблицу 'products'.\nБаза находится во 2NF. Устранены транзитивные зависимости: сведения о категориях товаров вынесены в таблицу 'categories', а данные поставщиков — в 'suppliers'. Таблица товаров ссылается на них через внешние ключи, исключая избыточное дублирование контактов поставщика.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Туристическое бюро (расширенная схема)",
  "tables": [
   {
    "name": "countries",
    "label": "Countries",
    "fields": [
     {
      "name": "country_name",
      "label": "Country name",
      "type": "text",
      "required": true
     },
     {
      "name": "visa_required",
      "label": "Visa required",
      "type": "int",
      "required": true
     },
     {
      "name": "currency",
      "label": "Currency",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "hotels",
    "label": "Гостиницы",
    "fields": [
     {
      "name": "country_id",
      "label": "Countries (ID)",
      "type": "int",
      "required": true,
      "ref": "countries"
     },
     {
      "name": "hotel_name",
      "label": "Hotel name",
      "type": "text",
      "required": true
     },
     {
      "name": "stars",
      "label": "Stars",
      "type": "int",
      "required": true
     },
     {
      "name": "address",
      "label": "Адрес",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "tours",
    "label": "Туры",
    "fields": [
     {
      "name": "hotel_id",
      "label": "Гостиницы (ID)",
      "type": "int",
      "required": true,
      "ref": "hotels"
     },
     {
      "name": "tour_title",
      "label": "Tour title",
      "type": "text",
      "required": true
     },
     {
      "name": "start_date",
      "label": "Start date",
      "type": "date",
      "required": true
     },
     {
      "name": "duration_nights",
      "label": "Duration nights",
      "type": "int",
      "required": true
     },
     {
      "name": "price_per_person",
      "label": "Price per person",
      "type": "real",
      "required": true
     },
     {
      "name": "max_tourists",
      "label": "Max tourists",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "clients",
    "label": "Клиенты",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "passport_series_num",
      "label": "Passport series num",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "email",
      "label": "Электронная почта",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "bookings",
    "label": "Bookings",
    "fields": [
     {
      "name": "tour_id",
      "label": "Туры (ID)",
      "type": "int",
      "required": true,
      "ref": "tours"
     },
     {
      "name": "client_id",
      "label": "Клиенты (ID)",
      "type": "int",
      "required": true,
      "ref": "clients"
     },
     {
      "name": "tourists_count",
      "label": "Tourists count",
      "type": "int",
      "required": true
     },
     {
      "name": "booking_date",
      "label": "Booking date",
      "type": "date",
      "required": false
     },
     {
      "name": "total_price",
      "label": "Total price",
      "type": "real",
      "required": true
     },
     {
      "name": "payment_status",
      "label": "Payment status",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 2,
  "assignment": "Учебная предметная область: Туристическое бюро\n\nБаза данных предназначена для учета путевок туристического агентства. В системе хранятся данные о странах, отелях, сформированных турах, клиентах и договорах бронирования поездок.\n\nИсходные рекомендации по нормализации:\nВсе данные атомарны: даты заезда/выезда разбиты по дням, паспортные данные туристов хранятся в строгих полях серии и номера.\nВ 1NF. Информация об отелях вынесена в отдельную таблицу 'hotels' с внешним ключом на страну. Стоимость тура и даты поездки зависят от конкретного ID тура.\nВо 2NF. Устранены транзитивные зависимости: справочник стран и курортов вынесен в 'countries', отели привязаны к странам, а бронирование связывает туриста с выбранным туром.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Библиотека (расширенная схема)",
  "tables": [
   {
    "name": "authors",
    "label": "Авторы",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "birth_year",
      "label": "Birth year",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "genres",
    "label": "Жанры",
    "fields": [
     {
      "name": "genre_name",
      "label": "Genre name",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "books",
    "label": "Книги",
    "fields": [
     {
      "name": "author_id",
      "label": "Авторы (ID)",
      "type": "int",
      "required": true,
      "ref": "authors"
     },
     {
      "name": "genre_id",
      "label": "Жанры (ID)",
      "type": "int",
      "required": true,
      "ref": "genres"
     },
     {
      "name": "title",
      "label": "Название",
      "type": "text",
      "required": true
     },
     {
      "name": "publish_year",
      "label": "Publish year",
      "type": "int",
      "required": false
     },
     {
      "name": "isbn",
      "label": "Isbn",
      "type": "text",
      "required": false
     },
     {
      "name": "total_copies",
      "label": "Total copies",
      "type": "int",
      "required": true
     }
    ]
   },
   {
    "name": "readers",
    "label": "Читатели",
    "fields": [
     {
      "name": "ticket_number",
      "label": "Ticket number",
      "type": "text",
      "required": true
     },
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "registration_date",
      "label": "Registration date",
      "type": "date",
      "required": false
     }
    ]
   },
   {
    "name": "book_loans",
    "label": "Book loans",
    "fields": [
     {
      "name": "book_id",
      "label": "Книги (ID)",
      "type": "int",
      "required": true,
      "ref": "books"
     },
     {
      "name": "reader_id",
      "label": "Читатели (ID)",
      "type": "int",
      "required": true,
      "ref": "readers"
     },
     {
      "name": "loan_date",
      "label": "Loan date",
      "type": "date",
      "required": true
     },
     {
      "name": "due_date",
      "label": "Due date",
      "type": "date",
      "required": true
     },
     {
      "name": "return_date",
      "label": "Return date",
      "type": "date",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 3,
  "assignment": "Учебная предметная область: Библиотека\n\nБаза данных предназначена для автоматизации работы библиотеки. В системе ведется учет книжного фонда (авторы, жанры, книги), зарегистрированных читателей и фиксации выдачи/возврата литературы.\n\nИсходные рекомендации по нормализации:\nАвторы, названия и годы издания атомарны. Исключены перечисления авторов через точку с запятой в одной ячейке книги.\nВ 1NF. Каталог авторов и жанров вынесен в самостоятельные таблицы. В таблице выдачи книг 'book_loans' дата выдачи и возврата привязаны к конкретному экземпляру и читателю.\nВо 2NF. Нет транзитивных зависимостей: читательский билет хранит персональные данные читателя, а выдача книг содержит только внешние ключи на книгу и читателя.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Музей (расширенная схема)",
  "tables": [
   {
    "name": "halls",
    "label": "Залы",
    "fields": [
     {
      "name": "hall_name",
      "label": "Hall name",
      "type": "text",
      "required": true
     },
     {
      "name": "floor_num",
      "label": "Floor num",
      "type": "int",
      "required": true
     },
     {
      "name": "area_sqm",
      "label": "Area sqm",
      "type": "real",
      "required": true
     }
    ]
   },
   {
    "name": "exhibitions",
    "label": "Exhibitions",
    "fields": [
     {
      "name": "hall_id",
      "label": "Залы (ID)",
      "type": "int",
      "required": true,
      "ref": "halls"
     },
     {
      "name": "title",
      "label": "Название",
      "type": "text",
      "required": true
     },
     {
      "name": "start_date",
      "label": "Start date",
      "type": "date",
      "required": true
     },
     {
      "name": "end_date",
      "label": "End date",
      "type": "date",
      "required": true
     },
     {
      "name": "ticket_price",
      "label": "Ticket price",
      "type": "real",
      "required": true
     }
    ]
   },
   {
    "name": "exhibits",
    "label": "Экспонаты",
    "fields": [
     {
      "name": "exhibition_id",
      "label": "Exhibitions (ID)",
      "type": "int",
      "required": true,
      "ref": "exhibitions"
     },
     {
      "name": "inventory_num",
      "label": "Inventory num",
      "type": "text",
      "required": true
     },
     {
      "name": "name",
      "label": "Название",
      "type": "text",
      "required": true
     },
     {
      "name": "creation_century",
      "label": "Creation century",
      "type": "text",
      "required": false
     },
     {
      "name": "insurance_value",
      "label": "Insurance value",
      "type": "real",
      "required": false
     }
    ]
   },
   {
    "name": "guides",
    "label": "Guides",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "category",
      "label": "Category",
      "type": "text",
      "required": false
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "excursion_bookings",
    "label": "Excursion bookings",
    "fields": [
     {
      "name": "exhibition_id",
      "label": "Exhibitions (ID)",
      "type": "int",
      "required": true,
      "ref": "exhibitions"
     },
     {
      "name": "guide_id",
      "label": "Guides (ID)",
      "type": "int",
      "required": true,
      "ref": "guides"
     },
     {
      "name": "booking_date",
      "label": "Booking date",
      "type": "text",
      "required": true
     },
     {
      "name": "visitors_count",
      "label": "Visitors count",
      "type": "int",
      "required": true
     },
     {
      "name": "organization_name",
      "label": "Organization name",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 4,
  "assignment": "Учебная предметная область: Музей\n\nБаза данных предназначена для учета музейных фондов и экскурсий. Ведется учет залов, выставок, экспонатов, закрепленных экскурсоводов и проводимых групповых экскурсий.\n\nИсходные рекомендации по нормализации:\nВсе реквизиты экспоната (наименование, эпоха, страховая стоимость) атомарны.\nВ 1NF. Залы и тематические выставки разделены по отдельным таблицам. Характеристики зала (этаж, площадь) не дублируются в каждой строке экспоната.\nВо 2NF. Экскурсоводы вынесены в отдельную сущность; в таблице бронирования экскурсий хранятся только ссылки на гида, зал и группу.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Парк культуры и отдыха (расширенная схема)",
  "tables": [
   {
    "name": "park_zones",
    "label": "Park zones",
    "fields": [
     {
      "name": "zone_name",
      "label": "Zone name",
      "type": "text",
      "required": true
     },
     {
      "name": "theme_description",
      "label": "Theme description",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "operators",
    "label": "Operators",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "cert_expiry_date",
      "label": "Cert expiry date",
      "type": "date",
      "required": true
     }
    ]
   },
   {
    "name": "attractions",
    "label": "Attractions",
    "fields": [
     {
      "name": "zone_id",
      "label": "Park zones (ID)",
      "type": "int",
      "required": true,
      "ref": "park_zones"
     },
     {
      "name": "operator_id",
      "label": "Operators (ID)",
      "type": "int",
      "required": true,
      "ref": "operators"
     },
     {
      "name": "title",
      "label": "Название",
      "type": "text",
      "required": true
     },
     {
      "name": "ticket_price",
      "label": "Ticket price",
      "type": "real",
      "required": true
     },
     {
      "name": "min_age",
      "label": "Min age",
      "type": "int",
      "required": false
     },
     {
      "name": "capacity_persons",
      "label": "Capacity persons",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "ticket_sales",
    "label": "Ticket sales",
    "fields": [
     {
      "name": "attraction_id",
      "label": "Attractions (ID)",
      "type": "int",
      "required": true,
      "ref": "attractions"
     },
     {
      "name": "sale_datetime",
      "label": "Sale datetime",
      "type": "text",
      "required": false
     },
     {
      "name": "tickets_qty",
      "label": "Tickets qty",
      "type": "int",
      "required": true
     },
     {
      "name": "total_amount",
      "label": "Total amount",
      "type": "real",
      "required": true
     },
     {
      "name": "payment_type",
      "label": "Payment type",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 5,
  "assignment": "Учебная предметная область: Парк культуры и отдыха\n\nБаза данных предназначена для учета работы аттракционов городского парка. Фиксируются зоны парка, аттракционы, операторы и проданные билеты посетителям.\n\nИсходные рекомендации по нормализации:\nДанные о билетах, посетителях и времени сеанса атомарны.\nВ 1NF. Информация о зонах парка вынесена в отдельную сущность; параметры аттракциона (возрастной допуск, вместимость) зависят от ID аттракциона.\nВо 2NF. Операторы и билеты разделены; журнал продажи билетов хранит внешние ключи аттракциона и типа билета.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Страховая компания (расширенная схема)",
  "tables": [
   {
    "name": "insurance_types",
    "label": "Insurance types",
    "fields": [
     {
      "name": "type_name",
      "label": "Type name",
      "type": "text",
      "required": true
     },
     {
      "name": "base_rate",
      "label": "Base rate",
      "type": "real",
      "required": true
     }
    ]
   },
   {
    "name": "clients",
    "label": "Клиенты",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "passport_num",
      "label": "Passport num",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "city",
      "label": "Город",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "agents",
    "label": "Agents",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "branch_office",
      "label": "Branch office",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "policies",
    "label": "Policies",
    "fields": [
     {
      "name": "policy_number",
      "label": "Policy number",
      "type": "text",
      "required": true
     },
     {
      "name": "type_id",
      "label": "Insurance types (ID)",
      "type": "int",
      "required": true,
      "ref": "insurance_types"
     },
     {
      "name": "client_id",
      "label": "Клиенты (ID)",
      "type": "int",
      "required": true,
      "ref": "clients"
     },
     {
      "name": "agent_id",
      "label": "Agents (ID)",
      "type": "int",
      "required": true,
      "ref": "agents"
     },
     {
      "name": "issue_date",
      "label": "Issue date",
      "type": "date",
      "required": true
     },
     {
      "name": "end_date",
      "label": "End date",
      "type": "date",
      "required": true
     },
     {
      "name": "insured_sum",
      "label": "Insured sum",
      "type": "real",
      "required": true
     },
     {
      "name": "premium_cost",
      "label": "Premium cost",
      "type": "real",
      "required": true
     }
    ]
   },
   {
    "name": "claims",
    "label": "Claims",
    "fields": [
     {
      "name": "policy_id",
      "label": "Policies (ID)",
      "type": "int",
      "required": true,
      "ref": "policies"
     },
     {
      "name": "incident_date",
      "label": "Incident date",
      "type": "date",
      "required": true
     },
     {
      "name": "claimed_amount",
      "label": "Claimed amount",
      "type": "real",
      "required": true
     },
     {
      "name": "approved_amount",
      "label": "Approved amount",
      "type": "real",
      "required": false
     },
     {
      "name": "claim_status",
      "label": "Claim status",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 6,
  "assignment": "Учебная предметная область: Страховая компания\n\nБаза данных предназначена для учета услуг страхования. В системе хранятся виды страхования, агенты, клиенты, оформленные полисы и выплаты по страховым случаям.\n\nИсходные рекомендации по нормализации:\nВсе реквизиты договора (номер полиса, суммы, даты) атомарны.\nВ 1NF. Виды страхования вынесены в 'insurance_types'. Данные страховых агентов не дублируются в договорах.\nВо 2NF. Страховые выплаты по страховым случаям привязаны к конкретному полису и не содержат дублирования данных клиента.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Магазин игрушек (расширенная схема)",
  "tables": [
   {
    "name": "age_categories",
    "label": "Age categories",
    "fields": [
     {
      "name": "category_title",
      "label": "Category title",
      "type": "text",
      "required": true
     },
     {
      "name": "min_age_months",
      "label": "Min age months",
      "type": "int",
      "required": true
     },
     {
      "name": "max_age_months",
      "label": "Max age months",
      "type": "int",
      "required": true
     }
    ]
   },
   {
    "name": "brands",
    "label": "Brands",
    "fields": [
     {
      "name": "brand_name",
      "label": "Brand name",
      "type": "text",
      "required": true
     },
     {
      "name": "country",
      "label": "Country",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "toys",
    "label": "Toys",
    "fields": [
     {
      "name": "category_id",
      "label": "Age categories (ID)",
      "type": "int",
      "required": true,
      "ref": "age_categories"
     },
     {
      "name": "brand_id",
      "label": "Brands (ID)",
      "type": "int",
      "required": true,
      "ref": "brands"
     },
     {
      "name": "toy_name",
      "label": "Toy name",
      "type": "text",
      "required": true
     },
     {
      "name": "price",
      "label": "Цена",
      "type": "real",
      "required": true
     },
     {
      "name": "stock_quantity",
      "label": "Остаток",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "customers",
    "label": "Покупатели",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "bonus_points",
      "label": "Bonus points",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "sales",
    "label": "Sales",
    "fields": [
     {
      "name": "customer_id",
      "label": "Покупатели (ID)",
      "type": "int",
      "required": false,
      "ref": "customers"
     },
     {
      "name": "sale_date",
      "label": "Sale date",
      "type": "text",
      "required": false
     },
     {
      "name": "total_amount",
      "label": "Total amount",
      "type": "real",
      "required": true
     }
    ]
   },
   {
    "name": "sale_items",
    "label": "Sale items",
    "fields": [
     {
      "name": "sale_id",
      "label": "Sales (ID)",
      "type": "int",
      "required": true,
      "ref": "sales"
     },
     {
      "name": "toy_id",
      "label": "Toys (ID)",
      "type": "int",
      "required": true,
      "ref": "toys"
     },
     {
      "name": "quantity",
      "label": "Количество",
      "type": "int",
      "required": true
     },
     {
      "name": "price",
      "label": "Цена",
      "type": "real",
      "required": true
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 7,
  "assignment": "Учебная предметная область: Магазин игрушек\n\nБаза данных предназначена для учета детских товаров. Хранятся сведения о брендах, возрастных категориях, игрушках на складе, покупателях и чеках продаж.\n\nИсходные рекомендации по нормализации:\nВсе атрибуты атомарны; цены и возрастные ограничения разделены.\nВ 1NF. Производители и возрастные категории вынесены в отдельные таблицы. Описание бренда не дублируется в товарах.\nВо 2NF. Чек и состав чека разделены на 'sales' и 'sale_items' для исключения аномалий модификации.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "ЖКХ (расширенная схема)",
  "tables": [
   {
    "name": "houses",
    "label": "Houses",
    "fields": [
     {
      "name": "street",
      "label": "Street",
      "type": "text",
      "required": true
     },
     {
      "name": "house_number",
      "label": "House number",
      "type": "text",
      "required": true
     },
     {
      "name": "floors",
      "label": "Floors",
      "type": "int",
      "required": false
     },
     {
      "name": "entrances",
      "label": "Entrances",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "apartments",
    "label": "Квартиры",
    "fields": [
     {
      "name": "house_id",
      "label": "Houses (ID)",
      "type": "int",
      "required": true,
      "ref": "houses"
     },
     {
      "name": "apt_number",
      "label": "Apt number",
      "type": "int",
      "required": true
     },
     {
      "name": "area_sqm",
      "label": "Area sqm",
      "type": "real",
      "required": true
     },
     {
      "name": "resident_name",
      "label": "Resident name",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "utility_services",
    "label": "Utility services",
    "fields": [
     {
      "name": "service_name",
      "label": "Service name",
      "type": "text",
      "required": true
     },
     {
      "name": "unit_measure",
      "label": "Unit measure",
      "type": "text",
      "required": true
     },
     {
      "name": "tariff_rate",
      "label": "Tariff rate",
      "type": "real",
      "required": true
     }
    ]
   },
   {
    "name": "utility_bills",
    "label": "Utility bills",
    "fields": [
     {
      "name": "account_id",
      "label": "Квартиры (ID)",
      "type": "int",
      "required": true,
      "ref": "apartments"
     },
     {
      "name": "service_id",
      "label": "Utility services (ID)",
      "type": "int",
      "required": true,
      "ref": "utility_services"
     },
     {
      "name": "bill_month",
      "label": "Bill month",
      "type": "text",
      "required": true
     },
     {
      "name": "consumed_volume",
      "label": "Consumed volume",
      "type": "real",
      "required": true
     },
     {
      "name": "total_charged",
      "label": "Total charged",
      "type": "real",
      "required": true
     },
     {
      "name": "is_paid",
      "label": "Is paid",
      "type": "int",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 8,
  "assignment": "Учебная предметная область: ЖКХ\n\nБаза данных предназначена для учета коммунальных начислений. Ведется учет многоквартирных домов, квартир и лицевых счетов жильцов, тарифов ЖКХ и сформированных квитанций.\n\nИсходные рекомендации по нормализации:\nАдрес дома (улица, номер) и данные жильцов атомарны.\nВ 1NF. Информация о домах вынесена в 'houses'. Данные тарифов ЖКХ вынесены в 'utility_services'.\nВо 2NF. Лицевой счет жильца привязан к конкретной квартире. Квитанция начисления связывает лицевой счет, услугу и объем потребления.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Библиотека (Электронный читальный зал) (расширенная схема)",
  "tables": [
   {
    "name": "publishers",
    "label": "Publishers",
    "fields": [
     {
      "name": "publisher_name",
      "label": "Publisher name",
      "type": "text",
      "required": true
     },
     {
      "name": "city",
      "label": "Город",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "digital_resources",
    "label": "Digital resources",
    "fields": [
     {
      "name": "publisher_id",
      "label": "Publishers (ID)",
      "type": "int",
      "required": true,
      "ref": "publishers"
     },
     {
      "name": "title",
      "label": "Название",
      "type": "text",
      "required": true
     },
     {
      "name": "author",
      "label": "Author",
      "type": "text",
      "required": true
     },
     {
      "name": "file_format",
      "label": "File format",
      "type": "text",
      "required": false
     },
     {
      "name": "file_size_mb",
      "label": "File size mb",
      "type": "real",
      "required": false
     }
    ]
   },
   {
    "name": "user_accounts",
    "label": "User accounts",
    "fields": [
     {
      "name": "login",
      "label": "Login",
      "type": "text",
      "required": true
     },
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "student_group",
      "label": "Student group",
      "type": "text",
      "required": true
     },
     {
      "name": "email",
      "label": "Электронная почта",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "access_sessions",
    "label": "Access sessions",
    "fields": [
     {
      "name": "user_id",
      "label": "User accounts (ID)",
      "type": "int",
      "required": true,
      "ref": "user_accounts"
     },
     {
      "name": "resource_id",
      "label": "Digital resources (ID)",
      "type": "int",
      "required": true,
      "ref": "digital_resources"
     },
     {
      "name": "session_start",
      "label": "Session start",
      "type": "text",
      "required": false
     },
     {
      "name": "duration_minutes",
      "label": "Duration minutes",
      "type": "int",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 9,
  "assignment": "Учебная предметная область: Библиотека (Электронный читальный зал)\n\nБаза данных предназначена для электронного читального зала. В системе фиксируются издательства, электронные публикации, учетные записи читателей и сессии онлайн-доступа.\n\nИсходные рекомендации по нормализации:\nВсе реквизиты цифровой публикации атомарны.\nВ 1NF. Издательства и форматы файлов вынесены в отдельные таблицы.\nВо 2NF. Сессии доступа связывают аккаунт студента и электронный ресурс без транзитивных зависимостей.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Солнечная система (расширенная схема)",
  "tables": [
   {
    "name": "celestial_types",
    "label": "Celestial types",
    "fields": [
     {
      "name": "type_name",
      "label": "Type name",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "celestial_bodies",
    "label": "Celestial bodies",
    "fields": [
     {
      "name": "type_id",
      "label": "Celestial types (ID)",
      "type": "int",
      "required": true,
      "ref": "celestial_types"
     },
     {
      "name": "name",
      "label": "Название",
      "type": "text",
      "required": true
     },
     {
      "name": "radius_km",
      "label": "Radius km",
      "type": "real",
      "required": true
     },
     {
      "name": "mass_earth_units",
      "label": "Mass earth units",
      "type": "real",
      "required": true
     },
     {
      "name": "orbital_period_days",
      "label": "Orbital period days",
      "type": "real",
      "required": true
     },
     {
      "name": "has_atmosphere",
      "label": "Has atmosphere",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "moons",
    "label": "Moons",
    "fields": [
     {
      "name": "parent_planet_id",
      "label": "Celestial bodies (ID)",
      "type": "int",
      "required": true,
      "ref": "celestial_bodies"
     },
     {
      "name": "moon_name",
      "label": "Moon name",
      "type": "text",
      "required": true
     },
     {
      "name": "radius_km",
      "label": "Radius km",
      "type": "real",
      "required": true
     },
     {
      "name": "discovery_year",
      "label": "Discovery year",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "space_missions",
    "label": "Space missions",
    "fields": [
     {
      "name": "target_body_id",
      "label": "Celestial bodies (ID)",
      "type": "int",
      "required": true,
      "ref": "celestial_bodies"
     },
     {
      "name": "mission_name",
      "label": "Mission name",
      "type": "text",
      "required": true
     },
     {
      "name": "country_agency",
      "label": "Country agency",
      "type": "text",
      "required": true
     },
     {
      "name": "launch_year",
      "label": "Launch year",
      "type": "int",
      "required": true
     },
     {
      "name": "mission_status",
      "label": "Mission status",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 10,
  "assignment": "Учебная предметная область: Солнечная система\n\nБаза данных предназначена для каталогизации объектов Солнечной системы. Хранятся сведения о типах космических тел, планетах, их спутниках и исследовательских миссиях.\n\nИсходные рекомендации по нормализации:\nМасса, радиус, период обращения и имена тел атомарны.\nВ 1NF. Типы небесных тел вынесены в отдельную категорию. Параметры планеты не дублируются в спутниках.\nВо 2NF. Спутники привязаны к своей родительской планете; миссии связываются с объектом исследования.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Сервисный центр (расширенная схема)",
  "tables": [
   {
    "name": "device_types",
    "label": "Device types",
    "fields": [
     {
      "name": "type_name",
      "label": "Type name",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "clients",
    "label": "Клиенты",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "address",
      "label": "Адрес",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "masters",
    "label": "Masters",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "specialization",
      "label": "Specialization",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "repair_orders",
    "label": "Repair orders",
    "fields": [
     {
      "name": "client_id",
      "label": "Клиенты (ID)",
      "type": "int",
      "required": true,
      "ref": "clients"
     },
     {
      "name": "master_id",
      "label": "Masters (ID)",
      "type": "int",
      "required": true,
      "ref": "masters"
     },
     {
      "name": "device_type_id",
      "label": "Device types (ID)",
      "type": "int",
      "required": true,
      "ref": "device_types"
     },
     {
      "name": "device_model",
      "label": "Device model",
      "type": "text",
      "required": true
     },
     {
      "name": "serial_number",
      "label": "Serial number",
      "type": "text",
      "required": false
     },
     {
      "name": "reported_fault",
      "label": "Reported fault",
      "type": "text",
      "required": true
     },
     {
      "name": "acceptance_date",
      "label": "Acceptance date",
      "type": "date",
      "required": false
     },
     {
      "name": "completion_date",
      "label": "Completion date",
      "type": "date",
      "required": false
     },
     {
      "name": "work_cost",
      "label": "Work cost",
      "type": "real",
      "required": false
     },
     {
      "name": "order_status",
      "label": "Статус заказа",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "spare_parts",
    "label": "Spare parts",
    "fields": [
     {
      "name": "part_name",
      "label": "Part name",
      "type": "text",
      "required": true
     },
     {
      "name": "price",
      "label": "Цена",
      "type": "real",
      "required": true
     },
     {
      "name": "stock_qty",
      "label": "Stock qty",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "parts_used",
    "label": "Parts used",
    "fields": [
     {
      "name": "order_id",
      "label": "Repair orders (ID)",
      "type": "int",
      "required": true,
      "ref": "repair_orders"
     },
     {
      "name": "part_id",
      "label": "Spare parts (ID)",
      "type": "int",
      "required": true,
      "ref": "spare_parts"
     },
     {
      "name": "quantity",
      "label": "Количество",
      "type": "int",
      "required": true
     },
     {
      "name": "price_at_use",
      "label": "Price at use",
      "type": "real",
      "required": true
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 11,
  "assignment": "Учебная предметная область: Сервисный центр\n\nБаза данных предназначена для учета ремонта техники. В системе фиксируются категории устройств, мастера, клиенты, заказы на ремонт и использованные запчасти.\n\nИсходные рекомендации по нормализации:\nВсе данные (ФИО клиента, стоимость работ, серийный номер) атомарны.\nВ 1NF. Справочник типов техники и мастеров вынесен в отдельные таблицы.\nВо 2NF. Ремонтный заказ связывает клиента и мастера; расход запчастей привязан к конкретному наряду.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Склад (расширенная схема)",
  "tables": [
   {
    "name": "warehouses",
    "label": "Warehouses",
    "fields": [
     {
      "name": "warehouse_name",
      "label": "Warehouse name",
      "type": "text",
      "required": true
     },
     {
      "name": "location_address",
      "label": "Location address",
      "type": "text",
      "required": true
     },
     {
      "name": "capacity_pallets",
      "label": "Capacity pallets",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "suppliers",
    "label": "Поставщики",
    "fields": [
     {
      "name": "company_name",
      "label": "Название компании",
      "type": "text",
      "required": true
     },
     {
      "name": "inn",
      "label": "Inn",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "items",
    "label": "Позиции",
    "fields": [
     {
      "name": "warehouse_id",
      "label": "Warehouses (ID)",
      "type": "int",
      "required": true,
      "ref": "warehouses"
     },
     {
      "name": "item_sku",
      "label": "Item sku",
      "type": "text",
      "required": true
     },
     {
      "name": "item_name",
      "label": "Item name",
      "type": "text",
      "required": true
     },
     {
      "name": "unit",
      "label": "Unit",
      "type": "text",
      "required": false
     },
     {
      "name": "current_stock",
      "label": "Current stock",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "stock_movements",
    "label": "Stock movements",
    "fields": [
     {
      "name": "item_id",
      "label": "Позиции (ID)",
      "type": "int",
      "required": true,
      "ref": "items"
     },
     {
      "name": "supplier_id",
      "label": "Поставщики (ID)",
      "type": "int",
      "required": false,
      "ref": "suppliers"
     },
     {
      "name": "document_number",
      "label": "Document number",
      "type": "text",
      "required": true
     },
     {
      "name": "movement_type",
      "label": "Movement type",
      "type": "text",
      "required": true
     },
     {
      "name": "movement_date",
      "label": "Movement date",
      "type": "date",
      "required": false
     },
     {
      "name": "quantity",
      "label": "Количество",
      "type": "int",
      "required": true
     },
     {
      "name": "unit_price",
      "label": "Цена за единицу",
      "type": "real",
      "required": true
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 12,
  "assignment": "Учебная предметная область: Склад\n\nБаза данных предназначена для учета складских запасов. Ведется учет складов, номенклатуры товаров, поставщиков, приходных и расходных накладных.\n\nИсходные рекомендации по нормализации:\nВсе единицы измерения, количества и артикулы атомарны.\nВ 1NF. Информация о складах и поставщиках вынесена в отдельные таблицы.\nВо 2NF. Документ движения товаров ('stock_movements') связывает склад, товар и поставщика без транзитивной избыточности.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Спектакль (расширенная схема)",
  "tables": [
   {
    "name": "venues",
    "label": "Venues",
    "fields": [
     {
      "name": "venue_name",
      "label": "Venue name",
      "type": "text",
      "required": true
     },
     {
      "name": "capacity_seats",
      "label": "Capacity seats",
      "type": "int",
      "required": true
     }
    ]
   },
   {
    "name": "plays",
    "label": "Plays",
    "fields": [
     {
      "name": "title",
      "label": "Название",
      "type": "text",
      "required": true
     },
     {
      "name": "genre",
      "label": "Genre",
      "type": "text",
      "required": true
     },
     {
      "name": "duration_minutes",
      "label": "Duration minutes",
      "type": "int",
      "required": true
     },
     {
      "name": "age_limit",
      "label": "Age limit",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "actors",
    "label": "Актёры",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "rank_title",
      "label": "Rank title",
      "type": "text",
      "required": false
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "roles",
    "label": "Роли",
    "fields": [
     {
      "name": "play_id",
      "label": "Plays (ID)",
      "type": "int",
      "required": true,
      "ref": "plays"
     },
     {
      "name": "actor_id",
      "label": "Актёры (ID)",
      "type": "int",
      "required": true,
      "ref": "actors"
     },
     {
      "name": "character_name",
      "label": "Character name",
      "type": "text",
      "required": true
     },
     {
      "name": "is_main_role",
      "label": "Is main role",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "performances",
    "label": "Представления",
    "fields": [
     {
      "name": "play_id",
      "label": "Plays (ID)",
      "type": "int",
      "required": true,
      "ref": "plays"
     },
     {
      "name": "venue_id",
      "label": "Venues (ID)",
      "type": "int",
      "required": true,
      "ref": "venues"
     },
     {
      "name": "performance_datetime",
      "label": "Performance datetime",
      "type": "text",
      "required": true
     },
     {
      "name": "base_ticket_price",
      "label": "Base ticket price",
      "type": "real",
      "required": true
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 13,
  "assignment": "Учебная предметная область: Спектакль\n\nБаза данных предназначена для учета театрального репертуара. В системе хранятся залы, спектакли, актеры труппы, распределение ролей и расписание показов с билетами.\n\nИсходные рекомендации по нормализации:\nВсе данные о ролях, актерах и времени начала спектакля атомарны.\nВ 1NF. Репертуар спектаклей и залы театра вынесены в отдельные таблицы.\nВо 2NF. Актерский состав и роли связываются через таблицу 'roles'; сеансы спектаклей хранятся в 'performances'.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Автосалон (расширенная схема)",
  "tables": [
   {
    "name": "car_brands",
    "label": "Car brands",
    "fields": [
     {
      "name": "brand_name",
      "label": "Brand name",
      "type": "text",
      "required": true
     },
     {
      "name": "country_origin",
      "label": "Country origin",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "cars",
    "label": "Автомобили",
    "fields": [
     {
      "name": "brand_id",
      "label": "Car brands (ID)",
      "type": "int",
      "required": true,
      "ref": "car_brands"
     },
     {
      "name": "vin_code",
      "label": "Vin code",
      "type": "text",
      "required": true
     },
     {
      "name": "model",
      "label": "Model",
      "type": "text",
      "required": true
     },
     {
      "name": "manufacture_year",
      "label": "Manufacture year",
      "type": "int",
      "required": true
     },
     {
      "name": "color",
      "label": "Color",
      "type": "text",
      "required": false
     },
     {
      "name": "engine_power_hp",
      "label": "Engine power hp",
      "type": "int",
      "required": true
     },
     {
      "name": "price",
      "label": "Цена",
      "type": "real",
      "required": true
     },
     {
      "name": "is_sold",
      "label": "Is sold",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "managers",
    "label": "Managers",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "hire_date",
      "label": "Hire date",
      "type": "date",
      "required": false
     }
    ]
   },
   {
    "name": "clients",
    "label": "Клиенты",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "passport_data",
      "label": "Passport data",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "sale_contracts",
    "label": "Sale contracts",
    "fields": [
     {
      "name": "contract_number",
      "label": "Contract number",
      "type": "text",
      "required": true
     },
     {
      "name": "car_id",
      "label": "Автомобили (ID)",
      "type": "int",
      "required": true,
      "ref": "cars"
     },
     {
      "name": "client_id",
      "label": "Клиенты (ID)",
      "type": "int",
      "required": true,
      "ref": "clients"
     },
     {
      "name": "manager_id",
      "label": "Managers (ID)",
      "type": "int",
      "required": true,
      "ref": "managers"
     },
     {
      "name": "contract_date",
      "label": "Contract date",
      "type": "date",
      "required": false
     },
     {
      "name": "final_price",
      "label": "Final price",
      "type": "real",
      "required": true
     },
     {
      "name": "payment_method",
      "label": "Payment method",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 14,
  "assignment": "Учебная предметная область: Автосалон\n\nБаза данных предназначена для учета продаж автомобилей в автосалоне. Ведется каталог марок, авто в наличии (VIN, цена), менеджеров, клиентов и договоров купли-продажи.\n\nИсходные рекомендации по нормализации:\nVIN-номер, технические параметры и персональные данные клиентов атомарны.\nВ 1NF. Марки авто и менеджеры вынесены в отдельные сущности. Технические характеристики модели не зависят от конкретного покупателя.\nВо 2NF. Договор купли-продажи связывает покупателя, менеджера и конкретный автомобиль без транзитивного дублирования реквизитов автосалона.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Родословная (расширенная схема)",
  "tables": [
   {
    "name": "persons",
    "label": "Люди",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "gender",
      "label": "Gender",
      "type": "text",
      "required": true
     },
     {
      "name": "birth_date",
      "label": "Дата рождения",
      "type": "date",
      "required": true
     },
     {
      "name": "death_date",
      "label": "Death date",
      "type": "date",
      "required": false
     },
     {
      "name": "birth_place",
      "label": "Birth place",
      "type": "text",
      "required": false
     },
     {
      "name": "profession",
      "label": "Profession",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "family_relations",
    "label": "Family relations",
    "fields": [
     {
      "name": "person1_id",
      "label": "Люди (ID)",
      "type": "int",
      "required": true,
      "ref": "persons"
     },
     {
      "name": "person2_id",
      "label": "Люди (ID)",
      "type": "int",
      "required": true,
      "ref": "persons"
     },
     {
      "name": "relation_type",
      "label": "Relation type",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "life_events",
    "label": "Life events",
    "fields": [
     {
      "name": "person_id",
      "label": "Люди (ID)",
      "type": "int",
      "required": true,
      "ref": "persons"
     },
     {
      "name": "event_title",
      "label": "Event title",
      "type": "text",
      "required": true
     },
     {
      "name": "event_date",
      "label": "Event date",
      "type": "date",
      "required": false
     },
     {
      "name": "event_description",
      "label": "Event description",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 15,
  "assignment": "Учебная предметная область: Родословная\n\nБаза данных предназначена для ведения генеалогического древа. Фиксируются персоны, родственные связи (родители, дети, супруги) и семейные памятные события.\n\nИсходные рекомендации по нормализации:\nФИО, даты жизни, места рождения атомарны.\nВ 1NF. Таблица персон содержит уникальный идентификатор каждого родственника.\nВо 2NF. Родственные связи вынесены в отдельную промежуточную таблицу 'family_relations', связывающую две персоны типом родства.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Филармония (расширенная схема)",
  "tables": [
   {
    "name": "concert_halls",
    "label": "Concert halls",
    "fields": [
     {
      "name": "hall_name",
      "label": "Hall name",
      "type": "text",
      "required": true
     },
     {
      "name": "capacity_seats",
      "label": "Capacity seats",
      "type": "int",
      "required": true
     },
     {
      "name": "has_organ",
      "label": "Has organ",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "orchestras",
    "label": "Orchestras",
    "fields": [
     {
      "name": "orchestra_name",
      "label": "Orchestra name",
      "type": "text",
      "required": true
     },
     {
      "name": "conductor_name",
      "label": "Conductor name",
      "type": "text",
      "required": true
     },
     {
      "name": "genre",
      "label": "Genre",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "concerts",
    "label": "Concerts",
    "fields": [
     {
      "name": "hall_id",
      "label": "Concert halls (ID)",
      "type": "int",
      "required": true,
      "ref": "concert_halls"
     },
     {
      "name": "orchestra_id",
      "label": "Orchestras (ID)",
      "type": "int",
      "required": true,
      "ref": "orchestras"
     },
     {
      "name": "concert_title",
      "label": "Concert title",
      "type": "text",
      "required": true
     },
     {
      "name": "concert_datetime",
      "label": "Concert datetime",
      "type": "text",
      "required": true
     },
     {
      "name": "ticket_base_price",
      "label": "Ticket base price",
      "type": "real",
      "required": true
     }
    ]
   },
   {
    "name": "ticket_orders",
    "label": "Ticket orders",
    "fields": [
     {
      "name": "concert_id",
      "label": "Concerts (ID)",
      "type": "int",
      "required": true,
      "ref": "concerts"
     },
     {
      "name": "client_name",
      "label": "Client name",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "row_number",
      "label": "Row number",
      "type": "int",
      "required": true
     },
     {
      "name": "seat_number",
      "label": "Seat number",
      "type": "int",
      "required": true
     },
     {
      "name": "final_price",
      "label": "Final price",
      "type": "real",
      "required": true
     },
     {
      "name": "order_time",
      "label": "Order time",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 16,
  "assignment": "Учебная предметная область: Филармония\n\nБаза данных предназначена для учета концертной деятельности филармонии. Хранятся сведения о концертных залах, оркестрах, программах концертов и заказах билетов.\n\nИсходные рекомендации по нормализации:\nВремя, длительность концерта и реквизиты музыкантов атомарны.\nВ 1NF. Справочник оркестров и залов вынесен в отдельные таблицы.\nВо 2NF. Концертная программа связывает оркестр, солистов и зал без дублирования характеристик инструментов.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Жилой комплекс (расширенная схема)",
  "tables": [
   {
    "name": "buildings",
    "label": "Здания",
    "fields": [
     {
      "name": "corpus_number",
      "label": "Corpus number",
      "type": "text",
      "required": true
     },
     {
      "name": "floors",
      "label": "Floors",
      "type": "int",
      "required": true
     },
     {
      "name": "readiness_status",
      "label": "Readiness status",
      "type": "text",
      "required": false
     },
     {
      "name": "deadline_quarter",
      "label": "Deadline quarter",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "apartments",
    "label": "Квартиры",
    "fields": [
     {
      "name": "building_id",
      "label": "Здания (ID)",
      "type": "int",
      "required": true,
      "ref": "buildings"
     },
     {
      "name": "apt_number",
      "label": "Apt number",
      "type": "int",
      "required": true
     },
     {
      "name": "floor",
      "label": "Floor",
      "type": "int",
      "required": true
     },
     {
      "name": "rooms_count",
      "label": "Rooms count",
      "type": "int",
      "required": true
     },
     {
      "name": "total_area_sqm",
      "label": "Total area sqm",
      "type": "real",
      "required": true
     },
     {
      "name": "price_total",
      "label": "Price total",
      "type": "real",
      "required": true
     },
     {
      "name": "sale_status",
      "label": "Sale status",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "clients",
    "label": "Клиенты",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "passport_data",
      "label": "Passport data",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "purchase_deals",
    "label": "Purchase deals",
    "fields": [
     {
      "name": "contract_number",
      "label": "Contract number",
      "type": "text",
      "required": true
     },
     {
      "name": "apartment_id",
      "label": "Квартиры (ID)",
      "type": "int",
      "required": true,
      "ref": "apartments"
     },
     {
      "name": "client_id",
      "label": "Клиенты (ID)",
      "type": "int",
      "required": true,
      "ref": "clients"
     },
     {
      "name": "deal_date",
      "label": "Deal date",
      "type": "date",
      "required": false
     },
     {
      "name": "agreed_price",
      "label": "Agreed price",
      "type": "real",
      "required": true
     },
     {
      "name": "payment_type",
      "label": "Payment type",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 17,
  "assignment": "Учебная предметная область: Жилой комплекс\n\nБаза данных предназначена для учета квартир в жилом комплексе. Ведется учет корпусов дома, квартир (этаж, площадь, стоимость), дольщиков и договоров купли-продажи.\n\nИсходные рекомендации по нормализации:\nПлощадь, этажность, суммы сделок атомарны.\nВ 1NF. Корпуса ЖК и планировки квартир вынесены в отдельные таблицы.\nВо 2NF. Договор долевого участия связывает покупателя и конкретную квартиру без дублирования характеристик дома.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Спортивный клуб (расширенная схема)",
  "tables": [
   {
    "name": "memberships",
    "label": "Memberships",
    "fields": [
     {
      "name": "title",
      "label": "Название",
      "type": "text",
      "required": true
     },
     {
      "name": "validity_days",
      "label": "Validity days",
      "type": "int",
      "required": true
     },
     {
      "name": "price",
      "label": "Цена",
      "type": "real",
      "required": true
     },
     {
      "name": "has_pool",
      "label": "Has pool",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "trainers",
    "label": "Trainers",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "specialization",
      "label": "Specialization",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "clients",
    "label": "Клиенты",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "birth_date",
      "label": "Дата рождения",
      "type": "date",
      "required": true
     }
    ]
   },
   {
    "name": "client_cards",
    "label": "Client cards",
    "fields": [
     {
      "name": "card_code",
      "label": "Card code",
      "type": "text",
      "required": true
     },
     {
      "name": "client_id",
      "label": "Клиенты (ID)",
      "type": "int",
      "required": true,
      "ref": "clients"
     },
     {
      "name": "membership_id",
      "label": "Memberships (ID)",
      "type": "int",
      "required": true,
      "ref": "memberships"
     },
     {
      "name": "start_date",
      "label": "Start date",
      "type": "date",
      "required": true
     },
     {
      "name": "end_date",
      "label": "End date",
      "type": "date",
      "required": true
     },
     {
      "name": "is_active",
      "label": "Is active",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "workouts",
    "label": "Workouts",
    "fields": [
     {
      "name": "card_id",
      "label": "Client cards (ID)",
      "type": "int",
      "required": true,
      "ref": "client_cards"
     },
     {
      "name": "trainer_id",
      "label": "Trainers (ID)",
      "type": "int",
      "required": false,
      "ref": "trainers"
     },
     {
      "name": "workout_date",
      "label": "Workout date",
      "type": "text",
      "required": false
     },
     {
      "name": "activity_type",
      "label": "Activity type",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 18,
  "assignment": "Учебная предметная область: Спортивный клуб\n\nБаза данных предназначена для учета работы фитнес-клуба. В системе фиксируются виды клубных карт, тренеры, клиенты, выданные абонементы и посещения тренировок.\n\nИсходные рекомендации по нормализации:\nВсе реквизиты тренировок, тренеров и абонементов атомарны.\nВ 1NF. Справочник абонементов вынесен в 'memberships', тренеры — в 'trainers'.\nВо 2NF. Журнал посещений связывает клиента, тренировку и тренера без транзитивного дублирования условий абонемента.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Гостиница (расширенная схема)",
  "tables": [
   {
    "name": "room_categories",
    "label": "Room categories",
    "fields": [
     {
      "name": "title",
      "label": "Название",
      "type": "text",
      "required": true
     },
     {
      "name": "capacity_persons",
      "label": "Capacity persons",
      "type": "int",
      "required": true
     },
     {
      "name": "price_per_night",
      "label": "Price per night",
      "type": "real",
      "required": true
     }
    ]
   },
   {
    "name": "rooms",
    "label": "Помещения",
    "fields": [
     {
      "name": "category_id",
      "label": "Room categories (ID)",
      "type": "int",
      "required": true,
      "ref": "room_categories"
     },
     {
      "name": "room_number",
      "label": "Room number",
      "type": "text",
      "required": true
     },
     {
      "name": "floor",
      "label": "Floor",
      "type": "int",
      "required": true
     },
     {
      "name": "status",
      "label": "Статус",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "guests",
    "label": "Guests",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "passport_data",
      "label": "Passport data",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "city_from",
      "label": "City from",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "bookings",
    "label": "Bookings",
    "fields": [
     {
      "name": "room_id",
      "label": "Помещения (ID)",
      "type": "int",
      "required": true,
      "ref": "rooms"
     },
     {
      "name": "guest_id",
      "label": "Guests (ID)",
      "type": "int",
      "required": true,
      "ref": "guests"
     },
     {
      "name": "check_in_date",
      "label": "Check in date",
      "type": "date",
      "required": true
     },
     {
      "name": "check_out_date",
      "label": "Check out date",
      "type": "date",
      "required": true
     },
     {
      "name": "total_cost",
      "label": "Total cost",
      "type": "real",
      "required": true
     },
     {
      "name": "is_paid",
      "label": "Is paid",
      "type": "int",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 19,
  "assignment": "Учебная предметная область: Гостиница\n\nБаза данных предназначена для учета номерного фонда гостиницы. Ведется учет категорий номеров, комнат, гостей и оформленных бронирований.\n\nИсходные рекомендации по нормализации:\nВсе даты заезда/выезда и паспортные данные гостей атомарны.\nВ 1NF. Категории номеров вынесены в 'room_categories'.\nВо 2NF. Дополнительные услуги связываются с бронированием через промежуточную таблицу без транзитивных повторов.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Салон сотовой связи (расширенная схема)",
  "tables": [
   {
    "name": "tariffs",
    "label": "Tariffs",
    "fields": [
     {
      "name": "title",
      "label": "Название",
      "type": "text",
      "required": true
     },
     {
      "name": "monthly_fee",
      "label": "Monthly fee",
      "type": "real",
      "required": true
     },
     {
      "name": "gigabytes_included",
      "label": "Gigabytes included",
      "type": "int",
      "required": true
     },
     {
      "name": "minutes_included",
      "label": "Minutes included",
      "type": "int",
      "required": true
     }
    ]
   },
   {
    "name": "subscribers",
    "label": "Subscribers",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "passport_data",
      "label": "Passport data",
      "type": "text",
      "required": true
     },
     {
      "name": "contact_phone",
      "label": "Контактный телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "sim_cards",
    "label": "Sim cards",
    "fields": [
     {
      "name": "tariff_id",
      "label": "Tariffs (ID)",
      "type": "int",
      "required": true,
      "ref": "tariffs"
     },
     {
      "name": "phone_number",
      "label": "Phone number",
      "type": "text",
      "required": true
     },
     {
      "name": "iccid",
      "label": "Iccid",
      "type": "text",
      "required": true
     },
     {
      "name": "is_activated",
      "label": "Is activated",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "contracts",
    "label": "Договоры",
    "fields": [
     {
      "name": "contract_number",
      "label": "Contract number",
      "type": "text",
      "required": true
     },
     {
      "name": "sim_id",
      "label": "Sim cards (ID)",
      "type": "int",
      "required": true,
      "ref": "sim_cards"
     },
     {
      "name": "subscriber_id",
      "label": "Subscribers (ID)",
      "type": "int",
      "required": true,
      "ref": "subscribers"
     },
     {
      "name": "sign_date",
      "label": "Sign date",
      "type": "date",
      "required": false
     },
     {
      "name": "balance",
      "label": "Balance",
      "type": "real",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 20,
  "assignment": "Учебная предметная область: Салон сотовой связи\n\nБаза данных предназначена для учета услуг оператора связи. Хранятся сведения о тарифах, абонентах, номерах SIM-карт и заключенных договорах.\n\nИсходные рекомендации по нормализации:\nВсе телефонные номера, паспортные данные и параметры тарифов атомарны.\nВ 1NF. Каталог тарифов и каталог гаджетов разделены по разным таблицам.\nВо 2NF. Проданная SIM-карта связывает абонента с тарифом; договор связи привязан к номеру телефона.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Школа (расширенная схема)",
  "tables": [
   {
    "name": "classes",
    "label": "Classes",
    "fields": [
     {
      "name": "class_name",
      "label": "Class name",
      "type": "text",
      "required": true
     },
     {
      "name": "classroom_number",
      "label": "Classroom number",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "teachers",
    "label": "Преподаватели",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "qualification",
      "label": "Qualification",
      "type": "text",
      "required": false
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "subjects",
    "label": "Subjects",
    "fields": [
     {
      "name": "teacher_id",
      "label": "Преподаватели (ID)",
      "type": "int",
      "required": true,
      "ref": "teachers"
     },
     {
      "name": "subject_title",
      "label": "Subject title",
      "type": "text",
      "required": true
     },
     {
      "name": "hours_per_year",
      "label": "Hours per year",
      "type": "int",
      "required": true
     }
    ]
   },
   {
    "name": "students",
    "label": "Студенты",
    "fields": [
     {
      "name": "class_id",
      "label": "Classes (ID)",
      "type": "int",
      "required": true,
      "ref": "classes"
     },
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "birth_date",
      "label": "Дата рождения",
      "type": "date",
      "required": true
     },
     {
      "name": "parent_phone",
      "label": "Parent phone",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "grades_journal",
    "label": "Grades journal",
    "fields": [
     {
      "name": "student_id",
      "label": "Студенты (ID)",
      "type": "int",
      "required": true,
      "ref": "students"
     },
     {
      "name": "subject_id",
      "label": "Subjects (ID)",
      "type": "int",
      "required": true,
      "ref": "subjects"
     },
     {
      "name": "lesson_date",
      "label": "Lesson date",
      "type": "date",
      "required": true
     },
     {
      "name": "grade_value",
      "label": "Grade value",
      "type": "int",
      "required": true
     },
     {
      "name": "grade_type",
      "label": "Grade type",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 21,
  "assignment": "Учебная предметная область: Школа\n\nБаза данных предназначена для электронного журнала школы. В системе хранятся классы, учителя, предметы, учащиеся и выставленные оценки успеваемости.\n\nИсходные рекомендации по нормализации:\nОценки, даты уроков, ФИО учителей и учеников атомарны.\nВ 1NF. Классы и предметы вынесены в отдельные справочники.\nВо 2NF. Журнал оценок связывает ученика, предмет и учителя без повторения наименования предмета в каждой строке оценки.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Волонтерский отряд (расширенная схема)",
  "tables": [
   {
    "name": "volunteer_directions",
    "label": "Volunteer directions",
    "fields": [
     {
      "name": "title",
      "label": "Название",
      "type": "text",
      "required": true
     },
     {
      "name": "coordinator_name",
      "label": "Coordinator name",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "volunteers",
    "label": "Volunteers",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "volunteer_book_number",
      "label": "Volunteer book number",
      "type": "text",
      "required": true
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     },
     {
      "name": "joined_date",
      "label": "Joined date",
      "type": "date",
      "required": false
     }
    ]
   },
   {
    "name": "social_projects",
    "label": "Social projects",
    "fields": [
     {
      "name": "direction_id",
      "label": "Volunteer directions (ID)",
      "type": "int",
      "required": true,
      "ref": "volunteer_directions"
     },
     {
      "name": "project_title",
      "label": "Project title",
      "type": "text",
      "required": true
     },
     {
      "name": "event_date",
      "label": "Event date",
      "type": "date",
      "required": true
     },
     {
      "name": "location",
      "label": "Location",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "volunteer_tasks",
    "label": "Volunteer tasks",
    "fields": [
     {
      "name": "project_id",
      "label": "Social projects (ID)",
      "type": "int",
      "required": true,
      "ref": "social_projects"
     },
     {
      "name": "volunteer_id",
      "label": "Volunteers (ID)",
      "type": "int",
      "required": true,
      "ref": "volunteers"
     },
     {
      "name": "hours_logged",
      "label": "Hours logged",
      "type": "real",
      "required": true
     },
     {
      "name": "role_description",
      "label": "Role description",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 22,
  "assignment": "Учебная предметная область: Волонтерский отряд\n\nБаза данных предназначена для учета деятельности волонтеров. Ведется учет направлений помощи, волонтеров, проектов и журнала отработанных часов.\n\nИсходные рекомендации по нормализации:\nЧасы участия, даты проектов и персональные данные волонтеров атомарны.\nВ 1NF. Направления волонтерской деятельности вынесены в отдельный справочник.\nВо 2NF. Участие волонтера в акции фиксируется в связующей таблице 'volunteer_tasks' без транзитивных повторов.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Торговый центр (расширенная схема)",
  "tables": [
   {
    "name": "mall_floors",
    "label": "Mall floors",
    "fields": [
     {
      "name": "floor_number",
      "label": "Floor number",
      "type": "int",
      "required": true
     },
     {
      "name": "theme_description",
      "label": "Theme description",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "store_spaces",
    "label": "Store spaces",
    "fields": [
     {
      "name": "floor_id",
      "label": "Mall floors (ID)",
      "type": "int",
      "required": true,
      "ref": "mall_floors"
     },
     {
      "name": "space_code",
      "label": "Space code",
      "type": "text",
      "required": true
     },
     {
      "name": "area_sqm",
      "label": "Area sqm",
      "type": "real",
      "required": true
     },
     {
      "name": "is_occupied",
      "label": "Is occupied",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "tenants",
    "label": "Tenants",
    "fields": [
     {
      "name": "brand_title",
      "label": "Brand title",
      "type": "text",
      "required": true
     },
     {
      "name": "legal_name",
      "label": "Legal name",
      "type": "text",
      "required": true
     },
     {
      "name": "inn",
      "label": "Inn",
      "type": "text",
      "required": true
     },
     {
      "name": "contact_phone",
      "label": "Контактный телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "lease_contracts",
    "label": "Lease contracts",
    "fields": [
     {
      "name": "contract_num",
      "label": "Contract num",
      "type": "text",
      "required": true
     },
     {
      "name": "space_id",
      "label": "Store spaces (ID)",
      "type": "int",
      "required": true,
      "ref": "store_spaces"
     },
     {
      "name": "tenant_id",
      "label": "Tenants (ID)",
      "type": "int",
      "required": true,
      "ref": "tenants"
     },
     {
      "name": "start_date",
      "label": "Start date",
      "type": "date",
      "required": true
     },
     {
      "name": "end_date",
      "label": "End date",
      "type": "date",
      "required": true
     },
     {
      "name": "monthly_rent",
      "label": "Monthly rent",
      "type": "real",
      "required": true
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 23,
  "assignment": "Учебная предметная область: Торговый центр\n\nБаза данных предназначена для учета аренды в торговом центре. Фиксируются этажи, секции, арендаторы и договоры аренды площадей.\n\nИсходные рекомендации по нормализации:\nПлощадь помещений, ставки аренды и реквизиты предпринимателей атомарны.\nВ 1NF. Этажи и категории магазинов вынесены в справочники.\nВо 2NF. Договор аренды связывает торговый зал и арендатора без дублирования характеристик здания.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Кафе быстрого питания (расширенная схема)",
  "tables": [
   {
    "name": "menu_categories",
    "label": "Menu categories",
    "fields": [
     {
      "name": "category_name",
      "label": "Название категории",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "menu_items",
    "label": "Menu items",
    "fields": [
     {
      "name": "category_id",
      "label": "Menu categories (ID)",
      "type": "int",
      "required": true,
      "ref": "menu_categories"
     },
     {
      "name": "item_name",
      "label": "Item name",
      "type": "text",
      "required": true
     },
     {
      "name": "price",
      "label": "Цена",
      "type": "real",
      "required": true
     },
     {
      "name": "weight_grams",
      "label": "Weight grams",
      "type": "int",
      "required": false
     }
    ]
   },
   {
    "name": "orders",
    "label": "Заказы",
    "fields": [
     {
      "name": "order_number",
      "label": "Order number",
      "type": "int",
      "required": true
     },
     {
      "name": "order_time",
      "label": "Order time",
      "type": "text",
      "required": false
     },
     {
      "name": "cashier_name",
      "label": "Cashier name",
      "type": "text",
      "required": true
     },
     {
      "name": "order_type",
      "label": "Order type",
      "type": "text",
      "required": false
     },
     {
      "name": "total_cost",
      "label": "Total cost",
      "type": "real",
      "required": false
     }
    ]
   },
   {
    "name": "order_items",
    "label": "Позиции заказа",
    "fields": [
     {
      "name": "order_id",
      "label": "Заказы (ID)",
      "type": "int",
      "required": true,
      "ref": "orders"
     },
     {
      "name": "item_id",
      "label": "Menu items (ID)",
      "type": "int",
      "required": true,
      "ref": "menu_items"
     },
     {
      "name": "quantity",
      "label": "Количество",
      "type": "int",
      "required": true
     },
     {
      "name": "sold_price",
      "label": "Sold price",
      "type": "real",
      "required": true
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 24,
  "assignment": "Учебная предметная область: Кафе быстрого питания\n\nБаза данных предназначена для учета заказов фастфуда. Ведется меню по категориям, учет кассиров, заказов и позиций в чеках.\n\nИсходные рекомендации по нормализации:\nСостав заказа разбит построчно с указанием цены и количества.\nВ 1NF. Категории меню вынесены в 'menu_categories'. Цены блюд привязаны к меню, а не дублируются в заказах.\nВо 2NF. Чек и позиции чека разделены на 'orders' и 'order_items' во избежание транзитивной избыточности.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 },
 {
  "category": "Расширенные схемы из конструктора",
  "title": "Хирургическое отделение (расширенная схема)",
  "tables": [
   {
    "name": "wards",
    "label": "Wards",
    "fields": [
     {
      "name": "ward_number",
      "label": "Ward number",
      "type": "int",
      "required": true
     },
     {
      "name": "beds_count",
      "label": "Beds count",
      "type": "int",
      "required": true
     },
     {
      "name": "ward_type",
      "label": "Ward type",
      "type": "text",
      "required": false
     }
    ]
   },
   {
    "name": "doctors",
    "label": "Врачи",
    "fields": [
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "specialization",
      "label": "Specialization",
      "type": "text",
      "required": true
     },
     {
      "name": "category",
      "label": "Category",
      "type": "text",
      "required": false
     },
     {
      "name": "phone",
      "label": "Телефон",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "patients",
    "label": "Пациенты",
    "fields": [
     {
      "name": "ward_id",
      "label": "Wards (ID)",
      "type": "int",
      "required": true,
      "ref": "wards"
     },
     {
      "name": "full_name",
      "label": "ФИО",
      "type": "text",
      "required": true
     },
     {
      "name": "birth_date",
      "label": "Дата рождения",
      "type": "date",
      "required": true
     },
     {
      "name": "snils",
      "label": "Snils",
      "type": "text",
      "required": true
     },
     {
      "name": "admission_date",
      "label": "Admission date",
      "type": "date",
      "required": false
     },
     {
      "name": "primary_diagnosis",
      "label": "Primary diagnosis",
      "type": "text",
      "required": true
     }
    ]
   },
   {
    "name": "operations",
    "label": "Операции",
    "fields": [
     {
      "name": "patient_id",
      "label": "Пациенты (ID)",
      "type": "int",
      "required": true,
      "ref": "patients"
     },
     {
      "name": "doctor_id",
      "label": "Врачи (ID)",
      "type": "int",
      "required": true,
      "ref": "doctors"
     },
     {
      "name": "operation_name",
      "label": "Operation name",
      "type": "text",
      "required": true
     },
     {
      "name": "operation_date",
      "label": "Operation date",
      "type": "text",
      "required": true
     },
     {
      "name": "duration_minutes",
      "label": "Duration minutes",
      "type": "int",
      "required": true
     },
     {
      "name": "outcome_status",
      "label": "Outcome status",
      "type": "text",
      "required": false
     }
    ]
   }
  ],
  "practice": true,
  "sourceTemplate": 25,
  "assignment": "Учебная предметная область: Хирургическое отделение\n\nБаза данных предназначена для учета работы хирургического стационара. В системе хранятся палаты, врачи-хирурги, пациенты и проведенные операции.\n\nИсходные рекомендации по нормализации:\nВсе медицинские диагнозы, даты операций и палаты атомарны.\nВ 1NF. Палаты и врачи вынесены в отдельные таблицы; врачебные категории не дублируются в каждой истории болезни.\nВо 2NF. Журнал операций связывает пациента и хирурга без повторения персональных данных больного.\n\nСхема адаптирована к единому формату Pegas: первичные ключи id, ограничения и типы генератора. Проверьте специальные UNIQUE, CHECK, DEFAULT и правила удаления по фактическому заданию."
 }
];
catalog.push(...expandedCatalog);
