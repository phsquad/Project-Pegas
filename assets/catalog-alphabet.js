/* Additional original practice scenarios. Appended, preserving existing catalog numbers. */
const alphabetRaw = `
Транспорт|Аэропорт|airlines,Авиакомпании,title:Название;country:Страна|gates,Выходы,title:Номер выхода;terminal:Терминал|flights,Рейсы,flight_no:Номер рейса;departure:Дата вылета@date;destination:Пункт назначения
Сельское хозяйство|Агрофирма|plots,Поля,title:Название;area:Площадь@real|crops,Культуры,title:Культура;variety:Сорт|harvests,Урожай,harvest_date:Дата сбора@date;weight:Масса@real
Культура|Антикварный аукцион|sellers,Продавцы,full_name:ФИО;phone:Телефон|lots,Лоты,title:Предмет;year:Год@int;start_price:Начальная цена@real|sales,Продажи,sale_date:Дата@date;amount:Цена продажи@real
Услуги|Бюро переводов|clients,Заказчики,full_name:ФИО;phone:Телефон|translators,Переводчики,full_name:ФИО;language:Язык|requests,Заказы,request_date:Дата@date;pages:Страниц@int;amount:Стоимость@real
Образование|Бизнес-инкубатор|startups,Стартапы,title:Название;industry:Отрасль|mentors,Наставники,full_name:ФИО;expertise:Специализация|sessions,Консультации,session_date:Дата@date;topic:Тема;result:Результат
Туризм|Бюро бронирования|customers,Клиенты,full_name:ФИО;phone:Телефон|venues,Объекты,title:Название;city:Город;price:Цена@real|reservations,Бронирования,start_date:Заезд@date;end_date:Выезд@date;status:Статус
Торговля|Винный погреб|suppliers,Поставщики,title:Название;country:Страна|products,Товары,title:Название;volume:Объём@real;price:Цена@real|receipts,Поставки,delivery_date:Дата@date;quantity:Количество@int
Услуги|Выставочный центр|exhibitors,Участники,title:Организация;phone:Телефон|stands,Стенды,title:Номер;area:Площадь@real|bookings,Бронирования,event_date:Дата@date;amount:Стоимость@real
Транспорт|Водный транспорт|vessels,Суда,title:Название;capacity:Вместимость@int|routes,Маршруты,title:Маршрут;distance:Расстояние@real|voyages,Рейсы,trip_date:Дата@date;passengers:Пассажиров@int
Культура|Галерея искусств|artists,Художники,full_name:ФИО;country:Страна|works,Произведения,title:Название;year:Год@int;medium:Техника|exhibits,Экспозиции,start_date:Начало@date;end_date:Конец@date
Услуги|Груминг-салон|pets,Питомцы,name:Кличка;breed:Порода;owner:Владелец|services,Услуги,title:Название;price:Цена@real|visits,Посещения,visit_date:Дата@date;master:Мастер;status:Статус
ИТ|Геоинформационная служба|layers,Слои,title:Название;format:Формат|districts,Территории,title:Район;area:Площадь@real|surveys,Обследования,survey_date:Дата@date;accuracy:Точность@real
Производство|Деревообрабатывающий цех|materials,Материалы,title:Порода;stock:Объём@real|products,Изделия,title:Название;price:Цена@real|batches,Партии,production_date:Дата@date;quantity:Количество@int
Услуги|Диспетчерская служба|operators,Диспетчеры,full_name:ФИО;phone:Телефон|teams,Бригады,title:Название;specialty:Специализация|calls,Вызовы,call_date:Дата@date;address:Адрес;status:Статус
Культура|Детский творческий клуб|children,Участники,full_name:ФИО;age:Возраст@int|clubs,Кружки,title:Название;teacher:Педагог|attendance,Посещения,visit_date:Дата@date;result:Результат
Коммунальные услуги|Единый расчётный центр|accounts,Лицевые счета,account_no:Номер;address:Адрес|services,Услуги,title:Название;tariff:Тариф@real|charges,Начисления,bill_date:Дата@date;volume:Объём@real;amount:Сумма@real
Услуги|Единое окно обращений|citizens,Заявители,full_name:ФИО;phone:Телефон|departments,Отделы,title:Название;room:Кабинет|requests,Обращения,request_date:Дата@date;topic:Тема;status:Статус
ИТ|Единая электронная регистратура|patients,Пациенты,full_name:ФИО;policy:Полис|specialists,Специалисты,full_name:ФИО;specialty:Специальность|appointments,Записи,visit_date:Дата@date;time:Время;status:Статус
Сельское хозяйство|Ёлочная плантация|plots,Участки,title:Название;area:Площадь@real|species,Породы,title:Название;growth_years:Срок роста@int|plantings,Посадки,plant_date:Дата@date;quantity:Количество@int
Производство|Ёлочные украшения|materials,Материалы,title:Название;unit:Единица|items,Украшения,title:Название;price:Цена@real|production,Выпуск,production_date:Дата@date;quantity:Количество@int
Производство|Ёмкостное оборудование|customers,Заказчики,title:Название;phone:Телефон|tanks,Ёмкости,title:Тип;volume:Объём@real;material:Материал|orders,Заказы,order_date:Дата@date;quantity:Количество@int;status:Статус
Сельское хозяйство|Животноводческий комплекс|animals,Животные,tag_no:Бирка;breed:Порода|feeds,Корма,title:Название;unit:Единица|feeding,Кормление,feed_date:Дата@date;amount:Количество@real
Коммунальные услуги|Жилищная инспекция|buildings,Дома,address:Адрес;floors:Этажей@int|inspectors,Инспекторы,full_name:ФИО;phone:Телефон|inspections,Проверки,inspection_date:Дата@date;result:Результат
Транспорт|Железнодорожное депо|trains,Составы,number:Номер;model:Модель|technicians,Механики,full_name:ФИО;specialty:Специальность|maintenance,Обслуживание,repair_date:Дата@date;work:Работы;status:Статус
Производство|Завод упаковки|materials,Сырьё,title:Название;stock:Остаток@real|products,Упаковка,title:Название;size:Размер|batches,Партии,production_date:Дата@date;quantity:Количество@int
Услуги|Зуботехническая лаборатория|clinics,Клиники,title:Название;phone:Телефон|products,Протезы,title:Тип;material:Материал;price:Цена@real|orders,Заказы,order_date:Дата@date;due_date:Срок@date;status:Статус
Культура|Зоопарк|animals,Животные,name:Кличка;species:Вид|keepers,Смотрители,full_name:ФИО;shift:Смена|care,Уход,care_date:Дата@date;procedure:Процедура;comment:Комментарий
Производство|Инструментальный цех|machines,Станки,title:Название;serial_no:Серийный номер|tools,Инструменты,title:Название;size:Размер|jobs,Заявки,job_date:Дата@date;quantity:Количество@int;status:Статус
ИТ|Информационный портал|authors,Авторы,full_name:ФИО;email:Электронная почта|sections,Разделы,title:Название;description:Описание|articles,Статьи,title:Заголовок;publish_date:Дата@date;status:Статус
Образование|Инженерный лицей|students,Ученики,full_name:ФИО;class_name:Класс|projects,Проекты,title:Название;mentor:Наставник|results,Результаты,review_date:Дата@date;score:Баллы@int
Спорт|Йога-студия|clients,Клиенты,full_name:ФИО;phone:Телефон|classes,Занятия,title:Направление;coach:Тренер;price:Цена@real|visits,Посещения,visit_date:Дата@date;status:Статус
Производство|Йогуртовый цех|ingredients,Ингредиенты,title:Название;unit:Единица|products,Йогурты,title:Вкус;weight:Масса@real|batches,Партии,production_date:Дата@date;expiry:Срок годности@date;quantity:Количество@int
Медицина|Йодсодержащие реактивы|suppliers,Поставщики,title:Название;phone:Телефон|reagents,Реактивы,title:Название;concentration:Концентрация;unit:Единица|receipts,Поступления,receipt_date:Дата@date;quantity:Количество@real;batch:Партия
Культура|Краеведческий музей|donors,Дарители,full_name:ФИО;phone:Телефон|exhibits,Экспонаты,title:Название;period:Эпоха|acquisitions,Поступления,receipt_date:Дата@date;condition:Состояние
Производство|Керамическая мастерская|materials,Материалы,title:Название;type:Вид|products,Изделия,title:Название;price:Цена@real|batches,Обжиги,production_date:Дата@date;temperature:Температура@int;quantity:Количество@int
Торговля|Косметический склад|brands,Бренды,title:Название;country:Страна|products,Косметика,title:Название;volume:Объём@real;price:Цена@real|deliveries,Поступления,delivery_date:Дата@date;quantity:Количество@int;expiry:Срок годности@date
Медицина|Лаборатория контроля качества|samples,Образцы,title:Название;batch:Партия|methods,Методы,title:Название;unit:Единица измерения|tests,Испытания,test_date:Дата@date;value:Результат@real;status:Заключение
Транспорт|Логистический терминал|carriers,Перевозчики,title:Название;phone:Телефон|cargoes,Грузы,title:Наименование;weight:Масса@real|shipments,Отправки,ship_date:Дата@date;destination:Назначение;status:Статус
Сельское хозяйство|Лесопитомник|plots,Участки,title:Название;area:Площадь@real|species,Саженцы,title:Порода;age:Возраст@int|plantings,Посадки,plant_date:Дата@date;quantity:Количество@int
Производство|Мельница|suppliers,Поставщики,title:Название;phone:Телефон|grain,Зерно,title:Культура;grade:Сорт|processing,Переработка,process_date:Дата@date;weight:Масса@real;yield_weight:Выход продукции@real
Услуги|Мастерская ключей|customers,Клиенты,full_name:ФИО;phone:Телефон|key_types,Виды ключей,title:Тип;price:Цена@real|orders,Заказы,order_date:Дата@date;quantity:Количество@int;status:Статус
Культура|Молодёжный центр|members,Участники,full_name:ФИО;age:Возраст@int|events,Мероприятия,title:Название;event_date:Дата@date|registrations,Регистрации,register_date:Дата@date;status:Статус
Наука|Научный институт|researchers,Учёные,full_name:ФИО;degree:Степень|projects,Исследования,title:Тема;budget:Бюджет@real|reports,Отчёты,report_date:Дата@date;result:Результат
Производство|Нефтебаза|tanks,Резервуары,title:Номер;capacity:Вместимость@real|products,Нефтепродукты,title:Марка;unit:Единица|receipts,Поступления,receipt_date:Дата@date;volume:Объём@real
ИТ|Неотложная техподдержка|users,Пользователи,full_name:ФИО;email:Почта|specialists,Специалисты,full_name:ФИО;level:Уровень|tickets,Заявки,request_date:Дата@date;problem:Проблема;priority:Приоритет;status:Статус
Культура|Обсерватория|telescopes,Телескопы,title:Название;diameter:Диаметр@real|objects,Объекты,title:Название;kind:Тип|observations,Наблюдения,observation_date:Дата@date;duration:Длительность@int;result:Результат
Торговля|Овощная база|suppliers,Поставщики,title:Название;phone:Телефон|vegetables,Овощи,title:Вид;price:Цена@real|deliveries,Поставки,delivery_date:Дата@date;weight:Вес@real;quality:Качество
Услуги|Охранное предприятие|guards,Сотрудники,full_name:ФИО;certificate:Удостоверение|sites,Объекты,title:Название;address:Адрес|shifts,Смены,shift_date:Дата@date;hours:Часы@int;status:Статус
Услуги|Пункт проката инструментов|customers,Клиенты,full_name:ФИО;phone:Телефон|tools,Инструменты,title:Название;rate:Тариф@real|rentals,Прокат,start_date:Начало@date;end_date:Возврат@date;amount:Сумма@real
Культура|Планетарий|programs,Программы,title:Название;duration:Минут@int|groups,Группы,title:Название;size:Участники@int|visits,Посещения,visit_date:Дата@date;amount:Стоимость@real
Медицина|Психологический центр|clients,Клиенты,full_name:ФИО;phone:Телефон|counselors,Консультанты,full_name:ФИО;specialty:Специальность|sessions,Консультации,session_date:Дата@date;duration:Минут@int;status:Статус
Торговля|Рыбный рынок|vendors,Продавцы,title:Название;phone:Телефон|fish,Рыба,title:Вид;price:Цена@real|sales,Продажи,sale_date:Дата@date;weight:Вес@real;amount:Сумма@real
Услуги|Реставрационная мастерская|owners,Владельцы,full_name:ФИО;phone:Телефон|objects,Предметы,title:Название;material:Материал|orders,Работы,start_date:Начало@date;due_date:Срок@date;status:Статус
ИТ|Радиостанция|hosts,Ведущие,full_name:ФИО;phone:Телефон|programs,Передачи,title:Название;duration:Минут@int|broadcasts,Эфиры,broadcast_date:Дата@date;time:Время;rating:Рейтинг@real
Транспорт|Судоремонтная верфь|ships,Суда,title:Название;type:Тип|crews,Бригады,title:Название;specialty:Специализация|repairs,Ремонты,start_date:Начало@date;hours:Часы@int;status:Статус
ИТ|Сервисный центр смартфонов|clients,Клиенты,full_name:ФИО;phone:Телефон|devices,Устройства,model:Модель;serial_no:Серийный номер|repairs,Ремонт,request_date:Дата@date;defect:Неисправность;amount:Стоимость@real
Спорт|Скалодром|members,Посетители,full_name:ФИО;level:Уровень|routes,Маршруты,title:Название;difficulty:Сложность|attempts,Попытки,attempt_date:Дата@date;result:Результат
Услуги|Тату-студия|clients,Клиенты,full_name:ФИО;phone:Телефон|artists,Мастера,full_name:ФИО;style:Стиль|sessions,Сеансы,session_date:Дата@date;duration:Минут@int;amount:Стоимость@real
Производство|Тепличное хозяйство|greenhouses,Теплицы,title:Номер;area:Площадь@real|crops,Культуры,title:Название;variety:Сорт|harvests,Сбор,harvest_date:Дата@date;weight:Вес@real
ИТ|Тестовая лаборатория ПО|products,Продукты,title:Название;version:Версия|testers,Тестировщики,full_name:ФИО;specialty:Специализация|tests,Проверки,test_date:Дата@date;scenario:Сценарий;status:Результат
ИТ|Учёт программных ошибок|projects,Проекты,title:Название;version:Версия|developers,Разработчики,full_name:ФИО;team:Команда|issues,Ошибки,created_date:Дата@date;summary:Описание;priority:Приоритет;status:Статус
Услуги|Утилизация электроники|customers,Сдатчики,title:Название;phone:Телефон|device_types,Типы техники,title:Вид;unit:Единица|receipts,Приём,receipt_date:Дата@date;quantity:Количество@int;weight:Масса@real
Медицина|Ультразвуковая диагностика|patients,Пациенты,full_name:ФИО;birth_date:Дата рождения@date|exams,Исследования,title:Вид;price:Цена@real|visits,Процедуры,visit_date:Дата@date;doctor:Врач;result:Заключение
Производство|Фарфоровая фабрика|materials,Сырьё,title:Название;unit:Единица|products,Посуда,title:Модель;price:Цена@real|batches,Выпуск,production_date:Дата@date;quantity:Количество@int
Услуги|Фонд поддержки проектов|applicants,Заявители,title:Название;phone:Телефон|programs,Программы,title:Название;budget:Бюджет@real|applications,Заявки,apply_date:Дата@date;amount:Сумма@real;status:Статус
Культура|Фестивальная площадка|performers,Исполнители,title:Название;genre:Жанр|stages,Сцены,title:Название;capacity:Вместимость@int|performances,Выступления,event_date:Дата@date;time:Время;duration:Минут@int
Производство|Хлебозавод|ingredients,Сырьё,title:Название;unit:Единица|products,Хлеб,title:Название;weight:Масса@real;price:Цена@real|batches,Партии,production_date:Дата@date;quantity:Количество@int
Медицина|Хоспис|patients,Пациенты,full_name:ФИО;birth_date:Дата рождения@date|staff,Сотрудники,full_name:ФИО;position:Должность|care,Уход,care_date:Дата@date;procedure:Процедура;comment:Заметка
Культура|Художественная школа|students,Ученики,full_name:ФИО;age:Возраст@int|courses,Курсы,title:Направление;teacher:Преподаватель|works,Работы,title:Название;submit_date:Дата@date;score:Баллы@int
Производство|Цементный завод|materials,Сырьё,title:Название;stock:Остаток@real|grades,Марки цемента,title:Марка;strength:Прочность@real|batches,Партии,production_date:Дата@date;weight:Масса@real
ИТ|Цифровой архив договоров|partners,Контрагенты,title:Название;inn:ИНН|categories,Виды договоров,title:Название;retention:Срок хранения@int|contracts,Договоры,contract_no:Номер;sign_date:Дата@date;amount:Сумма@real
Услуги|Центр сертификации|clients,Заказчики,title:Организация;phone:Телефон|standards,Стандарты,title:Название;code:Код|certificates,Сертификаты,issue_date:Выдача@date;expiry:Окончание@date;status:Статус
Услуги|Часовая мастерская|customers,Клиенты,full_name:ФИО;phone:Телефон|watches,Часы,brand:Бренд;model:Модель|repairs,Ремонты,order_date:Дата@date;defect:Неисправность;amount:Стоимость@real
Торговля|Чайная лавка|suppliers,Поставщики,title:Название;country:Страна|teas,Чай,title:Сорт;price:Цена@real|receipts,Поступления,receipt_date:Дата@date;weight:Вес@real
Услуги|Частный детективный архив|clients,Заказчики,full_name:ФИО;phone:Телефон|cases,Дела,title:Название;category:Категория|reports,Отчёты,report_date:Дата@date;summary:Краткое описание;status:Статус
Спорт|Шахматный клуб|players,Игроки,full_name:ФИО;rating:Рейтинг@int|tournaments,Турниры,title:Название;event_date:Дата@date|results,Результаты,round_no:Тур@int;score:Очки@real
Производство|Шоколадная фабрика|ingredients,Ингредиенты,title:Название;unit:Единица|products,Шоколад,title:Название;weight:Масса@real|batches,Партии,production_date:Дата@date;quantity:Количество@int
Образование|Школа робототехники|students,Ученики,full_name:ФИО;age:Возраст@int|courses,Курсы,title:Название;mentor:Наставник|projects,Проекты,title:Название;finish_date:Дата@date;score:Баллы@int
Сельское хозяйство|Щавелевая ферма|plots,Грядки,title:Номер;area:Площадь@real|varieties,Сорта,title:Название;days:Дней до сбора@int|harvests,Урожай,harvest_date:Дата@date;weight:Вес@real
Производство|Щебёночный карьер|sections,Участки,title:Название;area:Площадь@real|fractions,Фракции,title:Размер;price:Цена@real|outputs,Добыча,work_date:Дата@date;weight:Масса@real
Производство|Щитовая сборка|customers,Заказчики,title:Название;phone:Телефон|panels,Электрощиты,title:Модель;voltage:Напряжение@int|orders,Заказы,order_date:Дата@date;quantity:Количество@int;status:Статус
Экология|Экологическая лаборатория|sites,Точки отбора,title:Название;address:Адрес|indicators,Показатели,title:Название;unit:Единица|measurements,Измерения,test_date:Дата@date;value:Значение@real
ИТ|Электронный документооборот|departments,Подразделения,title:Название;manager:Руководитель|types,Типы документов,title:Название;retention:Срок хранения@int|documents,Документы,title:Заголовок;reg_date:Дата@date;status:Статус
Культура|Этнографический музей|regions,Регионы,title:Название;description:Описание|collections,Коллекции,title:Название;period:Период|objects,Экспонаты,title:Название;receipt_date:Дата@date;condition:Состояние
Производство|Ювелирная мастерская|clients,Клиенты,full_name:ФИО;phone:Телефон|items,Изделия,title:Название;metal:Металл;weight:Масса@real|orders,Заказы,order_date:Дата@date;amount:Стоимость@real;status:Статус
Образование|Юношеская библиотека|readers,Читатели,full_name:ФИО;age:Возраст@int|books,Книги,title:Название;author:Автор|loans,Выдачи,issue_date:Дата@date;due_date:Возврат@date;status:Статус
Услуги|Юридическая клиника|clients,Обратившиеся,full_name:ФИО;phone:Телефон|consultants,Консультанты,full_name:ФИО;specialty:Специализация|appointments,Консультации,visit_date:Дата@date;topic:Тема;status:Статус
Сельское хозяйство|Ягодное хозяйство|plots,Участки,title:Название;area:Площадь@real|berries,Ягоды,title:Культура;variety:Сорт|harvests,Сбор,harvest_date:Дата@date;weight:Вес@real
Спорт|Яхт-клуб|members,Участники,full_name:ФИО;phone:Телефон|yachts,Яхты,title:Название;length:Длина@real|rentals,Выходы,start_date:Дата@date;hours:Часы@int;status:Статус
Торговля|Ярмарка ремёсел|vendors,Мастера,full_name:ФИО;craft:Ремесло|stands,Места,title:Номер;rate:Тариф@real|bookings,Бронирования,event_date:Дата@date;amount:Сумма@real
`;
for(const line of alphabetRaw.trim().split('\n')){
 const [category,title,...parts]=line.split('|');
 const tables=parts.map(table);
 tables[2].fields.unshift(ref(tables[0]),ref(tables[1]));
 const detail=tables.map(t=>'— '+t.label+': '+t.fields.filter(f=>!f.ref).map(f=>f.label).join(', ')+'.').join('\n');
 const assignment='Учебная предметная область: '+title+'\n\nРазработайте информационную систему для учёта следующих объектов:\n'+detail+'\n\nСвяжите таблицу «'+tables[2].label+'» с таблицами «'+tables[0].label+'» и «'+tables[1].label+'». Реализуйте первичные и внешние ключи, ограничения, демонстрационные записи, выборку с JOIN, фильтр, агрегатный отчёт, добавление и редактирование записей. Опишите роли доступа, резервное копирование и результаты тестирования.';
 catalog.push({category,title,tables,assignment,practice:true});
}
