/* Настройки игры: редактируйте значения, сохраняя JSON-синтаксис. */
window.DOMOUPRAV_CONFIG = {
  "version": 1,
  "companyNameDefaults": [
    "Домоуправ1",
    "Лучшая УК",
    "Пример названия",
    "ООО Говно из Жопы",
    "Как-то управляюсь",
    "ООО \"Бнал\"",
    "Эталон-Сервис"
  ],
  "seasons": [
    "Лето",
    "Осень",
    "Зима",
    "Весна"
  ],
  "houseProblems": [
    {
      "category": "Кровля",
      "wear": 20,
      "tasks": [
        {
          "category": "Сантехника",
          "labor": 2,
          "title": "Осмотр кровли: водостоки"
        },
        {
          "category": "Общестрой",
          "labor": 2,
          "title": "Ремонт кровли"
        }
      ]
    },
    {
      "category": "Фасад",
      "wear": 20,
      "tasks": [
        {
          "category": "Общестрой",
          "labor": 2,
          "title": "Ремонт фасада"
        }
      ]
    },
    {
      "category": "Водоснабжение",
      "wear": 15,
      "tasks": [
        {
          "category": "Сантехника",
          "labor": 2,
          "materialCost": 5,
          "title": "Ремонт водоснабжения"
        }
      ]
    },
    {
      "category": "Водоотведение",
      "wear": 15,
      "tasks": [
        {
          "category": "Сантехника",
          "labor": 2,
          "title": "Ремонт водоотведения"
        },
        {
          "category": "Уборка",
          "labor": 2,
          "title": "Очистка канализационного стока"
        }
      ]
    },
    {
      "category": "Электроснабжение",
      "wear": 15,
      "tasks": [
        {
          "category": "Электрика",
          "labor": 2,
          "materialCost": 5,
          "title": "Ремонт электроснабжения"
        }
      ]
    },
    {
      "category": "Дорожное покрытие",
      "wear": 10,
      "tasks": [
        {
          "category": "Общестрой",
          "labor": 1,
          "title": "Ремонт дорожного покрытия"
        },
        {
          "category": "Уборка",
          "labor": 1,
          "title": "Очистка дорожного покрытия"
        }
      ]
    },
    {
      "category": "Подвал",
      "wear": 20,
      "tasks": [
        {
          "category": "Общестрой",
          "labor": 2,
          "title": "Ремонт подвала"
        }
      ]
    },
    {
      "category": "Отопление",
      "wear": 15,
      "seasonal": [
        2
      ],
      "tasks": [
        {
          "category": "Сантехника",
          "labor": 2,
          "title": "Ремонт отопления"
        }
      ]
    },
    {
      "category": "ИТП",
      "wear": 25,
      "tasks": [
        {
          "category": "Сантехника",
          "labor": 2,
          "title": "Ремонт ИТП"
        }
      ]
    },
    {
      "category": "Противопожарные системы",
      "wear": 10,
      "materialOnly": true,
      "materialCost": 10,
      "tasks": [
        {
          "category": "Электрика",
          "labor": 0,
          "title": "Материалы для системы пожаротушения"
        }
      ]
    },
    {
      "category": "Лифты",
      "wear": 10,
      "materialOnly": true,
      "materialCost": 5,
      "tasks": [
        {
          "category": "Общестрой",
          "labor": 0,
          "title": "Материалы для лифтов"
        }
      ]
    }
  ],
  "houseEquipment": {
    "cleaning": { "name": "Клининговая компания", "costPerSquareMeter": 1 },
    "pumpStation": { "name": "Насосная", "maintenanceCost": 5 },
    "itp": { "name": "ИТП", "maintenanceCost": 5 },
    "fireAlarm": { "name": "Пожарная сигнализация", "maintenanceCost": 2 },
    "fireSuppression": { "name": "Пожаротушение", "maintenanceCost": 3 },
    "garbageChute": { "name": "Мусоропровод", "maintenanceCost": 1 },
    "elevators": { "name": "Лифты", "maintenanceCost": 4 }
  },
  "houseClasses": {
    "economy": { "name": "Эконом", "areaMin": 5, "areaMax": 20, "ageMin": 10, "ageMax": 20, "requestsMin": 1, "requestsMax": 3, "collectionBonusPercent": 0, "equipment": ["pumpStation", "garbageChute"] },
    "business": { "name": "Бизнес", "areaMin": 10, "areaMax": 25, "ageMin": 0, "ageMax": 15, "requestsMin": 1, "requestsMax": 2, "collectionBonusPercent": 10, "equipment": ["pumpStation", "itp", "fireAlarm", "elevators"] },
    "premium": { "name": "Премиум", "areaMin": 10, "areaMax": 30, "ageMin": 0, "ageMax": 10, "requestsMin": 0, "requestsMax": 2, "collectionBonusPercent": 15, "equipment": ["pumpStation", "itp", "fireAlarm", "fireSuppression", "elevators"] }
  },
  "developers": [
    { "id": "gorstroy", "name": "ООО «Горстрой»" },
    { "id": "novy-kvartal", "name": "ГК «Новый квартал»" },
    { "id": "domprofi", "name": "ООО «ДомПрофи»" },
    { "id": "vysota", "name": "СЗ «Высота»" },
    { "id": "regionzhilstroy", "name": "ООО «РегионЖилСтрой»" }
  ],
  "houses": [
    { "name": "Дом на Садовой", "address": "ул. Садовая, 12", "houseClass": "economy" },
    { "name": "Дом у вокзала", "address": "ул. Вокзальная, 21", "houseClass": "economy" },
    { "name": "Дом на Кирова", "address": "ул. Кирова, 7", "houseClass": "economy" },
    { "name": "Дом на Школьной", "address": "ул. Школьная, 4", "houseClass": "economy" },
    { "name": "Дом на Тихой", "address": "ул. Тихая, 16", "houseClass": "economy" },
    { "name": "Дом у парка", "address": "ул. Парковая, 5", "houseClass": "business" },
    { "name": "Дом на Речной", "address": "наб. Речная, 8", "houseClass": "business" },
    { "name": "Дом на площади", "address": "пл. Центральная, 3", "houseClass": "business" },
    { "name": "Дом на Сосновой", "address": "ул. Сосновая, 11", "houseClass": "business" },
    { "name": "Дом на Лесной", "address": "ул. Лесная, 18", "houseClass": "business" },
    { "name": "ЖК «Панорама»", "address": "пр-т Мира, 40", "houseClass": "premium" },
    { "name": "ЖК «Резиденция»", "address": "ул. Набережная, 2", "houseClass": "premium" },
    { "name": "ЖК «Северный»", "address": "ул. Северная, 30", "houseClass": "premium" },
    { "name": "ЖК «Солнечный»", "address": "ул. Солнечная, 6", "houseClass": "premium" },
    { "name": "ЖК «Олимп»", "address": "пр-т Победы, 15", "houseClass": "premium" }
  ],
  "roles": {
    "plumber": {
      "name": "Сантехник",
      "category": "Сантехника",
      "salary": 20,
      "productivity": 3,
      "icon": "🔧",
      "kind": "executor"
    },
    "electrician": {
      "name": "Электрик",
      "category": "Электрика",
      "salary": 15,
      "productivity": 3,
      "icon": "⚡",
      "kind": "executor"
    },
    "janitor": {
      "name": "Дворник",
      "category": "Уборка",
      "salary": 15,
      "productivity": 4,
      "icon": "🧹",
      "kind": "executor"
    },
    "handyman": {
      "name": "Разнорабочий",
      "category": "Общестрой",
      "salary": 20,
      "productivity": 5,
      "icon": "🔨",
      "kind": "executor"
    },
    "lawyer": {
      "name": "Юрист",
      "category": null,
      "salary": 20,
      "productivity": 0,
      "icon": "⚖️",
      "kind": "specialist",
      "detail": "Взыскание долгов и снижение требований"
    },
    "hr": {
      "name": "HR-менеджер",
      "category": null,
      "salary": 20,
      "productivity": 0,
      "icon": "👤",
      "kind": "specialist",
      "detail": "Снимает лимит найма, вводит испытательный срок"
    },
    "accountant": {
      "name": "Бухгалтер",
      "category": null,
      "salary": 20,
      "productivity": 0,
      "icon": "💰",
      "kind": "specialist",
      "detail": "Суммирует задолженность дома за периоды"
    },
    "engineer": {
      "name": "Инженер",
      "category": null,
      "salary": 20,
      "productivity": 0,
      "icon": "⚙️",
      "kind": "specialist",
      "detail": "Снижает число проблем при сезонном осмотре на одну"
    },
    "marketer": {
      "name": "Маркетолог",
      "category": null,
      "salary": 5,
      "productivity": 0,
      "icon": "📣",
      "kind": "specialist",
      "detail": "Повышает репутацию на годовом отчёте"
    }
  },
  "employees": [
    {
      "role": "plumber",
      "name": "Иванов А. П.",
      "productivity": 2,
      "salary": 13.33
    },
    {
      "role": "plumber",
      "name": "Смирнов Б. В.",
      "productivity": 3,
      "salary": 20
    },
    {
      "role": "plumber",
      "name": "Кузнецов В. И.",
      "productivity": 4,
      "salary": 26.67
    },
    {
      "role": "electrician",
      "name": "Попов Г. А.",
      "productivity": 2,
      "salary": 10
    },
    {
      "role": "electrician",
      "name": "Соколов Д. Н.",
      "productivity": 3,
      "salary": 15
    },
    {
      "role": "electrician",
      "name": "Лебедев Е. С.",
      "productivity": 4,
      "salary": 20
    },
    {
      "role": "janitor",
      "name": "Козлов Ж. М.",
      "productivity": 3,
      "salary": 11.25
    },
    {
      "role": "janitor",
      "name": "Новиков З. П.",
      "productivity": 4,
      "salary": 15
    },
    {
      "role": "janitor",
      "name": "Морозов И. В.",
      "productivity": 5,
      "salary": 18.75
    },
    {
      "role": "handyman",
      "name": "Петров К. А.",
      "productivity": 4,
      "salary": 16
    },
    {
      "role": "handyman",
      "name": "Волков Л. Н.",
      "productivity": 5,
      "salary": 20
    },
    {
      "role": "handyman",
      "name": "Зайцев М. О.",
      "productivity": 6,
      "salary": 24
    },
    {
      "role": "lawyer",
      "name": "Белов Н. И.",
      "productivity": 0,
      "salary": 15,
      "legalStrength": 1
    },
    {
      "role": "lawyer",
      "name": "Фёдоров О. П.",
      "productivity": 0,
      "salary": 20,
      "legalStrength": 2
    },
    {
      "role": "lawyer",
      "name": "Михайлов П. С.",
      "productivity": 0,
      "salary": 25,
      "legalStrength": 3
    },
    {
      "role": "hr",
      "name": "Андреев Р. В.",
      "productivity": 0,
      "salary": 20,
      "bonus": "marketReroll",
      "bonusDescription": "Переброс рынка труда один раз за ход"
    },
    {
      "role": "hr",
      "name": "Семёнов С. А.",
      "productivity": 0,
      "salary": 20,
      "bonus": "expandedMarket",
      "bonusDescription": "На рынке на 2 специалиста и 2 исполнителя больше"
    },
    {
      "role": "hr",
      "name": "Егоров Т. Н.",
      "productivity": 0,
      "salary": 15
    },
    {
      "role": "accountant",
      "name": "Павлов У. И.",
      "productivity": 0,
      "salary": 20,
      "bonus": "raiseCollection",
      "bonusDescription": "Повышает собираемость на 10% по каждому дому, максимум до 100% на дом"
    },
    {
      "role": "accountant",
      "name": "Козлова Ф. М.",
      "productivity": 0,
      "salary": 20,
      "bonus": "discountMaintenance",
      "bonusDescription": "Снижает базовое обслуживание домов на 60%"
    },
    {
      "role": "accountant",
      "name": "Степанов Х. П.",
      "productivity": 0,
      "salary": 15
    },
    {
      "role": "engineer",
      "name": "Николаев Ц. А.",
      "productivity": 0,
      "salary": 20,
      "bonus": "reduceProblemLabor",
      "bonusDescription": "На 2 меньше трудозатрат при решении проблем своими силами"
    },
    {
      "role": "engineer",
      "name": "Орлов Ч. В.",
      "productivity": 0,
      "salary": 20,
      "bonus": "discountProblemMaterials",
      "bonusDescription": "Материалы для заявок и решения проблем дешевле на 40%"
    },
    {
      "role": "engineer",
      "name": "Макаров Ш. И.",
      "productivity": 0,
      "salary": 15
    },
    {
      "role": "marketer",
      "name": "Назаров Ю. В.",
      "productivity": 0,
      "salary": 5
    },
    {
      "role": "marketer",
      "name": "Баранова Я. Е.",
      "productivity": 0,
      "salary": 10,
      "bonus": "noOverdueReputation",
      "bonusDescription": "+1 репутация за ход, если нет просроченных заявок"
    },
    {
      "role": "marketer",
      "name": "Крылов Я. А.",
      "productivity": 0,
      "salary": 15,
      "bonus": "annualReputationThree",
      "bonusDescription": "+3 дополнительная репутация за каждый годовой отчёт"
    }
  ],
  "problemCardCounts": {
    "Кровля": 8,
    "Фасад": 8,
    "Водоснабжение": 11,
    "Водоотведение": 11,
    "Электроснабжение": 11,
    "Подвал": 8,
    "Дорожное покрытие": 16,
    "Отопление": 11,
    "ИТП": 6,
    "Противопожарные системы": 16,
    "Лифты": 16
  },
  "problemConsequences": {
    "Кровля": "Сезонные заявки на кровлю и водостоки",
    "Фасад": "Сезонные заявки на ремонт фасада",
    "Водоснабжение": "Повторные сантехнические заявки и расходы на материалы",
    "Водоотведение": "Повторные заявки на сантехнику и уборку",
    "Электроснабжение": "Повторные электротехнические заявки и материалы",
    "Подвал": "Повторные заявки на ремонт подвала",
    "Дорожное покрытие": "Повторные заявки на ремонт и уборку",
    "Отопление": "Заявка на ремонт каждую зиму",
    "ИТП": "Повторные заявки на ремонт ИТП",
    "Противопожарные системы": "Сезонные расходы на материалы",
    "Лифты": "Сезонные расходы на материалы"
  },
  "requests": [
    {
      "title": "Перегорела лампа",
      "category": "Электрика",
      "description": "Жильцы сообщают, что не горит лампа на лестничной площадке.",
      "labor": 1,
      "cost": 15,
      "materialCost": 3,
      "icon": "✳"
    },
    {
      "title": "Протекает кран",
      "category": "Сантехника",
      "description": "В квартире капает кран. Вода расходуется, жильцы ждут ремонта.",
      "labor": 1,
      "cost": 25,
      "materialCost": 5,
      "icon": "⌁"
    },
    {
      "title": "Сломан доводчик",
      "category": "Общестрой",
      "description": "Входная дверь не закрывается самостоятельно и хлопает от сквозняка.",
      "labor": 2,
      "cost": 30,
      "materialCost": 5,
      "icon": "⌑"
    },
    {
      "title": "Мусор во дворе",
      "category": "Уборка",
      "description": "После выходных во дворе остались пакеты и бытовой мусор.",
      "labor": 1,
      "cost": 20,
      "materialCost": 0,
      "icon": "⌖"
    },
    {
      "title": "Засорилась труба",
      "category": "Сантехника",
      "description": "Вода медленно уходит в кухонной раковине на первом этаже.",
      "labor": 3,
      "cost": 40,
      "materialCost": 5,
      "icon": "⌁"
    },
    {
      "title": "Не работает домофон",
      "category": "Электрика",
      "description": "Жильцы не могут открыть входную дверь с домофона.",
      "labor": 2,
      "cost": 35,
      "materialCost": 5,
      "icon": "⌗"
    },
    {
      "title": "Яма у подъезда",
      "category": "Общестрой",
      "description": "На дорожке у входа появилась небольшая выбоина.",
      "labor": 3,
      "cost": 45,
      "materialCost": 5,
      "icon": "⌖"
    },
    {
      "title": "Разбито окно",
      "category": "Общестрой",
      "description": "На лестничной площадке разбито стекло, в подъезде холодно.",
      "labor": 3,
      "cost": 50,
      "materialCost": 5,
      "icon": "▦"
    },
    {
      "title": "Грязная лестничная клетка",
      "category": "Уборка",
      "description": "Жильцы просят убрать лестничную площадку и пролет.",
      "labor": 2,
      "cost": 30,
      "materialCost": 3,
      "icon": "⌖"
    },
    {
      "title": "Искрит выключатель",
      "category": "Электрика",
      "description": "В коридоре искрит выключатель, жильцы опасаются короткого замыкания.",
      "labor": 2,
      "cost": 35,
      "materialCost": 5,
      "icon": "ϟ"
    },
    {
      "title": "Обрыв провода в подъезде",
      "category": "Электрика",
      "description": "Повреждённый провод искрит на лестничной площадке — нужна срочная изоляция.",
      "labor": 2,
      "cost": 45,
      "materialCost": 5,
      "type": "emergency",
      "icon": "ϟ"
    },
    {
      "title": "Прорыв трубы в подвале",
      "category": "Сантехника",
      "description": "Вода быстро заливает техническое помещение. Аварийная бригада нужна немедленно.",
      "labor": 3,
      "cost": 55,
      "materialCost": 5,
      "type": "emergency",
      "icon": "⌁"
    },
    {
      "title": "Протечка затопила квартиру",
      "category": "Сантехника",
      "description": "Авария повредила отделку квартиры. Требуется устранить протечку и компенсировать ущерб жильцам.",
      "labor": 3,
      "cost": 60,
      "materialCost": 5,
      "damageCompensation": 80,
      "type": "emergencyDamage",
      "icon": "⌁"
    },
    {
      "title": "Установить розетку в квартире",
      "category": "Электрика",
      "description": "Жилец заказал монтаж дополнительной розетки.",
      "labor": 2,
      "cost": 30,
      "materialCost": 0,
      "payout": 65,
      "type": "paid",
      "icon": "✳"
    },
    {
      "title": "Заменить смеситель в квартире",
      "category": "Сантехника",
      "description": "Платная замена смесителя по заявке собственника.",
      "labor": 2,
      "cost": 35,
      "materialCost": 0,
      "payout": 75,
      "type": "paid",
      "icon": "⌁"
    },
    {
      "title": "Закрепить карниз в квартире",
      "category": "Общестрой",
      "description": "Жилец заказал мелкий монтаж и крепление карниза.",
      "labor": 1,
      "cost": 20,
      "materialCost": 5,
      "payout": 45,
      "type": "paid",
      "icon": "⚒"
    },
    { "title": "Сбой насосной станции", "category": "Сантехника", "description": "Насосная не поддерживает давление воды в доме.", "labor": 3, "cost": 0, "materialCost": 5, "icon": "⌁", "requiredEquipmentId": "pumpStation", "coveredByServiceId": "pumpStation" },
    { "title": "Неисправность ИТП", "category": "Сантехника", "description": "Индивидуальный тепловой пункт требует диагностики и ремонта.", "labor": 3, "cost": 0, "materialCost": 5, "icon": "⌁", "requiredEquipmentId": "itp", "coveredByServiceId": "itp" },
    { "title": "Неисправна пожарная сигнализация", "category": "Электрика", "description": "Оборудование пожарной сигнализации не работает штатно.", "labor": 2, "cost": 0, "materialCost": 4, "icon": "ϟ", "requiredEquipmentId": "fireAlarm", "coveredByServiceId": "fireAlarm" },
    { "title": "Неисправна система пожаротушения", "category": "Общестрой", "description": "Система пожаротушения требует обслуживания.", "labor": 2, "cost": 0, "materialCost": 4, "icon": "⚠", "requiredEquipmentId": "fireSuppression", "coveredByServiceId": "fireSuppression" },
    { "title": "Лифт не работает", "category": "Общестрой", "description": "Лифт остановился и требует диагностики подрядчиком.", "labor": 3, "cost": 0, "materialCost": 5, "icon": "⇅", "requiredEquipmentId": "elevators", "coveredByServiceId": "elevators" },
    { "title": "Забился мусоропровод", "category": "Уборка", "description": "Мусоропровод засорился и требует прочистки.", "labor": 2, "cost": 0, "materialCost": 3, "icon": "▤", "requiredEquipmentId": "garbageChute", "coveredByServiceId": "garbageChute" },
    { "title": "Не работает шлагбаум", "category": "Общестрой", "description": "Шлагбаум не открывает въезд во двор.", "labor": 2, "cost": 0, "materialCost": 3, "icon": "⛔", "requiredImprovementId": "barriers", "coveredByServiceId": "barriers" },
    { "title": "Не закрывается калитка", "category": "Общестрой", "description": "Калитка ограждённой территории не запирается.", "labor": 2, "cost": 0, "materialCost": 3, "icon": "🚪", "requiredImprovementId": "closedTerritory", "coveredByServiceId": "closedTerritory" },
    { "title": "Не работает камера видеонаблюдения", "category": "Электрика", "description": "Одна из установленных камер не передаёт изображение.", "labor": 2, "cost": 0, "materialCost": 3, "icon": "◉", "requiredImprovementId": "cameras", "coveredByServiceId": "cameras" },
    { "title": "Неполадки с оборудованием сотовой вышки", "category": "Электрика", "description": "Оборудование сотовой вышки требует ремонта.", "labor": 2, "cost": 0, "materialCost": 3, "icon": "⌁", "requiredImprovementId": "cellTower", "coveredByServiceId": "cellTower" },
    { "title": "Неисправность арендуемой площади", "category": "Общестрой", "description": "В помещении, переданном в аренду, требуется мелкий ремонт.", "labor": 2, "cost": 0, "materialCost": 3, "icon": "⌂", "requiredImprovementId": "rentSpace", "coveredByServiceId": "rentSpace" }
  ],
  "economy": {
    "startingCompanyName": "",
    "startingHouseName": "Дом у парка",
    "startingCapital": 100,
    "startingReputation": 1,
    "startingArea": 10,
    "tariffPerSquareMeter": 10,
    "baseMaintenancePerHouse": 30,
    "bankruptcyThreshold": -500,
    "collectionMinPercent": 20,
    "collectionMaxPercent": 100,
    "requestsPerHousePerSeason": 2,
    "contractorMarkup": 10,
    "materialCostPerUnit": 2,
    "materialMarketPriceMultiplier": 2,
    "engineerMaterialPurchaseUnits": 20,
    "capitalBarScale": 500,
    "capitalBarFillMaxPercent": 100
  },
  "oss": {
    "specialistModifiers": { "lawyer": 0, "accountant": 0, "hr": 0, "engineer": 0 },
    "reputationModifierPerPoint": 0.1,
    "capitalRepairWearThresholdPercent": 60,
    "capitalRepairQuestionModifier": 0,
    "tariffOssSkippedReputationBonus": 1,
    "historyEntriesKept": 12,
    "tariffOssQuestionModifierMultiplier": 1,
    "homeImprovements": [
      { "id": "barriers", "name": "Поставить шлагбаумы", "description": "Установить шлагбаумы на въездах во двор.", "questionModifier": 2, "maintenanceIncrease": 2, "incomePerTurn": 0, "classPlus": 1, "maxCopies": 3 },
      { "id": "closedTerritory", "name": "Закрытая территория", "description": "Ограничить свободный проход на придомовую территорию.", "questionModifier": 2, "maintenanceIncrease": 1, "incomePerTurn": 0, "classPlus": 1, "maxCopies": 1 },
      { "id": "cameras", "name": "Камеры видеонаблюдения", "description": "Установить камеры видеонаблюдения на территории дома.", "questionModifier": 4, "maintenanceIncrease": 2, "incomePerTurn": 0, "classPlus": 1, "maxCopies": 5 },
      { "id": "cellTower", "name": "Заявка по сотовым вышкам", "description": "Разрешить размещение сотовой вышки на доме.", "questionModifier": 5, "maintenanceIncrease": 0, "incomePerTurn": 30, "collectionModifierPercent": -10, "maxCopies": 10 },
      { "id": "rentSpace", "name": "Сдача площади в аренду", "description": "Сдавать общую площадь дома под аренду.", "questionModifier": 2, "maintenanceIncrease": 0, "incomePerTurn": 10, "collectionModifierPercent": -2, "maxCopies": 4 }
    ],
    "specialActions": {
      "sealGarbageChute": { "name": "Заварить мусоропровод", "description": "Вывести мусоропровод из эксплуатации и прекратить заявки на его прочистку.", "questionModifier": 0, "requiredEquipmentId": "garbageChute" }
    }
  },
  "rules": {
    "inspectionSeasonIndices": [
      1,
      3
    ],
    "annualReportSeasonIndex": 3,
    "maxRequestLabor": 3,
    "problemRepairLaborCostMultiplier": 2,
    "problemMinimumMaterialCost": 5,
    "problemRepairBaseStages": 2,
    "problemRepairExtraStagePerCategoryCard": 1,
    "problemRepairWorkItemsMin": 1,
    "problemRepairWorkItemsMax": 3,
    "problemRepairLaborMin": 2,
    "problemRepairLaborMax": 4,
    "problemRepairMaterialsMin": 3,
    "problemRepairMaterialsMax": 10,
    "problemRepairContractorSalaryShare": 0.5,
    "problemRepairContractorCalloutFee": 10,
    "problemRepairBulkDiscountPerStagePercent": 2,
    "problemRepairMaterialOnlyCategories": ["Лифты", "Противопожарные системы", "ИТП"],
    "problemRepairContractorSalaryByCategory": { "Сантехника": 20, "Электрика": 15, "Общестрой": 20, "Уборка": 15 },
    "problemEmergencyCompensationMinimum": 10,
    "marketExecutors": 3,
    "marketSpecialists": 3,
    "hiresWithoutHR": 2,
    "preparationSalaryMultiplier": 0.7,
    "probationTurns": 2,
    "probationSalaryMultiplier": 0.5,
    "overtimeSalaryMultiplierWithHR": 0.5,
    "problemCardsPerInspectionMin": 0,
    "problemCardsPerInspectionMax": 2,
    "engineerInspectionReduction": 1,
    "inspectionCardsPerThreeHouseYears": 1,
    "warrantyAgeYears": 3,
    "developerStatusTransitionChance": 0.01,
    "developerWarrantyAgeYears": 5,
    "developerPretrialSuccessChanceByStatus": { "operational": 0.9, "financialProblems": 0.5, "bankrupting": 0.1 },
    "developerPretrialRepairFractionByStatus": { "operational": 1, "financialProblems": 0.5, "bankrupting": 0.5 },
    "developerPretrialMinimumProblemsByStatus": { "financialProblems": 2, "bankrupting": 1 },
    "developerWarrantyReimbursementPercentByStatus": { "operational": 1, "financialProblems": 0.8, "bankrupting": 0.3 },
    "developerWarrantyCourtTurns": 4,
    "warrantyCourtFee": 50,
    "developerWarrantyWinChanceByLegalStrength": [
      0.3,
      0.5,
      0.6
    ],
    "warrantySuccessChanceByLegalStrength": [
      0.3,
      0.5,
      0.9
    ],
    "problemEmergencyDamageChance": 0.3,
    "problemDamageMultiplier": 2,
    "unsafeWearThresholdPercent": 100,
    "unsafeProblemCardThreshold": 20,
    "unsafeHouseGraceSeasons": 8,
    "unsafeHouseReputationPenalty": 2,
    "unsafeHouseEndsGame": true,
    "lawyerDebtLimitByStrength": [
      20,
      30,
      40
    ],
    "lawyerReductionRangeByStrength": [
      [
        10,
        30
      ],
      [
        20,
        45
      ],
      [
        30,
        60
      ]
    ],
    "lawyerReductionSuccessChance": 0.5,
    "unpaidFiringReputationPenalty": 1,
    "unpaidFiringComplaintChanceMax": 0.5,
    "employeeDepartureLowReputationThreshold": -15,
    "employeeDepartureLowReputationChance": 0.2,
    "employeeOutsideOfferChance": 0.05,
    "employeeHealthDepartureChance": 0.02,
    "employeeDeathChance": 0.001,
    "employeeRetentionSalaryIncreasePercent": 20,
    "laborInspectionFineSalaryMultiplier": 3,
    "cancellationReputationPenaltyEvery": 5,
    "noCancellationYearReputationBonus": 1,
    "noDebtYearReputationBonus": 1,
    "clearedProblemCategoryReputationBonus": 1,
    "bankruptcyStartingReputation": -1,
    "logEntriesKept": 30,
    "toastDurationMs": 3200,
    "lawyerSalaryByStrength": [
      15,
      20,
      25
    ],
    "hrExpandedMarketExecutors": 2,
    "hrExpandedMarketSpecialists": 2,
    "problemLaborReductionWithEngineer": 2,
    "engineerMaterialDiscountPercent": 40,
    "accountantCollectionBonusPercent": 10,
    "accountantMaintenanceDiscountPercent": 60,
    "compensationPretrialTurns": 8,
    "compensationCourtEscalationChance": 0.1,
    "compensationCourtEscalationIncrease": 0.05,
    "compensationCourtAmountMultiplier": 1.5,
    "compensationTrialTurns": 4,
    "compensationPaymentTurns": 4,
    "compensationDelayBaseChance": 0.9,
    "compensationDelayChanceDropByLegalStrength": [0.3, 0.2, 0.1],
    "badGameWithdrawalFeePercent": 40,
    "badGameTaxAuditChance": 0.01,
    "badGameForgeryLawsuitChance": 0.2,
    "badGameForgeryFilingReputationPenalty": 2,
    "badGameForgeryOngoingReputationPenalty": 1,
    "badGameCourtWinChance": 0.05,
    "badGameDelayBaseChance": 0.9,
    "badGameReputationPrice": 20,
    "reputationHouseExitThreshold": -10,
    "reputationHouseExitChance": 0.5
  },
  "seasonIcons": [
    "☀️",
    "🍂",
    "❄️",
    "🌱"
  ]
};
