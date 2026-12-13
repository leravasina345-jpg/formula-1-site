/* =========================================================
   Формула-1 2026 — данные и логика сайта
   ========================================================= */

/* ---------- 1. ДАННЫЕ О КОМАНДАХ ---------- */
/* Цвета: c1 — основной, c2 — акцент, c3 — тёмный, ink — цвет номера на борту */
const TEAMS = [
  {
    id: "mercedes",
    name: "Mercedes",
    full: "Mercedes-AMG Petronas F1 Team",
    code: "MER",
    country: "Германия",
    base: "Брэкли, Великобритания",
    principal: "Тото Вольфф",
    chassis: "F1 W17",
    pu: "Mercedes-AMG F1 M17",
    titles: "9 Кубков конструкторов",
    titlesShort: "9× Кубок конструкторов",
    points: 736,
    pos: 1,
    blurb: "Доминирование в новой эре: Антонелли — чемпион мира, Mercedes выиграла Кубок конструкторов. В финале в Абу-Даби оба пилота — в топ-4.",
    colors: { c1: "#0fd3c0", c2: "#e6edf3", c3: "#061312", ink: "#052420", glow: "16, 211, 192" },
    drivers: [
      { n: 12, name: "Кими Антонелли", flag: "🇮🇹", country: "Италия", age: 20, pts: 442, titles: "Чемпион мира 2026", champ: true,
        note: "Чемпион мира-2026 с 10 победами. В финале в Абу-Даби финишировал третьим." },
      { n: 63, name: "Джордж Расселл", flag: "🇬🇧", country: "Великобритания", age: 28, pts: 294, titles: "",
        note: "Победы в Австралии и Барселоне, поул и второе место в Катаре. Третий в чемпионате, в Абу-Даби — четвёртый." }
    ]
  },
  {
    id: "ferrari",
    name: "Ferrari",
    full: "Scuderia Ferrari HP",
    code: "FER",
    country: "Италия",
    base: "Маранелло, Италия",
    principal: "Фредерик Вассёр",
    chassis: "SF-26",
    pu: "Ferrari 067/6",
    titles: "16 Кубков конструкторов",
    titlesShort: "16× Кубок конструкторов",
    points: 545,
    pos: 2,
    blurb: "Hamilton и Leclerc приносят стабильные подиумы. Ferrari завершила сезон второй в Кубке конструкторов.",
    colors: { c1: "#ef1a2d", c2: "#ffd84d", c3: "#260407", ink: "#ffffff", glow: "239, 26, 45" },
    drivers: [
      { n: 16, name: "Шарль Леклер", flag: "🇲🇨", country: "Монако", age: 29, pts: 262, titles: "",
        note: "Победа в Китае, серия подиумов. Шестой в чемпионате по итогам сезона." },
      { n: 44, name: "Льюис Хэмилтон", flag: "🇬🇧", country: "Великобритания", age: 41, pts: 283, titles: "7-кратный чемпион",
        note: "Победы в Канаде и Барселоне. Пятый в чемпионате по итогам сезона." }
    ]
  },
  {
    id: "redbull",
    name: "Red Bull",
    full: "Oracle Red Bull Racing",
    code: "RBR",
    country: "Австрия",
    base: "Милтон-Кинс, Великобритания",
    principal: "Лоран Мекис",
    chassis: "RB22",
    pu: "Red Bull Ford DM01",
    titles: "6 Кубков конструкторов",
    titlesShort: "6× Кубок конструкторов",
    points: 485,
    pos: 3,
    blurb: "Ферстаппен второй в чемпионате и выиграл финал в Абу-Даби. Red Bull — третья в Кубке конструкторов, всего на очко впереди McLaren.",
    colors: { c1: "#22307a", c2: "#ff2e4d", c3: "#080d24", ink: "#ffd400", glow: "255, 46, 77" },
    drivers: [
      { n: 3, name: "Макс Ферстаппен", flag: "🇳🇱", country: "Нидерланды", age: 29, pts: 341, titles: "4-кратный чемпион",
        note: "Второй в чемпионате. Победы в Бахрейне, Монако, Лас-Вегасе и Абу-Даби." },
      { n: 6, name: "Изак Аджар", flag: "🇫🇷", country: "Франция", age: 22, pts: 130, titles: "",
        note: "Сильный дебютный сезон: подиумы и регулярные очки. Восьмой в чемпионате по итогам сезона." }
    ]
  },
  {
    id: "mclaren",
    name: "McLaren",
    full: "McLaren Mastercard F1 Team",
    code: "MCL",
    country: "Великобритания",
    base: "Уокинг, Великобритания",
    principal: "Андреа Стелла",
    chassis: "MCL40",
    pu: "Mercedes-AMG F1 M17",
    titles: "10 Кубков конструкторов",
    titlesShort: "10× Кубок конструкторов",
    points: 484,
    pos: 4,
    blurb: "Сезон без борьбы за титул: победы Норриса в Будапеште, Зандворте и Майами. McLaren — четвёртая в Кубке конструкторов, всего на очко позади Red Bull.",
    colors: { c1: "#ff7a00", c2: "#3fc3ff", c3: "#2a1200", ink: "#1a0f00", glow: "255, 122, 0" },
    drivers: [
      { n: 1, name: "Ландо Норрис", flag: "🇬🇧", country: "Великобритания", age: 27, pts: 284, titles: "Чемпион мира 2025",
        note: "Победы в Будапеште, Зандворте и Майами. Четвёртый в чемпионате по итогам сезона." },
      { n: 81, name: "Оскар Пиастри", flag: "🇦🇺", country: "Австралия", age: 25, pts: 200, titles: "",
        note: "Подиумы в Китае, Катаре и Абу-Даби, стабильные очки. Седьмой в личном зачёте." }
    ]
  },
  {
    id: "racingbulls",
    name: "Racing Bulls",
    full: "Visa Cash App Racing Bulls F1 Team",
    code: "VCB",
    country: "Италия",
    base: "Фаэнца, Италия",
    principal: "Алан Пермейн",
    chassis: "VCARB 03",
    pu: "Red Bull Ford DM01",
    titles: "Без титулов",
    titlesShort: "Пока без титулов",
    points: 116,
    pos: 5,
    blurb: "Сильная середина сезона: Лоусон регулярно в очках, Линдблад набирает опыт. Команда уверенно пятая.",
    colors: { c1: "#2c3f9e", c2: "#ff3b4e", c3: "#080d24", ink: "#ffffff", glow: "70, 100, 255" },
    drivers: [
      { n: 30, name: "Лиам Лоусон", flag: "🇳🇿", country: "Новая Зеландия", age: 24, pts: 91, titles: "",
        note: "Стабильные очки, лучший результат — 5-е место в Монако. Девятый в чемпионате." },
      { n: 41, name: "Арвид Линдблад", flag: "🇬🇧", country: "Великобритания", age: 19, pts: 38, titles: "",
        note: "Дебютант сезона: очки в Сильверстоуне, Спа и Сингапуре. Набирается опыта." }
    ]
  },
  {
    id: "alpine",
    name: "Alpine",
    full: "BWT Alpine F1 Team",
    code: "ALP",
    country: "Франция",
    base: "Энстоун, Великобритания",
    principal: "Флавио Бриаторе",
    chassis: "A526",
    pu: "Mercedes-AMG F1 M17",
    titles: "2 Кубка конструкторов",
    titlesShort: "2× Кубок (как Renault)",
    points: 89,
    pos: 6,
    blurb: "После перехода на Mercedes Alpine резко прибавила. Гасли и Колапинто регулярно в очках, команда шестая.",
    colors: { c1: "#1a8cff", c2: "#ff77b6", c3: "#04162e", ink: "#ffffff", glow: "26, 140, 255" },
    drivers: [
      { n: 10, name: "Пьер Гасли", flag: "🇫🇷", country: "Франция", age: 30, pts: 54, titles: "",
        note: "Лидер команды: стабильные очки почти на каждом этапе, лучший результат — 5-е в Лас-Вегасе." },
      { n: 43, name: "Франко Колапинто", flag: "🇦🇷", country: "Аргентина", age: 23, pts: 35, titles: "",
        note: "Уверенный сезон: очки в Майами, Канаде, Барселоне, Монце и других этапах." }
    ]
  },
  {
    id: "haas",
    name: "Haas",
    full: "TGR Haas F1 Team",
    code: "HAA",
    country: "США",
    base: "Каннаполис (США) · Бэнбери (UK)",
    principal: "Аяо Комацу",
    chassis: "VF-26",
    pu: "Ferrari 067/6",
    titles: "Без титулов",
    titlesShort: "Пока без титулов",
    points: 32,
    pos: 7,
    blurb: "Переходный сезон: Берман набирает очки, Камара заканчивает дебютный год. Команда готовится к полной перестройке состава.",
    colors: { c1: "#e9edf2", c2: "#e10600", c3: "#16191e", ink: "#12151a", glow: "225, 6, 0" },
    drivers: [
      { n: 51, name: "Рафаэль Камара", flag: "🇧🇷", country: "Бразилия", age: 21, pts: 0, titles: "",
        note: "Бразильский дебютант, завершил сезон-2026 в Haas. Полный сезон с командой — с 2027 года." },
      { n: 87, name: "Оливер Беарман", flag: "🇬🇧", country: "Великобритания", age: 21, pts: 24, titles: "",
        note: "Очки в Мельбурне, Сузуке и Майами. Лучший результат — 5-е место в Китае." }
    ]
  },
  {
    id: "audi",
    name: "Audi",
    full: "Audi Revolut F1 Team",
    code: "AUD",
    country: "Германия",
    base: "Хинвиль, Швейцария",
    principal: "Джонатан Уитли",
    chassis: "R26",
    pu: "Audi AFR 26 Hybrid",
    titles: "Без титулов",
    titlesShort: "Первый сезон",
    points: 29,
    pos: 8,
    blurb: "Дебютный сезон Audi: Хюлькенберг и Бортолето приносят очки. Прогресс заметен к концу года.",
    colors: { c1: "#c3cad2", c2: "#ff1e3c", c3: "#14171b", ink: "#14171b", glow: "255, 30, 60" },
    drivers: [
      { n: 5, name: "Габриэл Бортолето", flag: "🇧🇷", country: "Бразилия", age: 22, pts: 15, titles: "",
        note: "Дебютант набрал очки в Сильверстоуне, Бельгии, Мехико и Катаре. Хороший прогресс." },
      { n: 27, name: "Нико Хюлькенберг", flag: "🇩🇪", country: "Германия", age: 39, pts: 14, titles: "",
        note: "Опытный лидер проекта: очки в Бахрейне, Венгрии, Нидерландах и США." }
    ]
  },
  {
    id: "williams",
    name: "Williams",
    full: "Atlassian Williams F1 Team",
    code: "WIL",
    country: "Великобритания",
    base: "Гроув, Великобритания",
    principal: "Джеймс Воулз",
    chassis: "FW48",
    pu: "Mercedes-AMG F1 M17",
    titles: "9 Кубков конструкторов",
    titlesShort: "9× Кубок конструкторов",
    points: 16,
    pos: 9,
    blurb: "Очки есть, но прорыва не случилось. Сайнс и Албон регулярно финишируют в середине.",
    colors: { c1: "#1f7ae0", c2: "#e8f4ff", c3: "#051226", ink: "#ffffff", glow: "31, 122, 224" },
    drivers: [
      { n: 23, name: "Александр Элбон", flag: "🇹🇭", country: "Таиланд", age: 30, pts: 5, titles: "",
        note: "Несколько финишей в очках, лучший результат — 8-е место. Работает на стабильность." },
      { n: 55, name: "Карлос Сайнс", flag: "🇪🇸", country: "Испания", age: 32, pts: 11, titles: "",
        note: "Лучший результат — 8-е место в Лас-Вегасе. Приносит команде очки и опыт." }
    ]
  },
  {
    id: "astonmartin",
    name: "Aston Martin",
    full: "Aston Martin Aramco F1 Team",
    code: "AMR",
    country: "Великобритания",
    base: "Сильверстоун, Великобритания",
    principal: "Эдриан Ньюи",
    chassis: "AMR26",
    pu: "Honda RA626H",
    titles: "Без титулов",
    titlesShort: "Пока без титулов",
    points: 7,
    pos: 10,
    blurb: "Тяжёлый первый год с Honda: надёжность и темп подвели. Алонсо заработал все очки команды.",
    colors: { c1: "#00a58c", c2: "#d9f24a", c3: "#04231f", ink: "#041d19", glow: "0, 165, 140" },
    drivers: [
      { n: 14, name: "Фернандо Алонсо", flag: "🇪🇸", country: "Испания", age: 45, pts: 7, titles: "2-кратный чемпион",
        note: "Заработал все очки Aston Martin в сложном сезоне. Опыт помогает команде развиваться." },
      { n: 18, name: "Лэнс Стролл", flag: "🇨🇦", country: "Канада", age: 28, pts: 0, titles: "",
        note: "Тяжёлый сезон из-за проблем с машиной и сходов. Очков пока нет." }
    ]
  },
  {
    id: "cadillac",
    name: "Cadillac",
    full: "Cadillac Formula 1 Team",
    code: "CAD",
    country: "США",
    base: "Сильверстоун (UK) · Индиана (США)",
    principal: "Марчин Будковски",
    chassis: "MAC-26",
    pu: "Ferrari 067/6",
    titles: "Новая команда",
    titlesShort: "Дебютный сезон",
    points: 0,
    pos: 11,
    blurb: "Дебютный сезон без очков, но команда финиширует гонки и собирает данные для 2027 года.",
    colors: { c1: "#eef2f6", c2: "#b9c4d2", c3: "#080a0e", ink: "#0b0e13", glow: "232, 238, 246" },
    drivers: [
      { n: 11, name: "Серхио Перес", flag: "🇲🇽", country: "Мексика", age: 36, pts: 0, titles: "",
        note: "Опыт и спокойствие в дебютном сезоне Cadillac. Задача — развивать машину." },
      { n: 77, name: "Вальттери Боттас", flag: "🇫🇮", country: "Финляндия", age: 37, pts: 0, titles: "",
        note: "Вернулся в Ф1 с Cadillac. Помогает команде строить базу на первый сезон." }
    ]
  }
];

/* ---------- 1.1 ПРОФИЛИ ГОНЩИКОВ ---------- */
/* Ключ — id команды и номер болида. Эти поля показываются в карточке
   профиля при клике на гонщика. Можно свободно менять тексты. */
const DRIVER_PROFILES = {
  "mercedes:12": {
    debut: "2025 · Mercedes",
    former: "Mercedes (2025 — н. в.)",
    profile: "Вундеркинд из Болоньи, которого Mercedes вёл через юниорские серии. В 2025-м он стал самым молодым пилотом команды в F1, а в 2026-м — самым молодым чемпионом мира в истории.",
    strengths: ["Скорость с первого круга", "Холодная голова", "Квалификация"],
    highlight: "10 побед и титул чемпиона мира в сезоне-2026."
  },
  "mercedes:63": {
    debut: "2019 · Williams",
    former: "Williams (2019–2021), Mercedes (2022 — н. в.)",
    profile: "Чемпион F2-2018 и один из самых стабильных пилотов поколения. В Mercedes он вырос в лидера: быстрый на одном круге и очень расчётливый в гонке.",
    strengths: ["Квалификационный темп", "Стабильность", "Тактика"],
    highlight: "Победа в Мельбурне-2026 и 5 поулов; первая победа за Mercedes — Бразилия-2022."
  },
  "ferrari:16": {
    debut: "2018 · Sauber",
    former: "Sauber (2018), Ferrari (2019 — н. в.)",
    profile: "Воспитанник академии Ferrari и один из самых быстрых гонщиков пелотона на одном круге. За Ferrari побеждал в Монако и Монце, а в 2026-м принёс команде победу в Сильверстоуне.",
    strengths: ["Один круг", "Позднее торможение", "Атака"],
    highlight: "Победа в Сильверстоуне-2026 — 250-я в истории Ferrari."
  },
  "ferrari:44": {
    debut: "2007 · McLaren",
    former: "McLaren (2007–2012), Mercedes (2013–2024), Ferrari (2025 — н. в.)",
    profile: "Самый успешный гонщик в истории F1: семь титулов и больше сотни побед. Переход в Ferrari в 2025-м стал главной сделкой десятилетия, а в 2026-м Льюис выиграл в Барселоне.",
    strengths: ["Гоночный темп", "Работа с шинами", "Опыт"],
    highlight: "7 титулов и 100+ побед; первая победа за Ferrari — Барселона-2026."
  },
  "redbull:3": {
    debut: "2015 · Toro Rosso",
    former: "Toro Rosso (2015), Red Bull (2016 — н. в.)",
    profile: "Четырёхкратный чемпион мира и самый молодой победитель Гран-при в истории. В 2026-м Red Bull перешёл на двигатели Ford, но Макс остался главной силой команды.",
    strengths: ["Позднее торможение", "Борьба колесо в колесо", "Чувство машины"],
    highlight: "4 титула (2021–2024); самый молодой победитель гонки в истории F1."
  },
  "redbull:6": {
    debut: "2025 · Racing Bulls",
    former: "Racing Bulls (2025), Red Bull (2026 — н. в.)",
    profile: "Вице-чемпион F2-2024 и представитель нового поколения Red Bull. В дебютном сезоне показал скорость, за что получил место в главной команде.",
    strengths: ["Скорость", "Прогресс за сезон", "Смелые обгоны"],
    highlight: "Подиум в Баку-2026 и 130 очков во втором сезоне в F1."
  },
  "mclaren:1": {
    debut: "2019 · McLaren",
    former: "McLaren (2019 — н. в.)",
    profile: "Чемпион мира 2025 года и лицо McLaren новой эпохи. Быстрый, весёлый и очень последовательный — особенно силён в гонках на износ шин.",
    strengths: ["Стабильность", "Работа с шинами", "Квалификация"],
    highlight: "Титул-2025; победы в Будапеште и Зандворте в 2026-м."
  },
  "mclaren:81": {
    debut: "2023 · McLaren",
    former: "McLaren (2023 — н. в.)",
    profile: "Чемпион F3 и F2, который пришёл в F1 без лишнего шума. Хладнокровный австралиец с очень чистым пилотажем и отличным пониманием гонки.",
    strengths: ["Хладнокровие", "Гоночный ритм", "Защита позиции"],
    highlight: "Победа в Венгрии-2024; в 2026-м — седьмое место в чемпионате."
  },
  "racingbulls:30": {
    debut: "2023 · AlphaTauri",
    former: "AlphaTauri/Racing Bulls (2023 — н. в.), Red Bull (2025)",
    profile: "Новозеландец, который пробился в F1 через программу Red Bull. Провёл несколько гонок за главную команду, а в Racing Bulls стал её лидером.",
    strengths: ["Агрессия", "Старты", "Универсальность"],
    highlight: "Лучший сезон в карьере: 91 очко и 9-е место в 2026-м."
  },
  "racingbulls:41": {
    debut: "2026 · Racing Bulls",
    former: "Racing Bulls (2026 — н. в.)",
    profile: "Самый молодой пилот сезона-2026 и воспитанник Red Bull. Пришёл в F1 после сильных юниорских сезонов и не боится больших скоростей.",
    strengths: ["Смелость", "Скорость", "Быстрая адаптация"],
    highlight: "19 лет и 38 очков в дебютном сезоне F1."
  },
  "alpine:10": {
    debut: "2017 · Toro Rosso",
    former: "Toro Rosso/AlphaTauri (2017–2022), Red Bull (2019), Alpine (2023 — н. в.)",
    profile: "Победитель Гран-при Италии-2020 и один из самых опытных пилотов пелотона. В Alpine он стал лидером и в 2026-м взял первый поул в карьере.",
    strengths: ["Старты", "Работа с шинами", "Опыт"],
    highlight: "Победа в Монце-2020; первый поул — Монца-2026."
  },
  "alpine:43": {
    debut: "2024 · Williams",
    former: "Williams (2024), Alpine (2025 — н. в.)",
    profile: "Аргентинец, который ворвался в F1 посреди сезона-2024 и сразу стал любимцем болельщиков. В Alpine набирается опыта в борьбе за очки.",
    strengths: ["Атака", "Харизма", "Быстрое обучение"],
    highlight: "Первый аргентинский пилот F1 за два десятилетия; шестое место в Канаде-2026."
  },
  "haas:51": {
    debut: "2026 · Haas",
    former: "Haas (2026 — н. в.)",
    profile: "Бразилец из академии Ferrari, чемпион European FRECA-2024 и FIA F3-2025. Дебютировал в F1 в Сан-Паулу и Лас-Вегасе, а с 2027 года станет основным пилотом Haas.",
    strengths: ["Юниорские титулы", "Один круг", "Поддержка Ferrari"],
    highlight: "Чемпион F3-2025; дебют в F1 — Гран-при Сан-Паулу-2026."
  },
  "haas:87": {
    debut: "2024 · Ferrari",
    former: "Ferrari (2024, замены), Haas (2025 — н. в.)",
    profile: "Британский юниор из академии Ferrari, который впечатлил уже в первой гонке за Ferrari в Джидде. В Haas стал стабильным добытчиком очков.",
    strengths: ["Скорость", "Спокойствие", "Универсальность"],
    highlight: "Очки в дебютной гонке за Ferrari; 24 очка в 2026-м — личный рекорд."
  },
  "audi:5": {
    debut: "2025 · Sauber",
    former: "Sauber (2025), Audi (2026 — н. в.)",
    profile: "Чемпион F3 и F2, который пришёл в F1 вместе с переходом Sauber в Audi. Бразилец быстро учится и не боится борьбы.",
    strengths: ["Гоночный темп", "Обгоны", "Прогресс"],
    highlight: "Чемпион F2-2024; 15 очков во втором сезоне F1."
  },
  "audi:27": {
    debut: "2010 · Williams",
    former: "Williams, Force India, Sauber, Renault, Racing Point, Haas, Sauber/Audi",
    profile: "Ветеран с более чем 200 гонками и репутацией человека, который выжимает из машины максимум. В 2025-м наконец поднялся на подиум, а в 2026-м принёс Audi первые очки.",
    strengths: ["Опыт", "Стабильность", "Технический фидбек"],
    highlight: "Первый подиум — Сильверстоун-2025; первые очки Audi — Венгрия-2026."
  },
  "williams:23": {
    debut: "2019 · Toro Rosso",
    former: "Toro Rosso (2019), Red Bull (2019–2020), Williams (2022 — н. в.)",
    profile: "Тайско-британский пилот, который перезапустил карьеру в Williams. Известен спокойным подходом и умением вытаскивать результат из сложной машины.",
    strengths: ["Гонка", "Шины", "Спокойствие"],
    highlight: "Пять очков в 2026-м — награда за стабильность."
  },
  "williams:55": {
    debut: "2015 · Toro Rosso",
    former: "Toro Rosso (2015–2017), Renault (2017–2018), McLaren (2019–2020), Ferrari (2021–2024), Williams (2025 — н. в.)",
    profile: "Победитель Гран-при и один из самых умных гонщиков пелотона. В Ferrari выигрывал в Сильверстоуне, Сингапуре, Австралии и Мексике, а с 2025-го ведёт Williams.",
    strengths: ["Тактика", "Работа с шинами", "Опыт"],
    highlight: "4 победы в F1; 11 очков в сезоне-2026."
  },
  "astonmartin:14": {
    debut: "2001 · Minardi",
    former: "Minardi, Renault, McLaren, Ferrari, Alpine, Aston Martin",
    profile: "Двукратный чемпион мира и самый опытный гонщик в истории F1. В 2026-м он остаётся эталоном гоночного интеллекта и приносит Aston Martin все её очки.",
    strengths: ["Гоночный интеллект", "Старты", "Терпение"],
    highlight: "2 титула (2005–2006) и 32 победы; все 7 очков Aston Martin в 2026-м."
  },
  "astonmartin:18": {
    debut: "2017 · Williams",
    former: "Williams (2017–2018), Racing Point/Aston Martin (2019 — н. в.)",
    profile: "Канадец с опытом более 150 гонок, выступающий за команду отца. Силён в дожде и умеет пользоваться любым шансом.",
    strengths: ["Дождь", "Старты", "Опыт"],
    highlight: "Подиум в Баку-2017 в дебютном сезоне; сезон-2026 без очков."
  },
  "cadillac:11": {
    debut: "2011 · Sauber",
    former: "Sauber (2011–2012), McLaren (2013), Force India/Racing Point (2014–2020), Red Bull (2021–2024), Cadillac (2026 — н. в.)",
    profile: "Мексиканец с шестью победами в F1 и репутацией мастера гонок на износ шин. После паузы вернулся в 2026-м, чтобы стать лидером новой команды Cadillac.",
    strengths: ["Шины", "Городские трассы", "Опыт"],
    highlight: "6 побед в F1; лидер Cadillac в дебютном сезоне команды."
  },
  "cadillac:77": {
    debut: "2013 · Williams",
    former: "Williams (2013–2016), Mercedes (2017–2021), Alfa Romeo (2022–2024), Cadillac (2026 — н. в.)",
    profile: "10-кратный победитель Гран-при и вице-чемпион мира 2019 и 2020 годов. В Cadillac он отвечает за опыт и помогает строить команду с нуля.",
    strengths: ["Квалификация", "Гладкий пилотаж", "Опыт"],
    highlight: "10 побед за Mercedes; вице-чемпион мира 2019 и 2020."
  }
};

/* Добавляем профили прямо в объекты гонщиков, чтобы ими было удобно
   пользоваться при отрисовке карточек и окна профиля. */
TEAMS.forEach(team => {
  team.drivers.forEach(driver => {
    Object.assign(driver, DRIVER_PROFILES[`${team.id}:${driver.n}`] || {});
  });
});

/* ---------- 2. ЛИЧНЫЙ ЗАЧЁТ ---------- */
const DRIVER_STANDINGS = [
  { pos: 1,  name: "Кими Антонелли",   team: "mercedes",   flag: "🇮🇹", pts: 442, champ: true },
  { pos: 2,  name: "Макс Ферстаппен",  team: "redbull",    flag: "🇳🇱", pts: 341 },
  { pos: 3,  name: "Джордж Расселл",   team: "mercedes",   flag: "🇬🇧", pts: 294 },
  { pos: 4,  name: "Ландо Норрис",     team: "mclaren",    flag: "🇬🇧", pts: 284 },
  { pos: 5,  name: "Льюис Хэмилтон",   team: "ferrari",    flag: "🇬🇧", pts: 283 },
  { pos: 6,  name: "Шарль Леклер",     team: "ferrari",    flag: "🇲🇨", pts: 262 },
  { pos: 7,  name: "Оскар Пиастри",    team: "mclaren",    flag: "🇦🇺", pts: 200 },
  { pos: 8,  name: "Изак Аджар",       team: "redbull",    flag: "🇫🇷", pts: 130 },
  { pos: 9,  name: "Лиам Лоусон",      team: "racingbulls",flag: "🇳🇿", pts: 91 },
  { pos: 10, name: "Пьер Гасли",       team: "alpine",     flag: "🇫🇷", pts: 54 }
];

/* Место в личном зачёте для всех 22 гонщиков (не только топ-10).
   Считается по очкам, поэтому не нужно вручную поддерживать вторую таблицу. */
const DRIVER_RANK = new Map();
TEAMS
  .flatMap(team => team.drivers.map(driver => ({ team, driver })))
  .sort((a, b) => b.driver.pts - a.driver.pts || a.team.pos - b.team.pos)
  .forEach((item, i) => DRIVER_RANK.set(`${item.team.id}:${item.driver.n}`, i + 1));

/* ---------- 3. РЕГЛАМЕНТ 2026 ---------- */
const ICONS = {
  bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4.5 13.5H11L10 22l8.5-11.5H12L13 2z"/></svg>',
  drop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5c3.2 4.1 6.5 8 6.5 11.7A6.5 6.5 0 0 1 12 21a6.5 6.5 0 0 1-6.5-6.8C5.5 10.5 8.8 6.6 12 2.5z"/></svg>',
  wing: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9h14l6 4-6 1H6L2 9z"/><path d="M2 9l4 5M9 9v4M16 9v3"/></svg>',
  scale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 17h16"/><path d="M7 7v10M17 7v10"/><path d="M3 12h4M17 12h4"/></svg>',
  tyre: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.4"/><path d="M12 3v5.6M12 15.4V21M3 12h5.6M15.4 12H21"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5l8 3v6.2c0 4.9-3.3 8.3-8 9.8-4.7-1.5-8-4.9-8-9.8V5.5l8-3z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/></svg>'
};

const RULES = [
  { icon: "bolt",   title: "Гибрид 50/50",           text: "1.6 V6 турбо на 400 кВт плюс электрический MGU-K на 350 кВт. MGU-H больше нет." },
  { icon: "drop",   title: "100% устойчивое топливо", text: "Экологичное топливо и энергетический лимит расхода вместо массового." },
  { icon: "wing",   title: "Активная аэродинамика",   text: "Крылья меняют угол: «поворотный» режим для прижимной силы, «прямой» — для скорости. Вместо DRS — overtake-режим." },
  { icon: "scale",  title: "Легче и компактнее",      text: "База короче на 20 см, ширина меньше на 10 см, минус 30 кг. Минимальная масса — 768 кг." },
  { icon: "tyre",   title: "Новые шины",              text: "18-дюймовые Pirelli: передние уже на 2,5 см, задние — на 3 см. Меньше сопротивления." },
  { icon: "shield", title: "Безопасность",            text: "Двухступенчатая структура удара, усиленный roll hoop и боковые фонари состояния ERS." }
];

/* ---------- 3.1 КАЛЕНДАРЬ 2026 ----------
   23 этапа в порядке проведения. Поле id совпадает с ключом в tracks.js,
   откуда берётся контур трассы. Шины указаны как три номинала уик-энда:
   первый — Hard, второй — Medium, третий — Soft (в 2026-м диапазон C1–C5). */
const RACES = [
  {
    id: "melbourne", round: 1, gp: "Гран-при Австралии",
    circuit: "Альберт-Парк", city: "Мельбурн", country: "Австралия", flag: "🇦🇺",
    date: "8 марта", laps: 58, km: 5.278, distance: 306.1, corners: 14,
    record: "1:19.813 · Леклер, 2024", tyres: ["C3", "C4", "C5"],
    note: "Открытие сезона в парке Альберт-Парк: быстрые связки, неровный асфальт и повороты 9–10, где легко ошибиться."
  },
  {
    id: "shanghai", round: 2, gp: "Гран-при Китая",
    circuit: "Шанхай Интернэшнл", city: "Шанхай", country: "Китай", flag: "🇨🇳",
    date: "15 марта", sprint: true, laps: 56, km: 5.451, distance: 305.3, corners: 16,
    record: "1:32.238 · Шумахер, 2004", tyres: ["C2", "C3", "C4"],
    note: "Первый спринт года. Растянутые повороты 1–2 и длинная задняя прямая дают много шансов на обгон."
  },
  {
    id: "suzuka", round: 3, gp: "Гран-при Японии",
    circuit: "Судзука", city: "Судзука", country: "Япония", flag: "🇯🇵",
    date: "29 марта", laps: 53, km: 5.807, distance: 307.8, corners: 18,
    record: "1:30.983 · Хэмилтон, 2019", tyres: ["C1", "C2", "C3"],
    note: "Единственная «восьмёрка» в календаре: мост над стартовой прямой и легендарные S-повороты."
  },
  {
    id: "miami", round: 4, gp: "Гран-при Майами",
    circuit: "Майами Интернэшнл", city: "Майами", country: "США", flag: "🇺🇸",
    date: "3 мая", sprint: true, laps: 57, km: 5.412, distance: 308.5, corners: 19,
    record: "1:29.708 · Ферстаппен, 2023", tyres: ["C3", "C4", "C5"],
    note: "Спринт и стены: узкие выходы из медленных поворотов и длинная прямая перед 17-м."
  },
  {
    id: "montreal", round: 5, gp: "Гран-при Канады",
    circuit: "Имени Жиля Вильнёва", city: "Монреаль", country: "Канада", flag: "🇨🇦",
    date: "24 мая", sprint: true, laps: 70, km: 4.361, distance: 305.3, corners: 14,
    record: "1:13.078 · Боттас, 2019", tyres: ["C3", "C4", "C5"],
    note: "Гонка на острове Нотр-Дам: «Стена чемпионов» и жёсткое торможение в шпильке."
  },
  {
    id: "monaco", round: 6, gp: "Гран-при Монако",
    circuit: "Монте-Карло", city: "Монте-Карло", country: "Монако", flag: "🇲🇨",
    date: "7 июня", laps: 78, km: 3.337, distance: 260.3, corners: 19,
    record: "1:12.909 · Хэмилтон, 2021", tyres: ["C3", "C4", "C5"],
    note: "Самая медленная и престижная гонка сезона: 19 поворотов и ноль права на ошибку."
  },
  {
    id: "barcelona", round: 7, gp: "Гран-при Барселоны-Каталонии",
    circuit: "Барселона-Каталунья", city: "Барселона", country: "Испания", flag: "🇪🇸",
    date: "14 июня", laps: 66, km: 4.657, distance: 307.4, corners: 14,
    record: "1:16.330 · Ферстаппен, 2023", tyres: ["C2", "C3", "C4"],
    note: "Гран-при Барселоны-Каталонии: эталон аэродинамики и длинный третий поворот."
  },
  {
    id: "austria", round: 8, gp: "Гран-при Австрии",
    circuit: "Ред Булл Ринг", city: "Шпильберг", country: "Австрия", flag: "🇦🇹",
    date: "28 июня", laps: 71, km: 4.318, distance: 306.6, corners: 10,
    record: "1:05.619 · Сайнс, 2020", tyres: ["C3", "C4", "C5"],
    note: "Короткий горный круг Штирии: всего 10 поворотов и заметный перепад высот."
  },
  {
    id: "silverstone", round: 9, gp: "Гран-при Великобритании",
    circuit: "Сильверстоун", city: "Сильверстоун", country: "Великобритания", flag: "🇬🇧",
    date: "5 июля", sprint: true, laps: 52, km: 5.891, distance: 306.3, corners: 18,
    record: "1:27.097 · Ферстаппен, 2020", tyres: ["C1", "C2", "C3"],
    note: "Спринт на родине F1: связка Maggotts–Becketts и переменчивая британская погода."
  },
  {
    id: "spa", round: 10, gp: "Гран-при Бельгии",
    circuit: "Спа-Франкоршам", city: "Спа", country: "Бельгия", flag: "🇧🇪",
    date: "19 июля", laps: 44, km: 7.004, distance: 308.2, corners: 19,
    record: "1:46.286 · Боттас, 2018", tyres: ["C2", "C3", "C4"],
    note: "Самый длинный круг сезона: Eau Rouge, Raidillon и быстрая лесная секция."
  },
  {
    id: "hungary", round: 11, gp: "Гран-при Венгрии",
    circuit: "Хунгароринг", city: "Модьород", country: "Венгрия", flag: "🇭🇺",
    date: "26 июля", laps: 70, km: 4.381, distance: 306.7, corners: 14,
    record: "1:16.627 · Хэмилтон, 2020", tyres: ["C3", "C4", "C5"],
    note: "«Монако без стен»: узкая, пыльная и очень сложная для обгонов трасса."
  },
  {
    id: "zandvoort", round: 12, gp: "Гран-при Нидерландов",
    circuit: "Зандворт", city: "Зандворт", country: "Нидерланды", flag: "🇳🇱",
    date: "23 августа", sprint: true, laps: 72, km: 4.259, distance: 306.6, corners: 14,
    record: "1:11.097 · Хэмилтон, 2021", tyres: ["C2", "C3", "C4"],
    note: "Спринт в дюнах: банкинг в последнем повороте и узкое полотно."
  },
  {
    id: "monza", round: 13, gp: "Гран-при Италии",
    circuit: "Монца", city: "Монца", country: "Италия", flag: "🇮🇹",
    date: "6 сентября", laps: 53, km: 5.793, distance: 307.0, corners: 11,
    record: "1:21.046 · Баррикелло, 2004", tyres: ["C3", "C4", "C5"],
    note: "Храм скорости: три длинные прямые и всего 11 поворотов."
  },
  {
    id: "madring", round: 14, gp: "Гран-при Испании",
    circuit: "Мадринг", city: "Мадрид", country: "Испания", flag: "🇪🇸",
    date: "13 сентября", laps: 56, km: 5.47, distance: 306.3, corners: 22,
    record: "— · новая трасса", tyres: ["C2", "C3", "C4"],
    note: "Новая трасса в Мадриде: 22 поворота, крытый участок и дебют в календаре."
  },
  {
    id: "baku", round: 15, gp: "Гран-при Азербайджана",
    circuit: "Городская трасса Баку", city: "Баку", country: "Азербайджан", flag: "🇦🇿",
    date: "26 сентября", saturday: true, laps: 51, km: 6.003, distance: 306.2, corners: 20,
    record: "1:43.009 · Леклер, 2019", tyres: ["C3", "C4", "C5"],
    note: "Городская гонка по субботам: 2,2 км по прямой вдоль Каспия и старый город."
  },
  {
    id: "sepang", round: 16, gp: "Гран-при Бахрейна",
    circuit: "Сепанг Интернэшнл", city: "Сепанг", country: "Малайзия", flag: "🇲🇾",
    date: "4 октября", laps: 56, km: 5.543, distance: 310.4, corners: 15,
    record: "1:34.080 · Феттель, 2017", tyres: ["C2", "C3", "C4"],
    note: "Гран-при Бахрейна переехал в Малайзию: жара, влажность и две длинные прямые."
  },
  {
    id: "marinabay", round: 17, gp: "Гран-при Сингапура",
    circuit: "Марина-Бей", city: "Сингапур", country: "Сингапур", flag: "🇸🇬",
    date: "11 октября", sprint: true, laps: 62, km: 4.94, distance: 306.3, corners: 19,
    record: "1:35.867 · Хэмилтон, 2023", tyres: ["C3", "C4", "C5"],
    note: "Ночная гонка и спринт: 19 поворотов под прожекторами и высокие нагрузки."
  },
  {
    id: "cota", round: 18, gp: "Гран-при США",
    circuit: "Трасса Америк", city: "Остин", country: "США", flag: "🇺🇸",
    date: "25 октября", laps: 56, km: 5.513, distance: 308.7, corners: 20,
    record: "1:36.169 · Леклер, 2019", tyres: ["C2", "C3", "C4"],
    note: "Американские горки: крутой подъём в первый поворот и 20 поворотов."
  },
  {
    id: "mexico", round: 19, gp: "Гран-при Мексики",
    circuit: "Имени братьев Родригес", city: "Мехико", country: "Мексика", flag: "🇲🇽",
    date: "1 ноября", laps: 71, km: 4.304, distance: 305.6, corners: 17,
    record: "1:17.774 · Боттас, 2021", tyres: ["C3", "C4", "C5"],
    note: "Высота 2200 м: разреженный воздух, слабое сцепление и длинная прямая."
  },
  {
    id: "interlagos", round: 20, gp: "Гран-при Сан-Паулу",
    circuit: "Интерлагос", city: "Сан-Паулу", country: "Бразилия", flag: "🇧🇷",
    date: "8 ноября", laps: 71, km: 4.309, distance: 305.9, corners: 15,
    record: "1:10.540 · Боттас, 2018", tyres: ["C3", "C4", "C5"],
    note: "Сан-Паулу: перепад высот, переменчивая погода и стена легенд Сенны."
  },
  {
    id: "vegas", round: 21, gp: "Гран-при Лас-Вегаса",
    circuit: "Лас-Вегас Стрип", city: "Лас-Вегас", country: "США", flag: "🇺🇸",
    date: "21 ноября", saturday: true, laps: 50, km: 6.201, distance: 310.1, corners: 17,
    record: "1:35.490 · Пиастри, 2023", tyres: ["C3", "C4", "C5"],
    note: "Ферстаппен выиграл, опередив Норриса на 0,639 с; Пиастри поднялся с 17-го места на подиум. У Антонелли — проблема на последних кругах, Расселл врезался в барьер, Леклер получил 10 секунд штрафа."
  },
  {
    id: "lusail", round: 22, gp: "Гран-при Катара",
    circuit: "Лусаил Интернэшнл", city: "Лусаил", country: "Катар", flag: "🇶🇦",
    date: "29 ноября", laps: 57, km: 5.419, distance: 308.9, corners: 16,
    record: "1:22.384 · Ферстаппен, 2021", tyres: ["C1", "C2", "C3"],
    note: "Победа Кими Антонелли (10-я в сезоне), дубль Mercedes: Расселл — 2-й, Пиастри — 3-й. Ферстаппен — 4-й. Поул — Расселл, быстрый круг — Антонелли."
  },
  {
    id: "yas", round: 23, gp: "Гран-при Абу-Даби",
    circuit: "Яс-Марина", city: "Абу-Даби", country: "ОАЭ", flag: "🇦🇪",
    date: "6 декабря", laps: 58, km: 5.281, distance: 306.3, corners: 16,
    record: "1:26.103 · Ферстаппен, 2021", tyres: ["C3", "C4", "C5"],
    note: "Финал сезона: победа Ферстаппена, Пиастри — 2-й, Антонелли — 3-й и чемпион мира, Расселл — 4-й. Норрис финишировал пятым после штрафа. Mercedes взяла Кубок конструкторов, Red Bull — третья на очко впереди McLaren."
  }
];

const TYRE_NAMES = { H: "Hard", M: "Medium", S: "Soft" };
const TYRE_COLORS = { H: "#f2f2f2", M: "#ffd426", S: "#ff3b52" };

/* ---------- 3.2 ФЛАГИ ----------
   Windows не умеет рисовать эмодзи-флаги и показывает вместо них буквы
   («IT», «NL»). Поэтому в таблице личного зачёта рисуем флаги сами.
   Код страны вычисляется из эмодзи: два региональных символа = ISO-код. */
const flagCode = emoji => [...emoji]
  .map(ch => String.fromCharCode(ch.codePointAt(0) - 0x1F1E6 + 65))
  .join("");

const star = (cx, cy, r, fill = "#fff", stroke = "none", sw = 0, points = 5) => {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const rad = i % 2 ? r * .42 : r;
    const a = -Math.PI / 2 + i * Math.PI / points;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(2)},${(cy + Math.sin(a) * rad).toFixed(2)}`);
  }
  return `<polygon points="${pts.join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
};

const UK_FLAG = `
  <rect width="30" height="20" fill="#012169"/>
  <path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/>
  <path d="M0 0l30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.8"/>
  <path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/>
  <path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.6"/>`;

const AU_FLAG = `
  <rect width="30" height="20" fill="#012169"/>
  <g transform="scale(.5)">${UK_FLAG}</g>
  ${star(7.5, 15, 2.3, "#fff", "none", 0, 7)}
  ${star(23, 7.5, 1.5)}
  ${star(20, 11.5, 1.3)}
  ${star(26, 11.5, 1.3)}
  ${star(23, 15.5, 1.5)}
  ${star(24.8, 13.3, .7)}`;

const NZ_FLAG = `
  <rect width="30" height="20" fill="#012169"/>
  <g transform="scale(.5)">${UK_FLAG}</g>
  ${star(22, 7.5, 1.5, "#c8102e", "#fff", .6)}
  ${star(19, 11.5, 1.3, "#c8102e", "#fff", .6)}
  ${star(25, 11.5, 1.3, "#c8102e", "#fff", .6)}
  ${star(22, 15.5, 1.5, "#c8102e", "#fff", .6)}`;

const FLAG_SVG = {
  IT: `<rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#009246"/><rect x="20" width="10" height="20" fill="#ce2b37"/>`,
  FR: `<rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#0055a4"/><rect x="20" width="10" height="20" fill="#ef4135"/>`,
  NL: `<rect width="30" height="20" fill="#fff"/><rect width="30" height="6.67" fill="#ae1c28"/><rect y="13.33" width="30" height="6.67" fill="#21468b"/>`,
  MC: `<rect width="30" height="20" fill="#fff"/><rect width="30" height="10" fill="#ce1126"/>`,
  GB: UK_FLAG,
  AU: AU_FLAG,
  NZ: NZ_FLAG,
  AR: `<rect width="30" height="20" fill="#74acdf"/><rect y="6.67" width="30" height="6.66" fill="#fff"/><circle cx="15" cy="10" r="2" fill="#f6b40e"/>`,
  BR: `<rect width="30" height="20" fill="#009c3b"/><path d="M15 2.4L28 10 15 17.6 2 10z" fill="#ffdf00"/><circle cx="15" cy="10" r="3.1" fill="#002776"/>`,
  CA: `<rect width="30" height="20" fill="#fff"/><rect width="7.5" height="20" fill="#d52b1e"/><rect x="22.5" width="7.5" height="20" fill="#d52b1e"/><path d="M15 4.2l1.2 2.4 2.1-.6-.7 2.1 2.6.4-1.7 1.7 1.4 1.6-2.7-.2.1 2.3L15 13l-2.3 1.1.1-2.3-2.7.2 1.4-1.6-1.7-1.7 2.6-.4-.7-2.1 2.1.6z" fill="#d52b1e"/>`,
  DE: `<rect width="30" height="6.67" fill="#000"/><rect y="6.67" width="30" height="6.66" fill="#dd0000"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/>`,
  TH: `<rect width="30" height="20" fill="#a51931"/><rect y="3.33" width="30" height="3.33" fill="#f4f5f8"/><rect y="6.67" width="30" height="6.66" fill="#2d2a4a"/><rect y="13.33" width="30" height="3.34" fill="#f4f5f8"/>`,
  ES: `<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/><circle cx="8" cy="10" r="1.5" fill="#aa151b"/>`,
  MX: `<rect width="30" height="20" fill="#fff"/><rect width="10" height="20" fill="#006847"/><rect x="20" width="10" height="20" fill="#ce1126"/><circle cx="15" cy="10" r="1.6" fill="#8a6d3b"/>`,
  FI: `<rect width="30" height="20" fill="#fff"/><rect x="9" width="5" height="20" fill="#003580"/><rect y="7.5" width="30" height="5" fill="#003580"/>`
};

const FLAG_NAMES = {
  IT: "Италия", FR: "Франция", NL: "Нидерланды", MC: "Монако",
  GB: "Великобритания", AU: "Австралия", NZ: "Новая Зеландия",
  AR: "Аргентина", BR: "Бразилия", CA: "Канада", DE: "Германия",
  TH: "Таиланд", ES: "Испания", MX: "Мексика", FI: "Финляндия"
};

function flagIcon(emoji, decorative = false) {
  const code = flagCode(emoji);
  const svg = FLAG_SVG[code];
  if (!svg) return `<span class="flag">${emoji}</span>`;
  const name = FLAG_NAMES[code] || code;
  const a11y = decorative ? `aria-hidden="true"` : `role="img" aria-label="Флаг: ${name}"`;
  return `<svg class="flag-img" viewBox="0 0 30 20" preserveAspectRatio="none" ${a11y}><title>${name}</title>${svg}</svg>`;
}

/* ---------- 3.5 ФОТОГРАФИИ БОЛИДОВ ---------- */
/* Настоящие снимки Гран-при Китая-2026 с Wikimedia Commons: лицензия
   CC BY 4.0, автор Liauzh. Файлы лежат в папке img/ рядом с index.html. */
const PHOTO_CREDIT = "Фото: Liauzh / Wikimedia Commons · CC BY 4.0";
const TEAM_PHOTOS = {
  mercedes: "img/mercedes.jpg",
  ferrari: "img/ferrari.jpg",
  redbull: "img/redbull.jpg",
  mclaren: "img/mclaren.jpg",
  racingbulls: "img/racingbulls.jpg",
  alpine: "img/alpine.jpg",
  haas: "img/haas.jpg",
  audi: "img/audi.jpg",
  williams: "img/williams.jpg",
  astonmartin: "img/astonmartin.jpg",
  cadillac: "img/cadillac.jpg"
};

/* ---------- 4. РИСОВАНИЕ БОЛИДА ---------- */
/* Помощники для цвета: смешиваем оттенки ливреи, чтобы краска выглядела
   как настоящая — свет сверху, тень снизу, без «плоских» заливок. */
function hexToRgb(hex) {
  let h = String(hex || "").trim().replace("#", "");
  if (h.length === 3) h = h.split("").map(c => c + c).join("");
  if (!/^[0-9a-f]{6}$/i.test(h)) h = "ff1e3c";
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
function mixHex(a, b, t) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  const k = Math.max(0, Math.min(1, t));
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("");
}

/* Колесо: шина с мягким боковым бликом и тиснёной надписью, гладкий
   аэродинамический колпак 2026 года. Центр вращения — в (cx, cy). */
function wheelSVG(cx, cy, uid) {
  const wid = `${uid}-${cx < 500 ? "rear" : "front"}`;
  /* тонкие вентиляционные прорези у кромки колпака */
  const slots = Array.from({ length: 8 }, (_, i) => `
        <path d="M0 -39.4 L0 -33.8" transform="rotate(${i * 45})"/>`).join("");
  return `
  <g class="wheel-unit" transform="translate(${cx} ${cy + 62}) scale(.95) translate(${-cx} ${-(cy + 62)})">
    <!-- тень под колесом -->
    <ellipse cx="${cx}" cy="${cy + 64}" rx="61" ry="7" fill="rgba(0,0,0,.58)"/>
    <ellipse cx="${cx}" cy="${cy + 62}" rx="47" ry="3.1" fill="rgba(0,0,0,.72)"/>

    <!-- шина -->
    <circle cx="${cx}" cy="${cy}" r="62" fill="url(#${uid}-tyre)"/>
    <circle cx="${cx}" cy="${cy}" r="62" fill="url(#${uid}-tyre-sheen)" opacity=".34"/>
    <circle cx="${cx}" cy="${cy}" r="61.2" fill="none" stroke="#070a0d" stroke-width="1.3" opacity=".9"/>
    <circle cx="${cx}" cy="${cy}" r="58.4" fill="none" stroke="#1e242b" stroke-width=".7" opacity=".45"/>
    <circle cx="${cx}" cy="${cy}" r="55.4" fill="none" stroke="#05070a" stroke-width="1.2" opacity=".38"/>
    <circle cx="${cx}" cy="${cy}" r="47.4" fill="none" stroke="#05070a" stroke-width="3" opacity=".55"/>
    <circle cx="${cx}" cy="${cy}" r="44.4" fill="none" stroke="#262d35" stroke-width=".7" opacity=".4"/>

    <!-- блики на резине: широкий сверху-слева, едва заметный снизу -->
    <path d="M${cx - 57} ${cy - 19} A 60 60 0 0 1 ${cx - 21} ${cy - 57}" fill="none" stroke="rgba(255,255,255,.09)" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M${cx + 20} ${cy - 56} A 60 60 0 0 1 ${cx + 50} ${cy - 33}" fill="none" stroke="rgba(255,255,255,.04)" stroke-width="2" stroke-linecap="round"/>
    <path d="M${cx + 45} ${cy + 40} A 60 60 0 0 0 ${cx + 57} ${cy + 18}" fill="none" stroke="rgba(255,255,255,.03)" stroke-width="2.2" stroke-linecap="round"/>

    <!-- надпись на боковине: тиснение светом и тенью -->
    <path id="${wid}-arc-top" d="M ${cx - 50} ${cy} A 50 50 0 0 1 ${cx + 50} ${cy}" fill="none"/>
    <g aria-hidden="true">
      <text class="car-tyre" fill="#000000" opacity=".38" dy=".8"><textPath href="#${wid}-arc-top" startOffset="50%" text-anchor="middle">PIRELLI  P ZERO</textPath></text>
      <text class="car-tyre" fill="#ffffff" opacity=".05" dy="-.8"><textPath href="#${wid}-arc-top" startOffset="50%" text-anchor="middle">PIRELLI  P ZERO</textPath></text>
      <text class="car-tyre" fill="#8d96a0" opacity=".2"><textPath href="#${wid}-arc-top" startOffset="50%" text-anchor="middle">PIRELLI  P ZERO</textPath></text>
    </g>

    <!-- гладкий колпак -->
    <circle cx="${cx}" cy="${cy}" r="42.6" fill="#05070a"/>
    <circle cx="${cx}" cy="${cy}" r="41.8" fill="url(#${uid}-cover)" stroke="#252b33" stroke-width=".8"/>
    <circle cx="${cx}" cy="${cy}" r="40.2" fill="none" stroke="#0a0d11" stroke-width="1.1" opacity=".85"/>
    <circle cx="${cx}" cy="${cy}" r="38.3" fill="none" stroke="var(--c2)" stroke-width=".8" opacity=".2"/>
    <g transform="translate(${cx} ${cy})" stroke="#04060a" stroke-width="1.5" opacity=".7" stroke-linecap="round">${slots}</g>
    <path d="M${cx - 29} ${cy - 23} A 37 37 0 0 1 ${cx + 3} ${cy - 36}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="2" stroke-linecap="round"/>
    <path d="M${cx + 24} ${cy + 29} A 37 37 0 0 0 ${cx + 36} ${cy + 8}" fill="none" stroke="rgba(255,255,255,.03)" stroke-width="1.8" stroke-linecap="round"/>

    <!-- ступица и гайка -->
    <circle cx="${cx}" cy="${cy}" r="15" fill="url(#${uid}-rim)" stroke="#06090d" stroke-width="1.4"/>
    <circle cx="${cx}" cy="${cy}" r="11.4" fill="#090c10" stroke="#3a424c" stroke-width=".9"/>
    <circle cx="${cx}" cy="${cy}" r="7.6" fill="url(#${uid}-nut)"/>
    <path d="M${cx - 4.4} ${cy - 2.4} L${cx + 4.4} ${cy - 2.4} L${cx + 5.8} ${cy + 2.4} L${cx} ${cy + 5.6} L${cx - 5.8} ${cy + 2.4} Z"
      fill="#1c2229" stroke="#4b5561" stroke-width=".6"/>
    <circle cx="${cx}" cy="${cy}" r="1.2" fill="var(--c2)" opacity=".75"/>
  </g>`;
}

/* ---------- 4.1 ЛИВРЕИ ---------- */
/* У каждой команды свой рисунок окраски: чёрные зоны, полосы, «молнии».
   Разметка вставляется внутрь клипа кузова и понтона, поэтому линии можно
   рисовать «с запасом» за края — лишнее обрежется по силуэту.
   Координаты сняты с реального контура кузова (проверены замерами). */
const LV_BLACK = "#07090c";
/* центральная линия тонкого носа */
const LV_NOSE = "M744 160 C772 158 792 161 820 169 C850 177 880 182 910 188 C940 194 970 199 1002 205";
/* она же, но ближе к нижней кромке носа */
const LV_NOSE_LOW = "M744 165 C772 163 792 166 820 174 C850 182 880 187 910 193 C940 199 970 204 1002 210";
/* линия по верху моторного отсека, отступ 5 px от кромки */
const LV_SHOULDER = "M316 186 C354 163 398 131 452 116 C468 111 492 97 512 91 C534 84 556 88 568 100";
/* нижняя часть бокового понтона */
const LV_FLANK = "M340 210 C400 218 460 219 520 218 C580 216 640 213 692 195";
/* верхняя часть бокового понтона */
const LV_UPPER = "M340 190 C400 182 460 175 520 170 C580 167 640 166 690 170";

function liveryMarkup(team) {
  switch (team.id || "f1") {
    /* чёрная корма + серебристая молния в бирюзу */
    case "mercedes":
      return `
        <path d="M296 40 H470 L446 250 H296 Z" fill="#0a0d10"/>
        <path d="M446 224 C472 190 502 160 546 134" fill="none" stroke="#e6edf3" stroke-width="3" opacity=".85"/>
        <path d="M436 226 C464 194 494 166 536 142" fill="none" stroke="var(--c1)" stroke-width="1.8" opacity=".6"/>
        <path d="${LV_SHOULDER}" fill="none" stroke="#e6edf3" stroke-width="1.6" opacity=".3"/>`;

    /* россо-корса: белая полоса по носу, чёрный носок и порог */
    case "ferrari":
      return `
        <path d="M926 184 L1012 200 L1012 250 L914 250 Z" fill="${LV_BLACK}"/>
        <path d="M744 160 C772 158 792 161 820 169 C850 177 880 182 910 188 L918 189" fill="none" stroke="#f6f8fc" stroke-width="5" opacity=".95"/>
        <path d="${LV_FLANK}" fill="none" stroke="${LV_BLACK}" stroke-width="7" opacity=".34"/>`;

    /* матовый синий: красная «молния» по носу и жёлтая кромка */
    case "redbull":
      return `
        <path d="${LV_NOSE}" fill="none" stroke="#ff2e4d" stroke-width="6.5" opacity=".97"/>
        <path d="${LV_NOSE_LOW}" fill="none" stroke="#ffd400" stroke-width="1.6" opacity=".9"/>
        <path d="M300 214 H700 L700 250 H300 Z" fill="#070a16" opacity=".55"/>
        <path d="M474 112 C520 104 556 110 580 126" fill="none" stroke="#ffd400" stroke-width="2" opacity=".55"/>`;

    /* папайя + чёрный моторный отсек + голубая линия */
    case "mclaren":
      return `
        <path d="M296 40 H512 L486 212 L438 250 H296 Z" fill="#0a0c10"/>
        <path d="M548 250 C600 210 652 184 716 172" fill="none" stroke="#3fc3ff" stroke-width="2.6" opacity=".85"/>
        <path d="${LV_UPPER}" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".2"/>
        <path d="${LV_FLANK}" fill="none" stroke="#0a0c10" stroke-width="6" opacity=".4"/>`;

    /* белая корма, синий нос, красная полоса */
    case "racingbulls":
      return `
        <path d="M296 40 H500 L440 250 H296 Z" fill="#eef3f8" opacity=".93"/>
        <path d="M690 138 L1012 198 L1012 250 L690 250 Z" fill="#1b2a6b"/>
        <path d="${LV_FLANK}" fill="none" stroke="#ff3b4e" stroke-width="3.2" opacity=".9"/>
        <path d="${LV_SHOULDER}" fill="none" stroke="#1b2a6b" stroke-width="2" opacity=".35"/>`;

    /* синий + розовая корма + белый разделитель */
    case "alpine":
      return `
        <path d="M296 40 H476 L434 250 H296 Z" fill="#ff77b6" opacity=".93"/>
        <path d="M470 40 H490 L450 250 H430 Z" fill="#eef3f8" opacity=".5"/>
        <path d="${LV_FLANK}" fill="none" stroke="#ff77b6" stroke-width="5" opacity=".55"/>`;

    /* белый кузов, чёрная корма и носок, красная полоса */
    case "haas":
      return `
        <path d="M296 40 H506 L472 250 H296 Z" fill="${LV_BLACK}"/>
        <path d="M316 186 C354 163 398 131 452 116 C468 111 492 97 512 91" fill="none" stroke="#e10600" stroke-width="6" opacity=".95"/>
        <path d="M902 178 L1012 198 L1012 214 L890 192 Z" fill="${LV_BLACK}"/>
        <path d="${LV_FLANK}" fill="none" stroke="#e10600" stroke-width="5" opacity=".55"/>`;

    /* серебро, чёрная корма, красный клин и четыре кольца */
    case "audi":
      return `
        <path d="M296 40 H430 L408 250 H296 Z" fill="${LV_BLACK}"/>
        <path d="M430 40 H466 L424 250 H388 Z" fill="#ff1e3c" opacity=".9"/>
        <path d="M942 188 L1012 200 L1012 214 L930 198 Z" fill="${LV_BLACK}"/>
        <g fill="none" stroke="#14171b" stroke-width="2.4" opacity=".8">
          <circle cx="476" cy="132" r="9"/><circle cx="496" cy="132" r="9"/>
          <circle cx="516" cy="132" r="9"/><circle cx="536" cy="132" r="9"/>
        </g>`;

    /* синий с бело-голубыми «стрелами» */
    case "williams":
      return `
        <path d="M296 40 H452 L420 250 H296 Z" fill="#0a1d3a"/>
        <path d="${LV_NOSE}" fill="none" stroke="#e8f4ff" stroke-width="4.5" opacity=".92"/>
        <path d="${LV_NOSE_LOW}" fill="none" stroke="#8fd0ff" stroke-width="1.4" opacity=".9"/>
        <path d="${LV_FLANK}" fill="none" stroke="#e8f4ff" stroke-width="4" opacity=".75"/>`;

    /* британский зелёный с лаймовой линией */
    case "astonmartin":
      return `
        <path d="M296 222 L1012 218 L1012 250 L296 250 Z" fill="#04120f" opacity=".9"/>
        <path d="${LV_FLANK}" fill="none" stroke="#d9f24a" stroke-width="4.5"/>
        <path d="${LV_SHOULDER}" fill="none" stroke="#d9f24a" stroke-width="2" opacity=".6"/>
        <path d="${LV_NOSE}" fill="none" stroke="#d9f24a" stroke-width="3" opacity=".85"/>`;

    /* белый кузов, чёрная корма, чёрный носок и шевроны Cadillac */
    case "cadillac":
      return `
        <path d="M296 40 H486 L456 250 H296 Z" fill="#0b0e13"/>
        <path d="M464 40 H740 V250 H440 Z" fill="#f5f8fb"/>
        <path d="M740 160 L1010 200 L1010 216 L740 176 Z" fill="#f5f8fb"/>
        <path d="M938 187 L1012 199 L1012 214 L928 198 Z" fill="#0b0e13"/>
        <g fill="none" stroke="#f5f8fb" stroke-width="2.6" opacity=".9">
          <path d="M352 166 l14 10 -14 10"/><path d="M380 166 l14 10 -14 10"/><path d="M408 166 l14 10 -14 10"/>
        </g>
        <path d="${LV_FLANK}" fill="none" stroke="#0b0e13" stroke-width="5" opacity=".8"/>
        <path d="${LV_SHOULDER}" fill="none" stroke="#0b0e13" stroke-width="1.6" opacity=".3"/>`;

    /* интро: красный с чёрной кормой */
    default:
      return `
        <path d="M296 40 H470 L446 250 H296 Z" fill="#0a0d10"/>
        <path d="M446 224 C472 190 502 160 546 134" fill="none" stroke="#f6f8fc" stroke-width="3" opacity=".7"/>`;
  }
}

function carSVG(team, opts = {}) {
  const num = opts.number != null ? opts.number : team.drivers[0].n;
  const code = team.code || "F1";
  const slug = String(team.id || "f1").replace(/[^a-z0-9]/gi, "");
  const uid = `car-${slug}-${num}`;
  const pal = team.colors || {};
  const c1 = pal.c1 || "#ff1e3c";
  const c2 = pal.c2 || "#f6f8fc";
  const ink = pal.ink || "#ffffff";

  /* оттенки краски: свет сверху, глубокий тон внизу */
  const paintTop = mixHex(c1, "#ffffff", .42);
  const paintUp = mixHex(c1, "#ffffff", .2);
  const paintLow = mixHex(c1, "#05070a", .24);
  const paintDeep = mixHex(c1, "#05070a", .5);
  const numShadow = mixHex(c1, "#000000", .55);

  /* силуэт кузова: низкий нос, высокий воздухозаборник, узкий боковой понтон */
  const body = "M302 226 C292 208 296 190 314 181 C352 158 396 126 450 111 C466 106 490 92 510 86 C532 79 554 82 566 94 C575 103 578 114 579 124 C602 117 640 119 672 130 C760 148 860 170 958 190 L1004 200 C1014 202 1017 209 1006 212 C962 206 884 190 814 176 C792 171 764 167 744 166 C726 174 715 188 710 204 C706 216 700 220 690 221 C620 228 500 230 420 229 C372 228 330 228 302 226 Z";
  /* Понтоны: в реальной Формуле-1 у каждой команды своя форма боковины.
     Три архетипа, чтобы 11 машин не выглядели одной перекрашенной копией. */
  const POD_VARIANTS = {
    standard: {
      pod: "M330 186 C430 168 560 157 662 161 C694 162 714 171 723 183 L714 202 C700 207 686 205 676 196 L668 219 C600 227 490 229 404 227 C362 226 336 222 328 212 Z",
      inlet: "M676 165 C700 165 717 173 723 183 L714 202 C700 206 686 203 678 195 C670 185 668 174 676 165 Z"
    },
    downwash: {
      pod: "M330 186 C432 173 560 165 662 168 C694 169 714 175 723 184 L714 202 C700 207 686 205 676 196 L668 219 C600 227 490 229 404 227 C362 226 336 222 328 212 Z",
      inlet: "M676 167 C700 167 717 175 723 184 L714 202 C700 206 686 203 678 195 C670 187 668 176 676 167 Z"
    },
    highinlet: {
      pod: "M330 184 C432 164 560 150 662 155 C694 156 714 168 723 181 L714 201 C700 206 686 204 676 195 L668 219 C600 227 490 229 404 227 C362 226 336 222 328 212 Z",
      inlet: "M670 154 C697 156 716 166 723 181 L714 201 C700 205 686 202 678 194 C666 182 662 165 670 154 Z"
    }
  };
  const SHAPE_BY_TEAM = {
    mercedes: "downwash", mclaren: "downwash", astonmartin: "downwash", williams: "downwash",
    redbull: "highinlet", racingbulls: "highinlet", haas: "highinlet", cadillac: "highinlet",
    ferrari: "standard", alpine: "standard", audi: "standard"
  };
  const shape = POD_VARIANTS[SHAPE_BY_TEAM[team.id]] || POD_VARIANTS.standard;
  const pod = shape.pod;
  const inlet = shape.inlet;

  return `
  <svg class="car" viewBox="0 0 1120 258" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Болид ${team.name} 2026">
    <defs>
      <!-- краска -->
      <linearGradient id="${uid}-body" x1=".06" y1="0" x2=".16" y2="1">
        <stop offset="0" stop-color="${paintTop}"/>
        <stop offset=".14" stop-color="${paintUp}"/>
        <stop offset=".36" stop-color="${mixHex(c1, "#ffffff", .05)}"/>
        <stop offset=".6" stop-color="${mixHex(c1, "#000000", .06)}"/>
        <stop offset=".78" stop-color="${paintLow}"/>
        <stop offset=".93" stop-color="${paintDeep}"/>
        <stop offset="1" stop-color="${mixHex(c1, "#05070a", .9)}"/>
      </linearGradient>
      <!-- отражение окружения: небо сверху, тёмный горизонт, отсвет снизу -->
      <linearGradient id="${uid}-env" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".26"/>
        <stop offset=".12" stop-color="#ffffff" stop-opacity=".1"/>
        <stop offset=".26" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".48" stop-color="#000000" stop-opacity=".08"/>
        <stop offset=".58" stop-color="#ffffff" stop-opacity=".05"/>
        <stop offset=".74" stop-color="#000000" stop-opacity=".1"/>
        <stop offset="1" stop-color="#000000" stop-opacity=".24"/>
      </linearGradient>
      <linearGradient id="${uid}-gloss" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".38" stop-color="#ffffff" stop-opacity=".22"/>
        <stop offset=".62" stop-color="#ffffff" stop-opacity=".22"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${uid}-side" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#000000" stop-opacity="0"/>
        <stop offset=".5" stop-color="#000000" stop-opacity=".08"/>
        <stop offset=".82" stop-color="#000000" stop-opacity=".27"/>
        <stop offset="1" stop-color="#000000" stop-opacity=".43"/>
      </linearGradient>
      <linearGradient id="${uid}-edge" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".26"/>
        <stop offset=".14" stop-color="#ffffff" stop-opacity=".13"/>
        <stop offset=".4" stop-color="#ffffff" stop-opacity=".03"/>
        <stop offset=".72" stop-color="#ffffff" stop-opacity=".02"/>
        <stop offset=".92" stop-color="#ffffff" stop-opacity=".06"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity=".1"/>
      </linearGradient>
      <linearGradient id="${uid}-wing" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#39414c"/>
        <stop offset=".35" stop-color="#1b2027"/>
        <stop offset="1" stop-color="#05070a"/>
      </linearGradient>
      <linearGradient id="${uid}-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2a3038"/>
        <stop offset="1" stop-color="#07090c"/>
      </linearGradient>
      <linearGradient id="${uid}-carbon" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2b313a"/>
        <stop offset=".55" stop-color="#161a20"/>
        <stop offset="1" stop-color="#07090c"/>
      </linearGradient>
      <linearGradient id="${uid}-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8d97a4"/>
        <stop offset=".42" stop-color="#4c545f"/>
        <stop offset=".75" stop-color="#262b31"/>
        <stop offset="1" stop-color="#14181d"/>
      </linearGradient>
      <linearGradient id="${uid}-nut" x1="0" y1="0" x2=".8" y2="1">
        <stop offset="0" stop-color="#5b6570"/>
        <stop offset=".55" stop-color="#2d333b"/>
        <stop offset="1" stop-color="#14181d"/>
      </linearGradient>
      <linearGradient id="${uid}-halo" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4a525d"/>
        <stop offset=".45" stop-color="#151a20"/>
        <stop offset="1" stop-color="#04060a"/>
      </linearGradient>
      <linearGradient id="${uid}-helmet" x1=".2" y1="0" x2=".7" y2="1">
        <stop offset="0" stop-color="${mixHex(c1, "#ffffff", .35)}"/>
        <stop offset=".55" stop-color="${c1}"/>
        <stop offset="1" stop-color="${mixHex(c1, "#05070a", .5)}"/>
      </linearGradient>
      <linearGradient id="${uid}-visor" x1="0" y1="0" x2=".9" y2="1">
        <stop offset="0" stop-color="#3a4a63"/>
        <stop offset=".4" stop-color="#0d1520"/>
        <stop offset=".75" stop-color="#05080d"/>
        <stop offset="1" stop-color="#1b2431"/>
      </linearGradient>
      <linearGradient id="${uid}-mirror" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c9d6e6"/>
        <stop offset=".45" stop-color="#5a6b80"/>
        <stop offset="1" stop-color="#10161d"/>
      </linearGradient>
      <linearGradient id="${uid}-inlet" x1=".5" y1="0" x2=".5" y2="1">
        <stop offset="0" stop-color="#0b0f14"/>
        <stop offset=".55" stop-color="#030407"/>
        <stop offset="1" stop-color="#0a0e13"/>
      </linearGradient>
      <linearGradient id="${uid}-bounce" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${c1}" stop-opacity=".5"/>
        <stop offset="1" stop-color="${c1}" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="${uid}-ground" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#000000" stop-opacity=".62"/>
        <stop offset=".62" stop-color="#000000" stop-opacity=".26"/>
        <stop offset="1" stop-color="#000000" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${uid}-tyre" cx=".38" cy=".24" r=".9">
        <stop offset="0" stop-color="#2b3138"/>
        <stop offset=".38" stop-color="#171b20"/>
        <stop offset=".74" stop-color="#0b0e11"/>
        <stop offset="1" stop-color="#04060a"/>
      </radialGradient>
      <radialGradient id="${uid}-tyre-sheen" cx=".33" cy=".2" r=".72">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".2"/>
        <stop offset=".45" stop-color="#ffffff" stop-opacity=".05"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${uid}-cover" cx=".36" cy=".24" r=".95">
        <stop offset="0" stop-color="#3a424c"/>
        <stop offset=".35" stop-color="#22272e"/>
        <stop offset=".74" stop-color="#0b0e12"/>
        <stop offset="1" stop-color="#05070a"/>
      </radialGradient>
      <radialGradient id="${uid}-coverface" cx=".42" cy=".38" r=".6">
        <stop offset="0" stop-color="#6b7684" stop-opacity=".5"/>
        <stop offset="1" stop-color="#6b7684" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${uid}-disc" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#3c4149"/>
        <stop offset=".7" stop-color="#20242a"/>
        <stop offset="1" stop-color="#101318"/>
      </radialGradient>
      <pattern id="${uid}-weave" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <rect width="5" height="5" fill="#0c0f13"/>
        <path d="M0 0H5M0 2.5H5" stroke="#1a1f26" stroke-width="1"/>
      </pattern>
      <filter id="${uid}-soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.6"/>
      </filter>
      <filter id="${uid}-soft2" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>
      <filter id="${uid}-grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <clipPath id="${uid}-clip"><path d="${body}"/></clipPath>
      <clipPath id="${uid}-podclip"><path d="${pod}"/></clipPath>
    </defs>

    <ellipse cx="560" cy="246" rx="470" ry="9" fill="url(#${uid}-bounce)" opacity=".1"/>
    <ellipse cx="560" cy="243" rx="505" ry="11" fill="url(#${uid}-ground)"/>
    <ellipse cx="560" cy="240" rx="368" ry="5" fill="#000000" opacity=".42"/>

    <!-- заднее антикрыло -->
    <g class="car-rear-wing">
      <path d="M190 178 C202 190 214 200 230 208" fill="none" stroke="#07090c" stroke-width="9" stroke-linecap="round"/>
      <path d="M191 179 C203 190 214 199 229 207" fill="none" stroke="#59616d" stroke-width="1.2" opacity=".3" stroke-linecap="round"/>
      <path d="M212 196 C248 190 284 190 316 196 L316 202 C284 197 248 197 214 202 Z" fill="url(#${uid}-carbon)"/>
      <path d="M214 196 C248 191 284 191 315 196" fill="none" stroke="var(--c2)" stroke-width="1" opacity=".45"/>
      <path d="M64 66 C102 60 138 59 176 63 L176 70 C138 66 102 67 64 73 Z" fill="url(#${uid}-wing)"/>
      <path d="M66 78 C104 72 140 71 178 75 L178 81 C140 77 104 78 66 84 Z" fill="url(#${uid}-wing)"/>
      <path d="M64 66 C102 60 138 59 176 63" fill="none" stroke="rgba(255,255,255,.32)" stroke-width="1"/>
      <path d="M66 78 C104 72 140 71 178 75" fill="none" stroke="var(--c2)" stroke-width="1.4" opacity=".5"/>
      <path d="M64 73 C102 67 138 66 176 70" fill="none" stroke="#000000" stroke-width="1.4" opacity=".55"/>
      <path d="M66 84 C104 78 140 77 178 81" fill="none" stroke="#000000" stroke-width="1.4" opacity=".55"/>
      <path d="M74 61 C104 56 136 55 158 59 C168 61 173 68 171 77 L167 146 C166 157 158 163 147 164 L86 170 C74 171 67 164 67 153 L65 76 C65 68 68 63 74 61 Z"
        fill="url(#${uid}-body)" stroke="url(#${uid}-edge)" stroke-width="1.1"/>
      <path d="M70 64 C100 59 134 58 158 62" fill="none" stroke="#ffffff" stroke-width="1.5" opacity=".26"/>
      <path d="M84 76 C112 72 140 72 162 76 L159 142 C158 150 153 154 146 155 L94 160 C86 161 80 157 80 149 Z" fill="#000000" opacity=".16"/>
      <path d="M84 76 C112 72 140 72 162 76" fill="none" stroke="#000000" stroke-width="1" opacity=".32"/>
      <g stroke="#05070a" stroke-width="2" opacity=".45" stroke-linecap="round">
        <path d="M110 86 L107 150"/><path d="M124 85 L121 152"/>
        <path d="M138 84 L135 153"/><path d="M152 83 L149 154"/>
      </g>
      <g stroke="#ffffff" stroke-width=".6" opacity=".07" stroke-linecap="round">
        <path d="M112 86 L109 150"/><path d="M126 85 L123 152"/>
        <path d="M140 84 L137 153"/><path d="M154 83 L151 154"/>
      </g>
      <path d="M150 70 L166 71 L166 77 L150 76 Z" fill="#0b0e12" stroke="#39414c" stroke-width=".7"/>
      <circle cx="158" cy="73.5" r="1.6" fill="#05070a"/>
      <text x="101" y="128" transform="rotate(-90 101 128)" class="car-code" fill="var(--c2)" opacity=".78" text-anchor="middle">${code}</text>
    </g>

    <!-- диффузор и пол -->
    <path d="M258 218 C286 211 316 208 342 212 L348 230 L266 233 Z" fill="url(#${uid}-carbon)"/>
    <path d="M286 214 L290 231 M304 211 L308 230 M322 210 L326 230" stroke="#3c434d" stroke-width="1.1" opacity=".55"/>
    <path d="M318 226 L934 221 L950 226 L944 232 L330 234 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".8"/>
    <path d="M318 226 L934 221 L950 226 L944 232 L330 234 Z" fill="url(#${uid}-weave)" opacity=".5"/>
    <path d="M330 226 L930 222" stroke="var(--c1)" stroke-width="1.1" opacity=".4"/>
    <path d="M334 230 C500 226 720 222 930 221" fill="none" stroke="#05070a" stroke-width="2.4" opacity=".85"/>
    <path d="M342 228 C510 224 726 220 928 219" fill="none" stroke="var(--c2)" stroke-width=".8" opacity=".3"/>
    <g stroke="#0c0f13" stroke-width="1.8" opacity=".85" stroke-linecap="round">
      <path d="M842 222 L834 208"/><path d="M862 222 L854 208"/><path d="M882 222 L874 208"/><path d="M902 222 L894 208"/>
      <path d="M758 224 L750 210"/><path d="M770 224 L762 210"/><path d="M782 224 L774 210"/>
      <path d="M794 223 L784 211"/><path d="M808 222 L798 210"/>
      <path d="M928 221 L920 209"/><path d="M940 220 L932 208"/>
    </g>
    <path d="M376 229 C520 226 760 223 930 221" fill="none" stroke="#ffffff" stroke-width=".7" opacity=".1"/>

    <!-- подвеска: тонкие аэродинамические рычаги -->
    <g fill="none" stroke="#07090d" stroke-width="5" stroke-linecap="round">
      <path d="M330 189 L214 177"/>
      <path d="M344 213 L216 184"/>
      <path d="M330 201 L218 180"/>
      <path d="M744 182 L862 176"/>
      <path d="M766 207 L861 182"/>
      <path d="M748 195 L859 179"/>
    </g>
    <g fill="none" stroke="#77828f" stroke-width=".9" opacity=".26" stroke-linecap="round">
      <path d="M330 187 L216 175"/>
      <path d="M344 211 L217 182"/>
      <path d="M744 180 L860 174"/>
      <path d="M766 205 L859 180"/>
    </g>
    <g fill="none" stroke="#0c1016" stroke-width="2.6" stroke-linecap="round">
      <path d="M352 206 L228 192"/>
      <path d="M752 204 L844 190"/>
    </g>
    <path d="M352 205 L228 191" fill="none" stroke="#6d7884" stroke-width=".7" opacity=".22"/>

    <!-- коробка передач и задняя структура -->
    <path d="M300 178 C286 182 274 188 266 196 L274 208 C286 202 298 199 310 201 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".8"/>
    <path d="M300 179 C288 183 277 189 269 197" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1"/>

    <!-- кузов: краска с мягкими переходами и отражениями -->
    <path d="${body}" fill="url(#${uid}-body)"/>
    <g clip-path="url(#${uid}-clip)">
      ${liveryMarkup(team)}
      <path d="${body}" fill="url(#${uid}-env)"/>
      <rect x="286" y="58" width="760" height="192" fill="url(#${uid}-side)" opacity=".92"/>

      <!-- отражения неба и горизона -->
      <ellipse cx="468" cy="116" rx="152" ry="16" fill="url(#${uid}-gloss)" opacity=".24" transform="rotate(-20 468 116)"/>
      <ellipse cx="664" cy="133" rx="118" ry="10" fill="url(#${uid}-gloss)" opacity=".16" transform="rotate(-12 664 133)"/>
      <ellipse cx="902" cy="195" rx="122" ry="5.5" fill="url(#${uid}-gloss)" opacity=".12" transform="rotate(-6 902 195)"/>

      <!-- блик по верхней кромке -->
      <path d="M318 181 C356 158 400 126 454 111 C470 106 494 92 514 86 C536 79 558 82 570 94" fill="none" stroke="#ffffff" stroke-width="4.4" opacity=".12" stroke-linecap="round" filter="url(#${uid}-soft)"/>
      <path d="M322 183 C358 161 402 130 456 115 C472 110 496 96 516 90 C536 84 554 86 566 96" fill="none" stroke="#ffffff" stroke-width="1.3" opacity=".26" stroke-linecap="round"/>
      <path d="M576 98 C582 108 585 117 585 126 C610 119 646 121 676 131" fill="none" stroke="#ffffff" stroke-width="2.4" opacity=".1" stroke-linecap="round" filter="url(#${uid}-soft)"/>
      <path d="M744 162 C818 176 896 191 986 205" fill="none" stroke="#ffffff" stroke-width="2.2" opacity=".16" stroke-linecap="round" filter="url(#${uid}-soft)"/>
      <path d="M690 133 C770 149 856 167 946 185 L1000 197" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".1" stroke-linecap="round"/>

      <!-- панельные швы: тёмная линия + тонкий блик -->
      <g fill="none" stroke="#000000" stroke-width="1" opacity=".22">
        <path d="M716 168 C722 182 724 196 722 210"/>
        <path d="M596 128 C590 154 580 184 570 214"/>
        <path d="M470 210 C500 214 540 215 580 214"/>
        <path d="M648 134 C640 162 628 192 616 222"/>
        <path d="M540 90 C520 122 486 164 442 198"/>
        <path d="M676 132 C682 152 684 172 680 190"/>
      </g>
      <g fill="none" stroke="#ffffff" stroke-width=".7" opacity=".1">
        <path d="M717 168 C723 182 725 196 723 210"/>
        <path d="M597 128 C591 154 581 184 571 214"/>
        <path d="M471 210 C501 214 541 215 581 214"/>
        <path d="M541 90 C521 122 487 164 443 198"/>
      </g>

      <!-- мелкие заклёпки и лючки -->
      <g fill="rgba(255,255,255,.12)">
        <circle cx="722" cy="176" r=".9"/><circle cx="723" cy="188" r=".9"/><circle cx="722" cy="200" r=".9"/>
        <circle cx="596" cy="138" r=".9"/><circle cx="590" cy="158" r=".9"/><circle cx="584" cy="178" r=".9"/>
      </g>
      <g fill="rgba(0,0,0,.35)">
        <circle cx="722.6" cy="177" r=".55"/><circle cx="590.6" cy="159" r=".55"/>
      </g>
      <g fill="none" stroke="#000000" stroke-width="1" opacity=".16">
        <path d="M566 98 C560 128 548 170 536 208"/>
        <path d="M610 116 C604 146 594 182 584 216"/>
        <path d="M690 132 C684 158 674 188 664 216"/>
        <path d="M744 166 C760 172 776 178 792 184"/>
        <path d="M818 172 C830 176 842 180 854 184"/>
      </g>

      <!-- отсвет снизу, от пола -->
      <ellipse cx="620" cy="228" rx="290" ry="14" fill="var(--c1)" opacity=".1" filter="url(#${uid}-soft2)"/>

      <!-- очень мелкое зерно, чтобы не было «векторной» гладкости -->
      <rect x="286" y="58" width="760" height="192" filter="url(#${uid}-grain)" opacity=".05" style="mix-blend-mode:overlay"/>
    </g>
    <path d="${body}" fill="none" stroke="#000000" stroke-width="1" opacity=".45"/>

    <!-- боковой понтон -->
    <path d="${pod}" fill="url(#${uid}-body)"/>
    <g clip-path="url(#${uid}-podclip)">
      ${liveryMarkup(team)}
      <path d="${pod}" fill="url(#${uid}-env)" opacity=".8"/>
      <path d="M334 186 C430 168 560 158 660 162" fill="none" stroke="#ffffff" stroke-width="2.2" opacity=".24" filter="url(#${uid}-soft)"/>
      <path d="M336 188 C432 171 560 161 660 165" fill="none" stroke="#ffffff" stroke-width=".9" opacity=".32"/>
      <path d="M340 214 C450 221 570 219 666 208" fill="none" stroke="#000000" stroke-width="8" opacity=".26"/>
      <path d="M420 198 C500 203 590 201 660 192" fill="none" stroke="#000000" stroke-width="1" opacity=".14"/>
      <path d="M420 198 C500 203 590 201 660 192" fill="none" stroke="#ffffff" stroke-width=".6" opacity=".07"/>
      <g stroke="#05070a" stroke-width="1.3" opacity=".42" stroke-linecap="round">
        <path d="M648 171 L642 190"/><path d="M658 173 L652 192"/><path d="M668 176 L662 194"/>
      </g>
      <path d="M340 192 C430 176 550 166 660 168" fill="none" stroke="url(#${uid}-gloss)" stroke-width="5" opacity=".28"/>
      <ellipse cx="500" cy="222" rx="150" ry="8" fill="var(--c1)" opacity=".12" filter="url(#${uid}-soft2)"/>
      <rect x="328" y="156" width="400" height="76" filter="url(#${uid}-grain)" opacity=".05" style="mix-blend-mode:overlay"/>
    </g>
    <path d="${pod}" fill="none" stroke="#000000" stroke-width=".8" opacity=".4"/>

    <!-- воздухозаборник понтона: глубина и кромка -->
    <path d="${inlet}" fill="url(#${uid}-inlet)" stroke="rgba(255,255,255,.14)" stroke-width=".9"/>
    <path d="M678 167 C699 167 715 174 721 183" fill="none" stroke="#ffffff" stroke-width="1" opacity=".2"/>
    <path d="M684 178 C692 184 702 188 712 189" fill="none" stroke="#000000" stroke-width="2" opacity=".6"/>
    <path d="M676 165 C700 165 717 173 723 183" fill="none" stroke="var(--c2)" stroke-width="1.8" opacity=".7"/>

    <!-- мелкие воздуховоды на понтоне и заклёпки по кромке пола -->
    <g stroke="#05070a" stroke-width="1.3" opacity=".45" stroke-linecap="round">
      <path d="M698 176 L692 193"/><path d="M706 179 L700 195"/><path d="M714 182 L708 197"/>
    </g>
    <g stroke="rgba(255,255,255,.16)" stroke-width=".6" stroke-linecap="round">
      <path d="M699 176 L693 192"/><path d="M707 179 L701 195"/>
    </g>
    <g fill="rgba(255,255,255,.13)">
      <circle cx="392" cy="229" r=".8"/><circle cx="452" cy="228" r=".8"/><circle cx="512" cy="228" r=".8"/>
      <circle cx="572" cy="227" r=".8"/><circle cx="632" cy="226" r=".8"/><circle cx="692" cy="226" r=".8"/>
      <circle cx="752" cy="225" r=".8"/><circle cx="812" cy="224" r=".8"/><circle cx="872" cy="223" r=".8"/>
    </g>

    <!-- лючок заправочной горловины и быстросъёмные крепления -->
    <circle cx="690" cy="157" r="5.2" fill="none" stroke="#000000" stroke-width="1" opacity=".3"/>
    <circle cx="690" cy="157" r="5.2" fill="none" stroke="rgba(255,255,255,.12)" stroke-width=".5"/>
    <path d="M686 154.4 A 5.2 5.2 0 0 1 694 154.4" fill="none" stroke="rgba(255,255,255,.14)" stroke-width=".8"/>
    <circle cx="690" cy="157" r="1.4" fill="#05070a" opacity=".5"/>
    <circle cx="602" cy="152" r="1.1" fill="none" stroke="#000000" stroke-width=".7" opacity=".35"/>
    <circle cx="610" cy="170" r="1.1" fill="none" stroke="#000000" stroke-width=".7" opacity=".35"/>
    <circle cx="618" cy="188" r="1.1" fill="none" stroke="#000000" stroke-width=".7" opacity=".3"/>

    <!-- технологический люк на носу -->
    <path d="M884 194 C902 191 922 189 940 190 L941 205 C922 204 903 206 886 209 Z"
      fill="none" stroke="#000000" stroke-width=".9" opacity=".22"/>
    <path d="M884 193.2 C902 190.2 922 188.2 940 189.2" fill="none" stroke="rgba(255,255,255,.1)" stroke-width=".5"/>

    <text x="520" y="207" class="car-num" fill="${numShadow}" opacity=".55" text-anchor="middle">${num}</text>
    <text x="519.4" y="205.6" class="car-num" fill="${ink}" text-anchor="middle">${num}</text>

    <!-- поворотные лопатки перед понтоном -->
    <g fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".7">
      <path d="M744 176 C756 186 764 199 766 214 L758 215 C756 200 750 188 738 179 Z"/>
      <path d="M760 172 C772 183 780 197 782 214 L774 215 C772 199 766 187 754 177 Z"/>
      <path d="M776 169 C788 180 796 194 798 212 L791 213 C789 197 783 185 771 173 Z"/>
    </g>
    <path d="M760 172 C772 183 780 197 782 214" fill="none" stroke="var(--c2)" stroke-width="1" opacity=".3"/>
    <path d="M744 176 C756 186 764 199 766 214" fill="none" stroke="#ffffff" stroke-width=".7" opacity=".14"/>

    <!-- кокпит, гонщик и halo -->
    <path d="M570 126 C596 116 636 117 672 128 L666 140 C632 130 600 130 578 136 Z" fill="#04060a"/>
    <path d="M584 133 C602 127 626 127 648 133 L644 141 C624 136 604 136 590 141 Z" fill="#0b0f14" stroke="rgba(255,255,255,.07)" stroke-width=".7"/>
    <path d="M588 122 C600 116 620 115 636 119 L634 128 C618 124 602 125 591 131 Z" fill="#090c10"/>
    <path d="M578 136 C598 131 626 131 648 136" fill="none" stroke="${mixHex(c1, "#ffffff", .2)}" stroke-width="1.6" opacity=".5"/>

    <!-- пустой кокпит: подголовник, сиденье и руль -->
    <path d="M588 124 C606 118 630 118 650 124 L648 139 C628 133 606 133 588 139 Z" fill="#05070a"/>
    <path d="M592 126 C608 121 630 121 646 126 L645 134 C628 129 608 129 592 134 Z" fill="#0a0d12" opacity=".9"/>
    <path d="M646 121 C655 115 668 115 676 120 L674 137 C666 132 654 132 646 137 Z" fill="#12161b" stroke="rgba(255,255,255,.06)" stroke-width=".7"/>
    <path d="M648 122 C656 117 666 117 673 121" fill="none" stroke="rgba(255,255,255,.12)" stroke-width=".8"/>
    <path d="M650 129 C658 126 668 126 672 129" fill="none" stroke="#000000" stroke-width="1" opacity=".4"/>
    <path d="M594 129 C598 125.5 604 125.5 608 129" fill="none" stroke="#0b0e13" stroke-width="3" stroke-linecap="round"/>
    <path d="M595 128.6 C599 125.6 604 125.6 607 128.6" fill="none" stroke="rgba(255,255,255,.1)" stroke-width=".7"/>
    <circle cx="601" cy="130" r="2.4" fill="#080b0f"/>
    <path d="M589 138 C604 133 630 133 646 138" fill="none" stroke="${mixHex(c1, "#ffffff", .2)}" stroke-width="1.4" opacity=".46"/>
    <path d="M648 138 C660 134 670 134 676 137" fill="none" stroke="rgba(255,255,255,.14)" stroke-width=".8"/>

    <!-- halo: объёмная труба -->
    <path d="M568 130 C580 98 632 88 678 102 C692 107 702 117 708 129" fill="none" stroke="#04060a" stroke-width="9" stroke-linecap="round"/>
    <path d="M568 130 C580 98 632 88 678 102 C692 107 702 117 708 129" fill="none" stroke="url(#${uid}-halo)" stroke-width="7" stroke-linecap="round"/>
    <path d="M570 128 C582 99 632 90 676 103" fill="none" stroke="#ffffff" stroke-width="1.5" opacity=".17" stroke-linecap="round"/>
    <path d="M568 130 C580 98 632 88 678 102" fill="none" stroke="var(--c2)" stroke-width=".9" opacity=".2" stroke-linecap="round"/>
    <path d="M646 96 L650 122" stroke="#04060a" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M647 98 L649 118" stroke="url(#${uid}-halo)" stroke-width="4.6" stroke-linecap="round"/>
    <path d="M647 98 L648 114" stroke="rgba(255,255,255,.22)" stroke-width=".9"/>

    <!-- зеркала -->
    <path d="M696 139 L688 142" stroke="#0b0e12" stroke-width="2.4"/>
    <path d="M700 136 C706 133 715 133 721 136 L719 143 C712 140 705 140 700 142 Z" fill="url(#${uid}-mirror)" stroke="${c1}" stroke-width=".9"/>
    <path d="M702 137 C707 135.5 713 135.5 718 137" fill="none" stroke="#ffffff" stroke-width=".7" opacity=".4"/>

    <!-- воздухозаборник, T-камера, антенна -->
    <ellipse cx="516" cy="90" rx="17" ry="7.5" fill="#04060a" transform="rotate(-14 516 90)"/>
    <ellipse cx="517.5" cy="90" rx="11.5" ry="4.2" fill="#000000" transform="rotate(-14 517 90)"/>
    <path d="M502 88 C509 83 520 83 529 86" fill="none" stroke="var(--c2)" stroke-width="1.4" opacity=".65"/>
    <path d="M505 86 C511 83 519 83 526 85" fill="none" stroke="#ffffff" stroke-width=".8" opacity=".28"/>
    <path d="M529 84 C548 86 574 94 600 104" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="1.2"/>
    <g stroke="#05070a" stroke-width="1.2" opacity=".4" stroke-linecap="round">
      <path d="M454 108 L446 120"/><path d="M466 111 L458 123"/><path d="M478 114 L470 126"/>
    </g>
    <path d="M524 78 L524 70" stroke="#0a0c10" stroke-width="2"/>
    <path d="M512 68 L536 68" stroke="#0b0e12" stroke-width="3" stroke-linecap="round"/>
    <rect x="508" y="64" width="9" height="6" rx="2" fill="#0a0d12" stroke="#39414c" stroke-width=".6"/>
    <rect x="531" y="64" width="9" height="6" rx="2" fill="#0a0d12" stroke="#39414c" stroke-width=".6"/>
    <path d="M511 65.5 L514 65.5" stroke="#ffffff" stroke-width=".5" opacity=".35"/>
    <path d="M500 82 L486 69" stroke="#0b0e12" stroke-width="1.3"/>
    <circle cx="486" cy="69" r="1.2" fill="#0a0c10"/>

    <!-- датчики и камеры на носу -->
    <path d="M924 190 L922 184 M936 190 L938 184" stroke="#0a0c10" stroke-width="1.5"/>
    <path d="M919 183 C925 181 934 181 941 183 L940 189 C934 187 927 187 920 189 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".6"/>
    <circle cx="930" cy="185" r="1.2" fill="var(--c2)" opacity=".8"/>
    <path d="M858 172 L857 167 M866 172 L867 167" stroke="#0a0c10" stroke-width="1.4"/>
    <path d="M854 166 C858 165 864 165 868 166 L867 171 C863 170 859 170 855 171 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".6"/>
    <circle cx="861" cy="168" r="1" fill="var(--c2)" opacity=".75"/>

    <!-- переднее антикрыло: четыре элемента и торцевая пластина -->
    <g class="car-front-wing">
      <path d="M944 205 L938 218 M978 207 L972 219" stroke="#0b0e12" stroke-width="4" stroke-linecap="round"/>
      <path d="M898 233 C956 227 1020 225 1072 227 L1074 232 C1020 230 958 232 900 238 Z" fill="url(#${uid}-floor)" stroke="#05070a" stroke-width=".8"/>
      <path d="M900 226 C958 220 1022 218 1074 220 L1076 226 C1022 224 960 226 902 232 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".8"/>
      <path d="M900 226 C958 220 1022 218 1074 220 L1076 226 C1022 224 960 226 902 232 Z" fill="url(#${uid}-weave)" opacity=".5"/>
      <path d="M902 226 C960 220 1022 218 1074 220" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1"/>
      <path d="M908 216 C962 211 1020 209 1070 211 L1072 217 C1020 215 964 217 910 222 Z" fill="url(#${uid}-body)" stroke="url(#${uid}-edge)" stroke-width=".9"/>
      <path d="M908 216 C962 211 1020 209 1070 211" fill="none" stroke="#ffffff" stroke-width="1.2" opacity=".34"/>
      <path d="M916 208 C966 204 1018 202 1062 205 L1064 210 C1018 207 968 209 918 213 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".7"/>
      <path d="M916 208 C966 204 1018 202 1062 205" fill="none" stroke="var(--c2)" stroke-width="1" opacity=".45"/>
      <g fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".6">
        <path d="M930 212 L932 227 L936 227 L934 211 Z"/>
        <path d="M954 210 L956 226 L960 226 L958 209 Z"/>
        <path d="M978 209 L980 225 L984 225 L982 208 Z"/>
      </g>
      <path d="M1048 203 C1064 200 1077 203 1080 211 L1082 229 C1082 235 1078 238 1072 238 L1056 238 C1051 238 1048 235 1048 230 Z" fill="url(#${uid}-body)" stroke="url(#${uid}-edge)" stroke-width="1"/>
      <path d="M1051 206 C1064 203 1075 205 1079 211" fill="none" stroke="var(--c2)" stroke-width="1.4" opacity=".7"/>
      <rect x="1055" y="210" width="16" height="20" rx="3" fill="#0b0e12" opacity=".5"/>
      <g stroke="#0b0e12" stroke-width="1" opacity=".65">
        <path d="M1058 211 L1058 229"/><path d="M1063 211 L1063 229"/><path d="M1068 211 L1068 229"/>
      </g>
      <path d="M1080 230 L1086 231 L1086 236 L1074 238 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".6"/>
      <path d="M788 216 C800 209 816 208 828 214 L824 220 C812 215 800 216 792 221 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".7"/>
      <path d="M794 214 C804 210 816 210 824 214" fill="none" stroke="var(--c2)" stroke-width="1" opacity=".5"/>
      <path d="M900 233 C958 227 1020 225 1072 227" fill="none" stroke="#000000" stroke-width="1.4" opacity=".6"/>
    </g>

    <!-- жабры на понтоне, рёбра диффузора и воздуховод тормозов -->
    <g stroke="#05070a" stroke-linecap="round" fill="none">
      <path d="M610 169 L606 178" stroke-width="1.1" opacity=".4"/>
      <path d="M623 167 L619 176" stroke-width="1.1" opacity=".4"/>
      <path d="M636 165 L632 174" stroke-width="1.1" opacity=".38"/>
      <path d="M649 163 L645 172" stroke-width="1.1" opacity=".36"/>
      <path d="M272 214 L276 231" stroke-width=".9" opacity=".35"/>
      <path d="M284 213 L288 231" stroke-width=".9" opacity=".35"/>
      <path d="M296 212 L300 231" stroke-width=".9" opacity=".35"/>
      <path d="M908 222 C960 216 1019 214 1070 216" stroke-width=".8" opacity=".28"/>
      <path d="M914 212.5 C964 208 1020 206 1064 208" stroke-width=".7" opacity=".22"/>
      <path d="M892 189.8 C908 187.2 924 186.2 936 187.2" stroke-width="1.6" opacity=".5"/>
    </g>
    <g stroke="rgba(255,255,255,.09)" stroke-width=".5" stroke-linecap="round" fill="none">
      <path d="M611 170.4 L607 177"/>
      <path d="M624 168.4 L620 175"/>
      <path d="M637 166.4 L633 173"/>
      <path d="M915 208.5 C964 204.4 1019 202.6 1062 204.4"/>
    </g>
    <path d="M272 186 C281 180 291 180 299 185 L299 199 C291 195 281 196 273 201 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".7"/>
    <path d="M275 188 C282 183.6 290 183.6 296 187" fill="none" stroke="rgba(255,255,255,.1)" stroke-width=".6"/>
    <path d="M277 193 L294 193 M277 197 L294 197" stroke="#000000" stroke-width="1" opacity=".45"/>

    <!-- торцевые плашки и регулировки переднего крыла -->
    <g stroke="#05070a" stroke-width="1" opacity=".5">
      <path d="M1060 211 L1060 229"/><path d="M1065 211 L1065 229"/><path d="M1070 211 L1070 229"/>
    </g>
    <circle cx="1077" cy="215" r="1.6" fill="none" stroke="#05070a" stroke-width=".7" opacity=".5"/>
    <path d="M1060 210.4 L1070 210.2" stroke="rgba(255,255,255,.12)" stroke-width=".5"/>

    <!-- выхлоп и дождевой фонарь -->
    <path d="M300 182 C296 183 293 185 292 188" fill="none" stroke="#2a2f36" stroke-width="3" opacity=".45"/>
    <circle cx="298" cy="186" r="5.4" fill="#0a0d11" stroke="#3a424d" stroke-width="1"/>
    <circle cx="298" cy="186" r="3.4" fill="#020304"/>
    <circle cx="298" cy="186" r="1.4" fill="#1a1d22"/>
    <ellipse cx="289.5" cy="201" rx="14" ry="9" fill="#ff2d2d" opacity=".12"/>
    <rect x="286" y="196" width="7" height="10" rx="2.5" fill="#ff3b3b" opacity=".95"/>
    <rect x="288.4" y="198" width="2.2" height="6" rx="1" fill="#ffd6d6" opacity=".75"/>

    <!-- колёса -->
    ${wheelSVG(210, 178, uid)}
    ${wheelSVG(860, 178, uid)}
  </svg>`;
}

/* ---------- 5. РАЗМЕТКА СЛАЙДОВ ---------- */
function placeLabel(n) {
  return `${n}-е место`;
}

function ageText(n) {
  const mod10 = n % 10, mod100 = n % 100;
  const word = mod10 === 1 && mod100 !== 11 ? "год"
    : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? "года"
    : "лет";
  return `${n} ${word}`;
}

function driverCard(d, t) {
  return `
  <article class="driver${d.champ ? " is-champ" : ""}" data-team="${t.id}" data-n="${d.n}"
    role="button" tabindex="0" aria-haspopup="dialog"
    aria-label="Открыть профиль: ${d.name}">
    <div class="driver-ghost" aria-hidden="true">${d.n}</div>
    <div class="driver-body">
      <div class="driver-head">
        <h3>${d.name} ${flagIcon(d.flag, true)}</h3>
        <span class="driver-pts"><b>${d.pts}</b><small>очк.</small></span>
      </div>
      <p class="driver-meta">${ageText(d.age)} · ${d.country}${d.titles ? " · " + d.titles : ""}</p>
      <p class="driver-note">${d.note}</p>
      <span class="driver-more" aria-hidden="true">Профиль <i>→</i></span>
    </div>
  </article>`;
}

/* Склонение слова «очко» для подписей: 1 очко, 2 очка, 5 очков. */
function pointsWord(n) {
  const d = n % 10, h = n % 100;
  if (d === 1 && h !== 11) return "очко";
  if (d >= 2 && d <= 4 && (h < 12 || h > 14)) return "очка";
  return "очков";
}

function teamSlide(t) {
  const photo = TEAM_PHOTOS[t.id];
  return `
  <section class="slide team-slide${photo ? " has-photo" : ""}" id="${t.id}" data-label="${t.name} · ${t.pos} место"
    style="--c1:${t.colors.c1};--c2:${t.colors.c2};--c3:${t.colors.c3};--ink:${t.colors.ink};--glow:${t.colors.glow}">
    ${photo ? `<div class="team-photo" aria-hidden="true"><img src="${photo}" alt="" loading="lazy" decoding="async"></div>` : ""}
    <div class="slide-inner">
      <div class="team-top">
        <div class="team-id">
          <p class="eyebrow"><span class="eyebrow-dot"></span>${t.pos} место · ${t.points} ${pointsWord(t.points)}</p>
          <h1 class="team-name">${t.name}</h1>
          <p class="team-full">${t.full}</p>
          <p class="team-blurb">${t.blurb}</p>
        </div>
        <aside class="team-badge" aria-label="Результат команды">
          <span class="badge-pos">P${t.pos}</span>
          <span class="badge-points"><b>${t.points}</b><small>${pointsWord(t.points)}</small></span>
          <span class="badge-title">${t.titlesShort}</span>
        </aside>
      </div>

      <div class="team-mid">
        <div class="watermark" aria-hidden="true">${t.code}</div>
        <div class="car-stage">
          ${photo ? "" : `
          <div class="spotlights" aria-hidden="true">
            <i class="spot-beam spot-beam--left"></i>
            <i class="spot-beam spot-beam--right"></i>
            <i class="spot-flash"></i>
          </div>
          <div class="car-wrap">${carSVG(t)}</div>
          <div class="stage-ground" aria-hidden="true"></div>`}
        </div>
      </div>

      <div class="team-bottom">
        <dl class="specs">
          <div><dt>База</dt><dd>${t.base}</dd></div>
          <div><dt>Руководитель</dt><dd>${t.principal}</dd></div>
          <div><dt>Шасси</dt><dd>${t.chassis}</dd></div>
          <div><dt>Двигатель</dt><dd>${t.pu}</dd></div>
        </dl>
        <div class="drivers">${t.drivers.map(d => driverCard(d, t)).join("")}</div>
      </div>
    </div>
    ${photo ? `<p class="photo-credit">${PHOTO_CREDIT}</p>` : ""}
  </section>`;
}

function introSlide() {
  return `
  <section class="slide intro-slide" id="intro" data-label="Сезон-2026"
    style="--c1:#ff1e3c;--c2:#f6f8fc;--c3:#160407;--ink:#ffffff;--glow:255, 30, 60">
    <div class="slide-inner intro-grid">
      <div class="intro-copy">
        <p class="eyebrow"><span class="eyebrow-dot"></span>77-й чемпионат мира · сезон-2026</p>
        <h1 class="intro-title"><span>ФОРМУЛА</span><span class="intro-one">1<i>2026</i></span></h1>
        <p class="intro-lead">Новая эра: 11 команд, гибрид 50/50, активная аэродинамика и первый титул Кими Антонелли.</p>
        <div class="intro-stats">
          <div><b>11</b><span>команд</span></div>
          <div><b>23</b><span>гонки</span></div>
          <div><b>22</b><span>гонщика</span></div>
          <div><b>1000+</b><span>лошадиных сил</span></div>
        </div>
        <button class="cta" type="button" data-goto="2">Смотреть команды
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </button>
      </div>
      <div class="intro-visual">
        <div class="car-stage intro-stage intro-stage--photo">
          <img class="intro-photo" src="img/intro.jpg" alt="Болид Mercedes W17 на Гран-при Китая 2026" decoding="async">
        </div>
        <p class="intro-hint">Листайте колесом, свайпом или стрелками · ${PHOTO_CREDIT}</p>
      </div>
    </div>
  </section>`;
}

function rulesSlide() {
  return `
  <section class="slide rules-slide" id="rules" data-label="Регламент 2026"
    style="--c1:#ff1e3c;--c2:#f6f8fc;--c3:#160407;--ink:#ffffff;--glow:255, 30, 60">
    <div class="slide-inner">
      <div class="rules-head">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Регламент</p>
        <h1 class="section-title">Что нового в 2026</h1>
        <p class="section-sub">Самый большой набор изменений за десятилетие: новые двигатели, аэродинамика и даже новая команда.</p>
      </div>
      <div class="rules-grid">
        ${RULES.map(r => `
          <article class="rule-card">
            <span class="rule-icon">${ICONS[r.icon]}</span>
            <h3>${r.title}</h3>
            <p>${r.text}</p>
          </article>`).join("")}
      </div>
      <div class="rules-note">
        <b>11 команд на старте:</b> Cadillac — новичок, Audi пришла на место Sauber, Ford вернулся как поставщик моторов, а Honda теперь работает с Aston Martin.
      </div>
    </div>
  </section>`;
}

/* ---------- 5.1 КАЛЕНДАРЬ И ТРАССЫ ---------- */
/* Контуры трасс лежат в tracks.js. Если файл не загрузился, карточки
   останутся без схемы, но слайд продолжит работать. */
const MAPS = typeof TRACK_MAPS !== "undefined" ? TRACK_MAPS : {};

function trackSVG(map, extra = "") {
  if (!map) return "";
  const vb = String(map.vb).split(" ").map(Number);
  const size = vb[2] || 500;
  const start = /^M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/.exec(map.d);
  const dot = start
    ? `<circle class="track-start" cx="${start[1]}" cy="${start[2]}" r="${(size * 0.017).toFixed(1)}" />`
    : "";
  return `<svg class="track-svg${extra ? " " + extra : ""}" viewBox="${map.vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <path class="track-halo" d="${map.d}" />
    <path class="track-line" d="${map.d}" />
    ${dot}
  </svg>`;
}

function tyreChips(r) {
  return r.tyres.map((c, i) => {
    const k = ["H", "M", "S"][i];
    return `<span class="tyre-chip" style="--tyre:${TYRE_COLORS[k]}"><b>${k}</b>${c}</span>`;
  }).join("");
}

/* шкала жёсткости: C1 — самый жёсткий, C5 — самый мягкий.
   Подсвечиваем три состава, выбранных на этот уик-энд. */
function tyreScale(r) {
  return ["C1", "C2", "C3", "C4", "C5"].map(c => {
    const i = r.tyres.indexOf(c);
    const on = i !== -1;
    const k = on ? ["H", "M", "S"][i] : null;
    return `<span class="rm-scale-cell${on ? " is-on" : ""}"${on ? ` style="--tyre:${TYRE_COLORS[k]}"` : ""}>${c}</span>`;
  }).join("");
}

function raceCard(r) {
  const badges = [
    r.sprint ? `<span class="race-badge is-sprint" title="Этап со спринтом">S</span>` : "",
    r.saturday ? `<span class="race-badge is-sat" title="Гонка в субботу">СБ</span>` : ""
  ].join("");
  return `
  <button class="race-card" type="button" data-race="${r.id}" aria-haspopup="dialog"
    aria-label="Этап ${r.round}: ${r.gp}, ${r.city}. Открыть подробности">
    <span class="race-top">
      <span class="race-round">${String(r.round).padStart(2, "0")}</span>
      <span class="race-badges">${badges}<span class="race-flag" aria-hidden="true">${r.flag}</span></span>
    </span>
    <span class="race-map">${trackSVG(MAPS[r.id])}</span>
    <span class="race-name">${r.city}</span>
    <span class="race-meta">${r.laps} кр · ${r.tyres[0]}–${r.tyres[2]}</span>
  </button>`;
}

function raceLegend() {
  return `
  <aside class="race-card race-legend" aria-label="Обозначения на карточках">
    <span class="legend-top"><b>C1–C5</b><span>шины Pirelli 2026</span></span>
    <span class="legend-tyres" aria-hidden="true">
      <i style="--tyre:${TYRE_COLORS.H}">H</i>
      <i style="--tyre:${TYRE_COLORS.M}">M</i>
      <i style="--tyre:${TYRE_COLORS.S}">S</i>
    </span>
    <span class="race-meta">S — спринт<br />СБ — суббота</span>
  </aside>`;
}

function calendarSlide() {
  return `
  <section class="slide calendar-slide" id="calendar" data-label="Календарь и трассы"
    style="--c1:#ff1e3c;--c2:#ffd9df;--c3:#1a0408;--ink:#ffffff;--glow:255, 30, 60">
    <div class="slide-inner">
      <div class="calendar-head">
        <div>
          <p class="eyebrow"><span class="eyebrow-dot"></span>Календарь</p>
          <h1 class="section-title">23 этапа · 23 трассы</h1>
        </div>
        <p class="section-sub">Весь сезон-2026: схема, город, число кругов и шины. Нажмите на карточку — откроется полная информация об этапе.</p>
      </div>
      <div class="calendar-grid">
        ${RACES.map(raceCard).join("")}
        ${raceLegend()}
      </div>
    </div>
  </section>`;
}

function standingsSlide() {
  const max = 736;
  const teamById = Object.fromEntries(TEAMS.map(t => [t.id, t]));
  const teamsSorted = [...TEAMS].sort((a, b) => b.points - a.points);
  return `
  <section class="slide standings-slide" id="standings" data-label="Итоги сезона"
    style="--c1:#f4c542;--c2:#ffe9a3;--c3:#161003;--ink:#ffffff;--glow:244, 197, 66">
    <div class="slide-inner">
      <div class="rules-head">
        <p class="eyebrow"><span class="eyebrow-dot"></span>Сезон завершён · 23 из 23 этапов</p>
        <h1 class="section-title">Итоги сезона</h1>
        <p class="section-sub">Антонелли — чемпион мира с 10 победами. Mercedes выиграла Кубок конструкторов, Ferrari — вторая, а Red Bull опередила McLaren всего на одно очко в борьбе за третье место.</p>
      </div>

      <div class="standings-grid">
        <section class="table-block">
          <h2><span>Личный зачёт</span><small>топ-10</small></h2>
          <ol class="d-table">
            ${DRIVER_STANDINGS.map(d => {
              const t = teamById[d.team];
              return `<li class="${d.champ ? "is-champ" : ""}">
                <span class="pos">${d.pos}</span>
                <span class="who">${flagIcon(d.flag)}${d.name}</span>
                <span class="team-dot" style="--dot:${t.colors.c1}"></span>
                <span class="pts">${d.pts}</span>
              </li>`;
            }).join("")}
          </ol>
        </section>

        <section class="table-block">
          <h2><span>Кубок конструкторов</span><small>все 11</small></h2>
          <ol class="c-table">
            ${teamsSorted.map((t, i) => `
              <li class="${i === 0 ? "is-champ" : ""}">
                <span class="pos">${i + 1}</span>
                <span class="who"><i class="team-dot" style="--dot:${t.colors.c1}"></i>${t.name}</span>
                <span class="bar"><i style="width:${Math.max(2, Math.round(t.points / max * 100))}%;--bar:${t.colors.c1}"></i></span>
                <span class="pts">${t.points}</span>
              </li>`).join("")}
          </ol>
        </section>
      </div>

      <div class="next-race">
        <span class="next-race-label">Последний этап</span>
        <b>Абу-Даби</b>
        <span>6 декабря</span>
        <span class="next-race-note">Победа Ферстаппена; Антонелли — 3-й и чемпион мира. Данные: formula1.com · обновлено 13 декабря 2026</span>
      </div>
    </div>
  </section>`;
}

/* ---------- 6. СБОРКА ---------- */
const track = document.getElementById("track");
track.innerHTML = introSlide() + rulesSlide() + TEAMS.map(teamSlide).join("") + calendarSlide() + standingsSlide();

const slides = [...track.children];
const meta = slides.map(s => ({
  id: s.id,
  label: s.dataset.label,
  c1: s.style.getPropertyValue("--c1").trim(),
  c2: s.style.getPropertyValue("--c2").trim(),
  c3: s.style.getPropertyValue("--c3").trim(),
  ink: s.style.getPropertyValue("--ink").trim(),
  glow: s.style.getPropertyValue("--glow").trim()
}));

const dotsBox = document.getElementById("dots");
dotsBox.innerHTML = slides.map((s, i) =>
  `<button type="button" class="dot" data-i="${i}" aria-label="${s.dataset.label}" title="${s.dataset.label}"></button>`
).join("");
const dots = [...dotsBox.children];

const els = {
  prev: document.getElementById("prev"),
  next: document.getElementById("next"),
  brand: document.getElementById("brand"),
  counter: document.getElementById("counter"),
  topLabel: document.getElementById("topLabel"),
  progressFill: document.getElementById("progressFill"),
  progressWheel: document.getElementById("progressWheel")
};

let index = 0;

els.progressWheel.addEventListener("animationend", () => {
  els.progressWheel.classList.remove("is-spin-next", "is-spin-prev");
});

/* ---------- 7. ПЕРЕКЛЮЧЕНИЕ ---------- */
function go(n, opts = {}) {
  n = Math.max(0, Math.min(slides.length - 1, n));
  if (n === index && !opts.force) return;

  const dir = n > index ? "next" : "prev";
  document.body.dataset.dir = dir;
  index = n;

  if (opts.instant) track.style.transition = "none";
  track.style.transform = `translateX(${-index * 100}%)`;
  if (opts.instant) {
    void track.offsetWidth;
    requestAnimationFrame(() => { track.style.transition = ""; });
  }

  update();

  els.progressWheel.classList.remove("is-spin-next", "is-spin-prev");
  if (!opts.instant) {
    void els.progressWheel.offsetWidth;
    els.progressWheel.classList.add(dir === "next" ? "is-spin-next" : "is-spin-prev");
  }

  if (history.replaceState && location.protocol !== "file:") {
    try { history.replaceState(null, "", "#" + meta[index].id); } catch (e) { /* file:// и старые браузеры */ }
  }
}

function update() {
  slides.forEach((s, i) => {
    s.classList.toggle("is-active", i === index);
    s.setAttribute("aria-hidden", i === index ? "false" : "true");
    if (i === index) s.scrollTop = 0;
  });

  const m = meta[index];
  const root = document.documentElement.style;
  root.setProperty("--c1", m.c1);
  root.setProperty("--c2", m.c2);
  root.setProperty("--c3", m.c3);
  root.setProperty("--glow", m.glow);

  els.topLabel.textContent = m.label;
  els.counter.textContent = `${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

  const p = slides.length > 1 ? (index / (slides.length - 1)) * 100 : 0;
  els.progressFill.style.width = p + "%";
  els.progressWheel.style.left = p + "%";

  dots.forEach((d, i) => {
    d.classList.toggle("is-active", i === index);
    d.setAttribute("aria-current", i === index ? "true" : "false");
  });

  els.prev.disabled = index === 0;
  els.next.disabled = index === slides.length - 1;
}

/* ---------- 8. ПРОФИЛЬ ГОНЩИКА ---------- */
const TEAM_BY_ID = Object.fromEntries(TEAMS.map(t => [t.id, t]));
const modal = document.getElementById("driverModal");
const modalBody = document.getElementById("driverModalBody");
let lastFocus = null;

function rankOf(teamId, n) {
  return DRIVER_RANK.get(`${teamId}:${n}`) || "—";
}

function openDriver(teamId, n) {
  const team = TEAM_BY_ID[teamId];
  if (!team) return;
  const driver = team.drivers.find(d => d.n === n);
  if (!driver) return;

  const mate = team.drivers.find(d => d.n !== n);
  const rank = rankOf(team.id, driver.n);
  const total = driver.pts + (mate ? mate.pts : 0);
  const share = total ? Math.round(driver.pts / total * 100) : 50;
  const strengths = (driver.strengths || []).map(s => `<span class="dm-tag">${s}</span>`).join("");

  modalBody.innerHTML = `
    <div class="dm-shell">
      <button class="dm-close" type="button" data-close aria-label="Закрыть профиль">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>

      <header class="dm-head">
        <div class="dm-num" aria-hidden="true">${driver.n}</div>
        <div class="dm-id">
          <p class="dm-team"><i class="team-dot" style="--dot:${team.colors.c1}"></i>${team.name}<span>·</span>${placeLabel(team.pos)} в Кубке конструкторов</p>
          <h2 class="dm-title" id="dmTitle">${driver.name} ${flagIcon(driver.flag, true)}</h2>
          <p class="dm-meta">${ageText(driver.age)} · ${driver.country} · №${driver.n}</p>
        </div>
        <div class="dm-score">
          <b>${driver.pts}</b>
          <span>очков</span>
          <small>${placeLabel(rank)}</small>
        </div>
      </header>

      <div class="dm-body">
        <section class="dm-about">
          <p class="dm-label">Профиль</p>
          <p class="dm-profile">${driver.profile || driver.note}</p>
          <div class="dm-tags" aria-label="Сильные стороны">${strengths}</div>
        </section>

        <aside class="dm-facts" aria-label="Карьера и достижения">
          <p class="dm-label">Карьера</p>
          <dl>
            <div><dt>Дебют в F1</dt><dd>${driver.debut || "—"}</dd></div>
            <div><dt>Команды</dt><dd>${driver.former || "—"}</dd></div>
            <div><dt>Главное</dt><dd>${driver.highlight || driver.titles || "—"}</dd></div>
            <div><dt>Сезон-2026</dt><dd>${driver.note}</dd></div>
          </dl>
        </aside>
      </div>

      ${mate ? `
      <footer class="dm-foot">
        <div class="dm-mate">
          <p class="dm-label">Очки напарников</p>
          <div class="dm-mate-row"><b>${driver.name}</b><span>${driver.pts}</span></div>
          <div class="dm-compare" aria-hidden="true"><i style="width:${share}%"></i></div>
          <div class="dm-mate-row"><b>${mate.name}</b><span>${mate.pts}</span></div>
        </div>
        <p class="dm-foot-note">${team.name} · сезон-2026<br />сезон завершён · 23 из 23 этапов</p>
      </footer>` : ""}
    </div>`;

  modal.style.setProperty("--m1", team.colors.c1);
  modal.style.setProperty("--m2", team.colors.c2);
  modal.style.setProperty("--mglow", team.colors.glow);
  modal.style.setProperty("--mink", team.colors.ink);

  lastFocus = document.activeElement;
  if (typeof modal.showModal === "function") modal.showModal();
  else modal.setAttribute("open", "");
  const closeBtn = modal.querySelector(".dm-close");
  if (closeBtn) closeBtn.focus();
  bodyNoScroll(true);
}

function closeDriver() {
  if (typeof modal.close === "function" && modal.open) modal.close();
  else modal.removeAttribute("open");
  bodyNoScroll(false);
}

function bodyNoScroll(on) {
  document.body.classList.toggle("modal-open", on);
}

modalBody.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) closeDriver();
});

modal.addEventListener("click", e => {
  if (e.target === modal) closeDriver();
});

modal.addEventListener("close", () => {
  bodyNoScroll(false);
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  lastFocus = null;
});

track.addEventListener("click", e => {
  const card = e.target.closest(".driver[data-team]");
  if (card) openDriver(card.dataset.team, +card.dataset.n);
});

track.addEventListener("keydown", e => {
  const card = e.target.closest(".driver[data-team]");
  if (!card || (e.key !== "Enter" && e.key !== " ")) return;
  e.preventDefault();
  e.stopPropagation();
  openDriver(card.dataset.team, +card.dataset.n);
});

/* ---------- 8.1 ИНФОРМАЦИЯ ОБ ЭТАПЕ ---------- */
const raceModal = document.getElementById("raceModal");
const raceModalBody = document.getElementById("raceModalBody");
let lastRaceFocus = null;

function openRace(id, trigger) {
  const r = RACES.find(x => x.id === id);
  if (!r) return;
  const map = MAPS[r.id];
  const badges = `
    <span class="rm-badge is-date">${r.date}</span>
    ${r.sprint ? `<span class="rm-badge is-sprint">Спринт</span>` : ""}
    ${r.saturday ? `<span class="rm-badge is-sat">Суббота</span>` : ""}`;

  raceModalBody.innerHTML = `
    <div class="rm-shell">
      <button class="dm-close" type="button" data-close-race aria-label="Закрыть информацию об этапе">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
      </button>

      <figure class="rm-map">
        <span class="rm-round">Этап ${String(r.round).padStart(2, "0")} / 23</span>
        ${trackSVG(map, "is-big")}
        <figcaption>${map ? "Схема трассы" : "Схема недоступна"}</figcaption>
      </figure>

      <div class="rm-info">
        <p class="rm-kicker"><span class="race-flag" aria-hidden="true">${r.flag}</span>${r.country} · ${r.city}</p>
        <h2 class="rm-title" id="rmTitle">${r.gp}</h2>
        <p class="rm-sub">${r.circuit}</p>
        <div class="rm-badges">${badges}</div>

        <dl class="rm-stats">
          <div><dt>Длина круга</dt><dd>${r.km.toFixed(3).replace(".", ",")} км</dd></div>
          <div><dt>Кругов</dt><dd>${r.laps}</dd></div>
          <div><dt>Дистанция</dt><dd>${r.distance.toFixed(1).replace(".", ",")} км</dd></div>
          <div><dt>Поворотов</dt><dd>${r.corners}</dd></div>
          <div class="is-wide"><dt>Рекорд круга</dt><dd>${r.record}</dd></div>
        </dl>

        <div class="rm-tyres">
          <div class="rm-tyres-head">
            <p class="rm-label">Шины Pirelli</p>
            <p class="rm-tyre-tag">3 состава · C1–C5</p>
          </div>
          <div class="rm-tyre-row">${tyreChips(r)}</div>

          <ul class="rm-tyre-legend">
            <li>
              <span class="rm-tyre-key" style="--tyre:${TYRE_COLORS.H}" aria-hidden="true">H</span>
              <span class="rm-tyre-text"><b>Hard</b><span>жёсткий, самый выносливый</span></span>
            </li>
            <li>
              <span class="rm-tyre-key" style="--tyre:${TYRE_COLORS.M}" aria-hidden="true">M</span>
              <span class="rm-tyre-text"><b>Medium</b><span>средний, универсальный</span></span>
            </li>
            <li>
              <span class="rm-tyre-key" style="--tyre:${TYRE_COLORS.S}" aria-hidden="true">S</span>
              <span class="rm-tyre-text"><b>Soft</b><span>мягкий, самый быстрый</span></span>
            </li>
          </ul>

          <div class="rm-tyre-scale" aria-hidden="true">
            <span class="rm-scale-edge">жёстче</span>
            <div class="rm-scale-track">${tyreScale(r)}</div>
            <span class="rm-scale-edge">мягче</span>
          </div>

          <p class="rm-tyre-note">C1 — самый жёсткий состав, C5 — самый мягкий. Мягкие шины быстрее на круге, жёсткие — выносливее.</p>
        </div>

        <p class="rm-note">${r.note}</p>
      </div>

      <p class="rm-foot">Схема: MisterSix2295/f1-circuits-svg (MIT)${r.id === "madring" ? " · Madring — авторская схема" : ""}</p>
    </div>`;

  lastRaceFocus = trigger || document.activeElement;
  if (typeof raceModal.showModal === "function") raceModal.showModal();
  else raceModal.setAttribute("open", "");
  const closeBtn = raceModal.querySelector(".dm-close");
  if (closeBtn) closeBtn.focus();
  bodyNoScroll(true);
}

function closeRace() {
  if (typeof raceModal.close === "function" && raceModal.open) raceModal.close();
  else raceModal.removeAttribute("open");
  bodyNoScroll(false);
}

raceModalBody.addEventListener("click", e => {
  if (e.target.closest("[data-close-race]")) closeRace();
});

raceModal.addEventListener("click", e => {
  if (e.target === raceModal) closeRace();
});

raceModal.addEventListener("close", () => {
  bodyNoScroll(false);
  if (lastRaceFocus && document.contains(lastRaceFocus)) lastRaceFocus.focus();
  lastRaceFocus = null;
});

track.addEventListener("click", e => {
  const card = e.target.closest(".race-card[data-race]");
  if (card) openRace(card.dataset.race, card);
});

/* ---------- 9. УПРАВЛЕНИЕ ---------- */
const nextSlide = () => go(index + 1);
const prevSlide = () => go(index - 1);

els.next.addEventListener("click", nextSlide);
els.prev.addEventListener("click", prevSlide);
els.brand.addEventListener("click", () => go(0));

dotsBox.addEventListener("click", e => {
  const b = e.target.closest(".dot");
  if (b) go(+b.dataset.i);
});

document.addEventListener("click", e => {
  const b = e.target.closest("[data-goto]");
  if (b) go(+b.dataset.goto);
});

/* клавиатура */
document.addEventListener("keydown", e => {
  if (modal.open || raceModal.open) return;
  if (e.target.closest && e.target.closest(".theme-link, .channel-link")) return;
  if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); nextSlide(); }
  else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prevSlide(); }
  else if (e.key === "Home") { e.preventDefault(); go(0); }
  else if (e.key === "End") { e.preventDefault(); go(slides.length - 1); }
  else if (e.key === " " && !e.target.closest("button, [role='button']")) { e.preventDefault(); nextSlide(); }
});

/* колесо мыши / тачпад */
let wheelLock = 0;
document.addEventListener("wheel", e => {
  if (e.ctrlKey || modal.open || raceModal.open) return;

  const slide = slides[index];
  const canScroll = slide.scrollHeight > slide.clientHeight + 4;
  if (canScroll) {
    const atTop = slide.scrollTop <= 0;
    const atBottom = slide.scrollTop + slide.clientHeight >= slide.scrollHeight - 2;
    const down = e.deltaY > 0;
    if ((down && !atBottom) || (!down && !atTop)) return;
  }

  const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  if (Math.abs(delta) < 22) return;
  e.preventDefault();

  const now = Date.now();
  if (now - wheelLock < 700) return;
  wheelLock = now;
  go(index + (delta > 0 ? 1 : -1));
}, { passive: false });

/* свайп */
const stage = document.getElementById("stage");
let touchStart = null;
stage.addEventListener("touchstart", e => {
  const t = e.touches[0];
  touchStart = { x: t.clientX, y: t.clientY, time: Date.now() };
}, { passive: true });

stage.addEventListener("touchend", e => {
  if (!touchStart) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - touchStart.x;
  const dy = t.clientY - touchStart.y;
  const dt = Date.now() - touchStart.time;
  if (dt < 900 && Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
    go(index + (dx < 0 ? 1 : -1));
  }
  touchStart = null;
}, { passive: true });

/* ---------- 10. СТАРТ ---------- */
const startId = decodeURIComponent(location.hash.replace("#", ""));
const startIndex = meta.findIndex(m => m.id === startId);
go(startIndex > 0 ? startIndex : 0, { force: true, instant: true });
