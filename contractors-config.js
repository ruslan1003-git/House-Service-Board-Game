window.DOMOUPRAV_CONTRACTORS = {
  suppressionChance: { good: 0.60, medium: 0.40, poor: 0.30 },
  qualityLabels: { good: "Хорошее", medium: "Среднее", poor: "Низкое" },
  services: {
    cleaning: { name: "Клининговая компания", unit: "м² / ход", requestCategories: ["Уборка"], problemCategories: [], vendors: [
      { id: "clean-fairy", name: "Чистая фея", price: 1, quality: "medium" },
      { id: "moido-dyr", name: "Мой До Дыр", price: 0.9, quality: "poor" },
      { id: "first-mop", name: "Первая швабра", price: 1.05, quality: "good" }
    ] },
    pumpStation: { name: "Насосная", unit: "₽ / ход", requestCategories: ["Сантехника"], problemCategories: ["Водоснабжение"], vendors: [
      { id: "universal-pump", name: "ИП «Универсал»", price: 5, quality: "medium" },
      { id: "ali-pump", name: "ИП «Али Насос»", price: 4.5, quality: "poor" },
      { id: "prokachka", name: "ООО «Прокачка»", price: 5.2, quality: "good" }
    ] },
    itp: { name: "Индивидуальный тепловой пункт", unit: "₽ / ход", requestCategories: ["Сантехника"], problemCategories: ["Отопление", "ИТП"], vendors: [
      { id: "universal-itp", name: "ИП «Универсал»", price: 5, quality: "medium" },
      { id: "ali-itp", name: "ИП «Али Насос»", price: 4.5, quality: "poor" },
      { id: "netunet-itp", name: "ООО «НетуНет»", price: 5.5, quality: "good" }
    ] },
    fireAlarm: { name: "Пожарная сигнализация", unit: "₽ / ход", requestCategories: ["Электрика"], problemCategories: ["Противопожарные системы"], vendors: [
      { id: "universal-fire-alarm", name: "ИП «Универсал»", price: 2, quality: "good" },
      { id: "zamkad", name: "ООО «Замкад»", price: 1.9, quality: "medium" },
      { id: "pozhalin", name: "ИП «Пожалин»", price: 1.5, quality: "poor" }
    ] },
    fireSuppression: { name: "Пожаротушение", unit: "₽ / ход", requestCategories: ["Общестрой"], problemCategories: ["Противопожарные системы"], vendors: [
      { id: "universal-fire-suppression", name: "ИП «Универсал»", price: 3, quality: "medium" },
      { id: "domtushpozh", name: "ООО «ДомТушПож»", price: 3.05, quality: "good" },
      { id: "tushenka", name: "ООО «Тушенка»", price: 2.9, quality: "poor" }
    ] },
    elevators: { name: "Лифты", unit: "₽ / ход", requestCategories: ["Общестрой"], problemCategories: ["Лифты"], vendors: [
      { id: "liftik", name: "ООО «Лифтик»", price: 4, quality: "medium" },
      { id: "podyem", name: "ООО «Подъём»", price: 3.5, quality: "poor" },
      { id: "k-zvezdam", name: "ООО «К звездам»", price: 5, quality: "good" }
    ] },
    garbageChute: { name: "Мусоропровод", unit: "₽ / ход", requestCategories: ["Уборка"], problemCategories: [], vendors: [] }
  },
  improvements: {
    barriers: { name: "Шлагбаумы", unit: "₽ / ход", requestCategories: ["Общестрой"], problemCategories: [], vendors: [
      { id: "zamok-plus-barriers", name: "ООО «Замок +»", price: 2, quality: "poor" },
      { id: "netunet-barriers", name: "ООО «НетуНет»", price: 3.5, quality: "good" },
      { id: "zakrytov", name: "ИП «Закрытов»", price: 2.1, quality: "medium" }
    ] },
    cameras: { name: "Камеры видеонаблюдения", unit: "₽ / ход", requestCategories: ["Электрика"], problemCategories: [], vendors: [
      { id: "rudom", name: "ООО «РуДом»", price: 2, quality: "poor" },
      { id: "netunet-cameras", name: "ООО «НетуНет»", price: 3.5, quality: "good" },
      { id: "slezhka", name: "ООО «Слежка»", price: 1.5, quality: "poor" }
    ] },
    closedTerritory: { name: "Закрытая территория", unit: "₽ / ход", requestCategories: ["Уборка"], problemCategories: [], vendors: [
      { id: "zamok-plus-territory", name: "ООО «Замок +»", price: 1, quality: "poor" },
      { id: "ivan-kalita", name: "ИП «Иван Калита»", price: 1.5, quality: "medium" },
      { id: "netunet-territory", name: "ООО «НетуНет»", price: 2, quality: "good" }
    ] },
    cellTower: { name: "Сотовые вышки мобильного оператора", unit: "доход ₽ / ход", requestCategories: [], problemCategories: [], vendors: [
      { id: "vypilkom", name: "ООО «ВыпилКом»", price: 30, quality: "medium" },
      { id: "megaline", name: "ООО «Мегалайн»", price: 30, quality: "medium" },
      { id: "pts", name: "ООО «ПТС»", price: 30, quality: "medium" }
    ] },
    rentSpace: { name: "Сдача площади в аренду", unit: "доход ₽ / ход", requestCategories: [], problemCategories: [], vendors: [], fixedIncomePerTurn: 10, incomeOrganizationName: "Организация-арендатор" }
  },
  ossActions: {
    sealGarbageChute: { name: "Заварить мусоропровод", description: "Вывести мусоропровод из эксплуатации и прекратить заявки на его прочистку.", questionModifier: 0, requiredEquipmentId: "garbageChute" }
  },
  serviceRequests: [
    { title: "Сбой насосной станции", description: "Насосная не поддерживает давление воды в доме.", category: "Сантехника", labor: 3, materialCost: 5, icon: "⌁", requiredEquipmentId: "pumpStation", coveredByServiceId: "pumpStation" },
    { title: "Неисправность ИТП", description: "Индивидуальный тепловой пункт требует диагностики и ремонта.", category: "Сантехника", labor: 3, materialCost: 5, icon: "⌁", requiredEquipmentId: "itp", coveredByServiceId: "itp" },
    { title: "Неисправна пожарная сигнализация", description: "Оборудование пожарной сигнализации не работает штатно.", category: "Электрика", labor: 2, materialCost: 4, icon: "ϟ", requiredEquipmentId: "fireAlarm", coveredByServiceId: "fireAlarm" },
    { title: "Неисправна система пожаротушения", description: "Система пожаротушения требует обслуживания.", category: "Общестрой", labor: 2, materialCost: 4, icon: "⚠", requiredEquipmentId: "fireSuppression", coveredByServiceId: "fireSuppression" },
    { title: "Лифт не работает", description: "Лифт остановился и требует диагностики подрядчиком.", category: "Общестрой", labor: 3, materialCost: 5, icon: "⇅", requiredEquipmentId: "elevators", coveredByServiceId: "elevators" },
    { title: "Забился мусоропровод", description: "Мусоропровод засорился и требует прочистки.", category: "Уборка", labor: 2, materialCost: 3, icon: "▤", requiredEquipmentId: "garbageChute", coveredByServiceId: "garbageChute" },
    { title: "Не работает шлагбаум", description: "Шлагбаум не открывает въезд во двор.", category: "Общестрой", labor: 2, materialCost: 3, icon: "⛔", requiredImprovementId: "barriers", coveredByServiceId: "barriers" },
    { title: "Не закрывается калитка", description: "Калитка ограждённой территории не запирается.", category: "Общестрой", labor: 2, materialCost: 3, icon: "🚪", requiredImprovementId: "closedTerritory", coveredByServiceId: "closedTerritory" },
    { title: "Не работает камера видеонаблюдения", description: "Одна из установленных камер не передаёт изображение.", category: "Электрика", labor: 2, materialCost: 3, icon: "◉", requiredImprovementId: "cameras", coveredByServiceId: "cameras" },
    { title: "Неполадки с оборудованием сотовой вышки", description: "Оборудование сотовой вышки требует ремонта.", category: "Электрика", labor: 2, materialCost: 3, icon: "⌁", requiredImprovementId: "cellTower", coveredByServiceId: "cellTower" },
    { title: "Неисправность арендуемой площади", description: "В помещении, переданном в аренду, требуется мелкий ремонт.", category: "Общестрой", labor: 2, materialCost: 3, icon: "⌂", requiredImprovementId: "rentSpace", coveredByServiceId: "rentSpace" }
  ]
};
