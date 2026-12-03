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
    points: 709,
    pos: 1,
    blurb: "????????????? ? ????? ???: ????????? ??? ??????? ????, ? ???????? ?????? ? ?????. ????????? ????? ?????? ? ? ??????.",
    colors: { c1: "#0fd3c0", c2: "#e6edf3", c3: "#061312", ink: "#052420", glow: "16, 211, 192" },
    drivers: [
      { n: 12, name: "Кими Антонелли", flag: "🇮🇹", country: "Италия", age: 20, pts: 427, titles: "Чемпион мира 2026", champ: true,
        note: "??????? ????-2026. ??????? ?????? ? ?????? ? ? ??????, ????? ???????? ? ??????." },
      { n: 63, name: "Джордж Расселл", flag: "🇬🇧", country: "Великобритания", age: 28, pts: 282, titles: "",
        note: "???? ? ?????? ????? ? ??????, ?????? ? ????????? ? ?????????. ?????? ? ??????????." }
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
    points: 531,
    pos: 2,
    blurb: "Hamilton ? Leclerc ???????? ?????????? ???????. ????? ?????? Ferrari ??????????? ?? ?????? ????? ? ????? ?????????????.",
    colors: { c1: "#ef1a2d", c2: "#ffd84d", c3: "#260407", ink: "#ffffff", glow: "239, 26, 45" },
    drivers: [
      { n: 16, name: "Шарль Леклер", flag: "🇲🇨", country: "Монако", age: 29, pts: 256, titles: "",
        note: "?????? ? ?????, ????? ????????. ?????? ? ??????????, ?????????? ?????." },
      { n: 44, name: "Льюис Хэмилтон", flag: "🇬🇧", country: "Великобритания", age: 41, pts: 275, titles: "7-кратный чемпион",
        note: "?????? ? ?????? ? ?????????, ?????? ?? ???-3 ??????????. ????????? ????? ??????." }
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
    points: 456,
    pos: 3,
    blurb: "?????????? ?????? ? ??????????, ????? ???????? ???????? ????. ??????? ???????? ? ??????, ?? ?? Mercedes ??????.",
    colors: { c1: "#22307a", c2: "#ff2e4d", c3: "#080d24", ink: "#ffd400", glow: "255, 46, 77" },
    drivers: [
      { n: 3, name: "Макс Ферстаппен", flag: "🇳🇱", country: "Нидерланды", age: 29, pts: 316, titles: "4-кратный чемпион",
        note: "?????? ? ??????????. ?????? ? ????????, ?????? ? ???-??????, ????????? ? ??????." },
      { n: 6, name: "Изак Аджар", flag: "🇫🇷", country: "Франция", age: 22, pts: 126, titles: "",
        note: "??????? ???????? ?????: ??????? ? ?????????? ????. ??????? ? ?????? ??????." }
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
    points: 456,
    pos: 4,
    blurb: "????? ??? ?????? ?? ?????: ?????? ??????? ? ?????????, ????????? ? ??????, ??????? ???????, ?? ?? Mercedes ? Ferrari ??????.",
    colors: { c1: "#ff7a00", c2: "#3fc3ff", c3: "#2a1200", ink: "#1a0f00", glow: "255, 122, 0" },
    drivers: [
      { n: 1, name: "Ландо Норрис", flag: "🇬🇧", country: "Великобритания", age: 27, pts: 274, titles: "Чемпион мира 2025",
        note: "?????? ? ?????????, ????????? ? ??????. ????? ????? ? ?????????? ????? ??????." },
      { n: 81, name: "Оскар Пиастри", flag: "🇦🇺", country: "Австралия", age: 25, pts: 182, titles: "",
        note: "??????? ? ????? ? ??????, ?????????? ????. ??????? ? ?????? ??????." }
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
    blurb: "??????? ???????? ??????: ?????? ????????? ? ?????, ???????? ???????? ????. ??????? ???????? ?????.",
    colors: { c1: "#2c3f9e", c2: "#ff3b4e", c3: "#080d24", ink: "#ffffff", glow: "70, 100, 255" },
    drivers: [
      { n: 30, name: "Лиам Лоусон", flag: "🇳🇿", country: "Новая Зеландия", age: 24, pts: 91, titles: "",
        note: "?????????? ????, ?????? ????????? ? 5-? ????? ? ??????. ??????? ? ??????????." },
      { n: 41, name: "Арвид Линдблад", flag: "🇬🇧", country: "Великобритания", age: 19, pts: 38, titles: "",
        note: "???????? ??????: ???? ? ?????????????, ??? ? ?????????. ?????????? ?????." }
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
    points: 87,
    pos: 6,
    blurb: "????? ???????? ?? Mercedes Alpine ????? ?????????. ????? ? ????????? ????????? ? ?????, ??????? ??????.",
    colors: { c1: "#1a8cff", c2: "#ff77b6", c3: "#04162e", ink: "#ffffff", glow: "26, 140, 255" },
    drivers: [
      { n: 10, name: "Пьер Гасли", flag: "🇫🇷", country: "Франция", age: 30, pts: 52, titles: "",
        note: "????? ???????: ?????????? ???? ????? ?? ?????? ?????, ?????? ????????? ? 5-? ? ???-??????." },
      { n: 43, name: "Франко Колапинто", flag: "🇦🇷", country: "Аргентина", age: 23, pts: 35, titles: "",
        note: "????????? ?????: ???? ? ??????, ??????, ?????????, ????? ? ?????? ??????." }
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
    points: 31,
    pos: 7,
    blurb: "?????????? ?????: ?????? ???????? ????, ?????? ??????????? ???????? ???. ??????? ????????? ? ?????? ??????????? ???????.",
    colors: { c1: "#e9edf2", c2: "#e10600", c3: "#16191e", ink: "#12151a", glow: "225, 6, 0" },
    drivers: [
      { n: 51, name: "Рафаэль Камара", flag: "🇧🇷", country: "Бразилия", age: 21, pts: 0, titles: "",
        note: "??????????? ????????, ???????? ?????-2026 ? Haas. ?????? ????? ? ???????? ? ? 2027 ????." },
      { n: 87, name: "Оливер Беарман", flag: "🇬🇧", country: "Великобритания", age: 21, pts: 23, titles: "",
        note: "???? ? ?????????, ?????? ? ??????. ?????? ????????? ? 5-? ????? ? ?????." }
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
    blurb: "???????? ????? Audi: ??????????? ? ????????? ???????? ????. ???????? ??????? ? ????? ????.",
    colors: { c1: "#c3cad2", c2: "#ff1e3c", c3: "#14171b", ink: "#14171b", glow: "255, 30, 60" },
    drivers: [
      { n: 5, name: "Габриэл Бортолето", flag: "🇧🇷", country: "Бразилия", age: 22, pts: 15, titles: "",
        note: "???????? ?????? ???? ? ?????????????, ???????, ?????? ? ??????. ??????? ????????." },
      { n: 27, name: "Нико Хюлькенберг", flag: "🇩🇪", country: "Германия", age: 39, pts: 14, titles: "",
        note: "??????? ????? ???????: ???? ? ????????, ???????, ??????????? ? ???." }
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
    blurb: "???? ????, ?? ??????? ?? ?????????. ????? ? ????? ????????? ?????????? ? ????????.",
    colors: { c1: "#1f7ae0", c2: "#e8f4ff", c3: "#051226", ink: "#ffffff", glow: "31, 122, 224" },
    drivers: [
      { n: 23, name: "Александр Элбон", flag: "🇹🇭", country: "Таиланд", age: 30, pts: 5, titles: "",
        note: "????????? ??????? ? ?????, ?????? ????????? ? 8-? ?????. ???????? ?? ????????????." },
      { n: 55, name: "Карлос Сайнс", flag: "🇪🇸", country: "Испания", age: 32, pts: 11, titles: "",
        note: "?????? ????????? ? 8-? ????? ? ???-??????. ???????? ??????? ???? ? ????." }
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
    blurb: "??????? ?????? ??? ? Honda: ?????????? ? ???? ???????. ?????? ????????? ??? ???? ???????.",
    colors: { c1: "#00a58c", c2: "#d9f24a", c3: "#04231f", ink: "#041d19", glow: "0, 165, 140" },
    drivers: [
      { n: 14, name: "Фернандо Алонсо", flag: "🇪🇸", country: "Испания", age: 45, pts: 7, titles: "2-кратный чемпион",
        note: "????????? ??? ???? Aston Martin ? ??????? ??????. ???? ???????? ??????? ???????????." },
      { n: 18, name: "Лэнс Стролл", flag: "🇨🇦", country: "Канада", age: 28, pts: 0, titles: "",
        note: "??????? ????? ??-?? ??????? ? ??????? ? ??????. ????? ???? ???." }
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
    blurb: "???????? ????? ??? ?????, ?? ??????? ?????????? ????? ? ???????? ?????? ??? 2027 ????.",
    colors: { c1: "#eef2f6", c2: "#b9c4d2", c3: "#080a0e", ink: "#0b0e13", glow: "232, 238, 246" },
    drivers: [
      { n: 11, name: "Серхио Перес", flag: "🇲🇽", country: "Мексика", age: 36, pts: 0, titles: "",
        note: "???? ? ??????????? ? ???????? ?????? Cadillac. ?????? ? ????????? ??????." },
      { n: 77, name: "Вальттери Боттас", flag: "🇫🇮", country: "Финляндия", age: 37, pts: 0, titles: "",
        note: "???????? ? ?1 ? Cadillac. ???????? ??????? ??????? ???? ?? ?????? ?????." }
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
    highlight: "9 побед и титул чемпиона мира в сезоне-2026."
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
    highlight: "Подиум в Баку-2026 и 122 очка во втором сезоне в F1."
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
    highlight: "Лучший сезон в карьере: 89 очков и 9-е место в 2026-м."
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
    highlight: "Очки в дебютной гонке за Ferrari; 23 очка в 2026-м — личный рекорд."
  },
  "audi:5": {
    debut: "2025 · Sauber",
    former: "Sauber (2025), Audi (2026 — н. в.)",
    profile: "Чемпион F3 и F2, который пришёл в F1 вместе с переходом Sauber в Audi. Бразилец быстро учится и не боится борьбы.",
    strengths: ["Гоночный темп", "Обгоны", "Прогресс"],
    highlight: "Чемпион F2-2024; 14 очков во втором сезоне F1."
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
  { pos: 1,  name: "???? ?????????",   team: "mercedes",   flag: "????", pts: 427, champ: true },
  { pos: 2,  name: "???? ??????????",  team: "redbull",    flag: "????", pts: 316 },
  { pos: 3,  name: "?????? ???????",   team: "mercedes",   flag: "????", pts: 282 },
  { pos: 4,  name: "????? ????????",   team: "ferrari",    flag: "????", pts: 275 },
  { pos: 5,  name: "????? ??????",     team: "mclaren",    flag: "????", pts: 274 },
  { pos: 6,  name: "????? ??????",     team: "ferrari",    flag: "????", pts: 256 },
  { pos: 7,  name: "????? ???????",    team: "mclaren",    flag: "????", pts: 182 },
  { pos: 8,  name: "???? ?????",       team: "redbull",    flag: "????", pts: 126 },
  { pos: 9,  name: "???? ??????",      team: "racingbulls",flag: "????", pts: 91 },
  { pos: 10, name: "???? ?????",       team: "alpine",     flag: "????", pts: 52 }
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
    note: "Финал сезона: закат над Мариной и решающая гонка чемпионата."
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

/* ---------- 4. РИСОВАНИЕ БОЛИДА ---------- */
/* Колесо: статичная шина + вращающийся диск. Центр вращения — в (0,0). */
function wheelSVG(cx, cy, uid) {
  const wid = `${uid}-${cx < 500 ? "rear" : "front"}`;
  /* вентиляционные прорези аэродинамического колпака */
  const slots = Array.from({ length: 12 }, (_, i) => `
        <path d="M0 -39.4 L0 -32.6" transform="rotate(${i * 30})"/>`).join("");
  /* маленькие болты по кругу колпака */
  const bolts = Array.from({ length: 6 }, (_, i) => {
    const a = i * 60 * Math.PI / 180;
    return `<circle cx="${(Math.cos(a) * 20).toFixed(1)}" cy="${(Math.sin(a) * 20).toFixed(1)}" r="1.1"/>`;
  }).join("");
  return `
  <g class="wheel-unit">
    <ellipse cx="${cx}" cy="${cy + 63}" rx="57" ry="6" fill="rgba(0,0,0,.5)"/>
    <ellipse cx="${cx}" cy="${cy + 61.5}" rx="45" ry="3.4" fill="rgba(0,0,0,.6)"/>

    <!-- шина -->
    <circle cx="${cx}" cy="${cy}" r="62" fill="url(#${uid}-tyre)"/>
    <circle cx="${cx}" cy="${cy}" r="61.3" fill="none" stroke="#2c333c" stroke-width="1.2"/>
    <circle cx="${cx}" cy="${cy}" r="57.6" fill="none" stroke="#1c2128" stroke-width="1" opacity=".9"/>
    <path d="M${cx - 55} ${cy - 27} A 62 62 0 0 1 ${cx - 26} ${cy - 55}" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M${cx + 34} ${cy + 50} A 62 62 0 0 0 ${cx + 58} ${cy + 22}" fill="none" stroke="rgba(255,255,255,.05)" stroke-width="2"/>
    <circle cx="${cx}" cy="${cy}" r="52.6" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="1.4"/>
    <circle cx="${cx}" cy="${cy}" r="44.6" fill="none" stroke="rgba(0,0,0,.55)" stroke-width="3"/>

    <!-- надписи на боковине -->
    <path id="${wid}-arc-top" d="M ${cx - 52} ${cy} A 52 52 0 0 1 ${cx + 52} ${cy}" fill="none"/>
    <path id="${wid}-arc-bot" d="M ${cx - 52} ${cy} A 52 52 0 0 0 ${cx + 52} ${cy}" fill="none"/>
    <text class="car-tyre" fill="#ffffff" opacity=".34" aria-hidden="true">
      <textPath href="#${wid}-arc-top" startOffset="50%" text-anchor="middle">PIRELLI P ZERO</textPath>
    </text>
    <text class="car-tyre" fill="var(--c2)" opacity=".3" aria-hidden="true">
      <textPath href="#${wid}-arc-bot" startOffset="50%" text-anchor="middle">RACING SLICK</textPath>
    </text>

    <!-- аэродинамический колпак колеса -->
    <circle cx="${cx}" cy="${cy}" r="42.2" fill="#05070a"/>
    <circle cx="${cx}" cy="${cy}" r="41.4" fill="url(#${uid}-cover)" stroke="#2f3741" stroke-width="1.1"/>
    <circle cx="${cx}" cy="${cy}" r="39.9" fill="none" stroke="var(--c2)" stroke-width="1.2" opacity=".5"/>
    <circle cx="${cx}" cy="${cy}" r="36.6" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="1"/>
    <g transform="translate(${cx} ${cy})">
      <g class="wheel" fill="none" stroke="#05070a" stroke-width="3.4" stroke-linecap="round" opacity=".85">
        ${slots}
      </g>
      <g fill="#0a0d12" opacity=".9">${bolts}</g>
    </g>
    <circle cx="${cx}" cy="${cy}" r="27" fill="url(#${uid}-coverface)" opacity=".6"/>
    <path d="M${cx - 24} ${cy - 23} A 34 34 0 0 1 ${cx + 9} ${cy - 32}" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="2" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="13" fill="url(#${uid}-rim)" stroke="#080a0d" stroke-width="1.6"/>
    <circle cx="${cx}" cy="${cy}" r="9.4" fill="#090c10" stroke="#4c5561" stroke-width="1.1"/>
    <path d="M${cx - 6.6} ${cy - 3.8} L${cx + 6.6} ${cy - 3.8} L${cx + 8} ${cy + 3.8} L${cx} ${cy + 7.6} L${cx - 8} ${cy + 3.8} Z"
      fill="#1a1f26" stroke="#5a6470" stroke-width="1"/>
    <circle cx="${cx}" cy="${cy}" r="2.6" fill="var(--c2)"/>
    <path d="M${cx + 31} ${cy - 28} L${cx + 34} ${cy - 31}" stroke="#1a1f25" stroke-width="2" stroke-linecap="round"/>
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

  /* силуэт кузова: низкий нос, высокий воздухозаборник, узкий боковой понтон */
  const body = "M302 226 C292 208 296 190 314 181 C352 158 396 126 450 111 C466 106 490 92 510 86 C532 79 554 82 566 94 C575 103 578 114 579 124 C602 117 640 119 672 130 C760 148 860 170 958 190 L1004 200 C1014 202 1017 209 1006 212 C962 206 884 190 814 176 C792 171 764 167 744 166 C726 174 715 188 710 204 C706 216 700 220 690 221 C620 228 500 230 420 229 C372 228 330 228 302 226 Z";
  const pod = "M330 186 C430 168 560 157 662 161 C694 162 714 171 723 183 L714 202 C700 207 686 205 676 196 L668 219 C600 227 490 229 404 227 C362 226 336 222 328 212 Z";
  const inlet = "M676 165 C700 165 717 173 723 183 L714 202 C700 206 686 203 678 195 C670 185 668 174 676 165 Z";

  return `
  <svg class="car" viewBox="0 0 1120 258" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Болид ${team.name} 2026">
    <defs>
      <linearGradient id="${uid}-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".32"/>
        <stop offset=".15" stop-color="var(--c1)"/>
        <stop offset=".56" stop-color="var(--c1)"/>
        <stop offset=".82" stop-color="var(--c1)" stop-opacity=".82"/>
        <stop offset="1" stop-color="#080a0d"/>
      </linearGradient>
      <linearGradient id="${uid}-gloss" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset=".38" stop-color="#ffffff" stop-opacity=".28"/>
        <stop offset=".62" stop-color="#ffffff" stop-opacity=".28"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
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
      <radialGradient id="${uid}-tyre" cx=".38" cy=".28" r=".85">
        <stop offset="0" stop-color="#343b45"/>
        <stop offset=".45" stop-color="#191d23"/>
        <stop offset=".82" stop-color="#0b0e12"/>
        <stop offset="1" stop-color="#05070a"/>
      </radialGradient>
      <radialGradient id="${uid}-cover" cx=".36" cy=".26" r=".92">
        <stop offset="0" stop-color="#3d454f"/>
        <stop offset=".4" stop-color="#20252c"/>
        <stop offset=".78" stop-color="#0c0f13"/>
        <stop offset="1" stop-color="#05070a"/>
      </radialGradient>
      <radialGradient id="${uid}-coverface" cx=".5" cy=".42" r=".55">
        <stop offset="0" stop-color="#59636f" stop-opacity=".55"/>
        <stop offset="1" stop-color="#59636f" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="${uid}-side" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#000000" stop-opacity="0"/>
        <stop offset=".55" stop-color="#000000" stop-opacity=".12"/>
        <stop offset=".86" stop-color="#000000" stop-opacity=".42"/>
        <stop offset="1" stop-color="#000000" stop-opacity=".62"/>
      </linearGradient>
      <linearGradient id="${uid}-bounce" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="var(--c1)" stop-opacity=".5"/>
        <stop offset="1" stop-color="var(--c1)" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="${uid}-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#939dab"/>
        <stop offset=".45" stop-color="#4a525e"/>
        <stop offset="1" stop-color="#1a1e24"/>
      </linearGradient>
      <radialGradient id="${uid}-disc" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#3c4149"/>
        <stop offset=".7" stop-color="#20242a"/>
        <stop offset="1" stop-color="#101318"/>
      </radialGradient>
      <radialGradient id="${uid}-ground" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#000000" stop-opacity=".62"/>
        <stop offset=".62" stop-color="#000000" stop-opacity=".26"/>
        <stop offset="1" stop-color="#000000" stop-opacity="0"/>
      </radialGradient>
      <pattern id="${uid}-weave" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
        <rect width="7" height="7" fill="#0d1014"/>
        <path d="M0 0 L7 7 M7 0 L0 7" stroke="#1b2027" stroke-width="1.2"/>
      </pattern>
      <clipPath id="${uid}-clip"><path d="${body}"/></clipPath>
      <clipPath id="${uid}-podclip"><path d="${pod}"/></clipPath>
    </defs>

    <ellipse cx="560" cy="246" rx="470" ry="9" fill="url(#${uid}-bounce)" opacity=".2"/>
    <ellipse cx="560" cy="243" rx="505" ry="11" fill="url(#${uid}-ground)"/>
    <ellipse cx="560" cy="240" rx="368" ry="5" fill="#000000" opacity=".42"/>

    <!-- заднее антикрыло -->
    <g class="car-rear-wing">
      <!-- пилон -->
      <path d="M190 178 C202 190 214 200 230 208" fill="none" stroke="#0a0c10" stroke-width="9" stroke-linecap="round"/>
      <path d="M191 179 C203 190 214 199 229 207" fill="none" stroke="#4a525e" stroke-width="1.3" opacity=".35"/>
      <!-- beam wing -->
      <path d="M212 196 C248 190 284 190 316 196 L316 202 C284 197 248 197 214 202 Z" fill="url(#${uid}-carbon)"/>
      <path d="M214 196 C248 191 284 191 315 196" fill="none" stroke="var(--c2)" stroke-width="1" opacity=".5"/>
      <!-- два элемента крыла -->
      <path d="M64 66 C102 60 138 59 176 63 L176 70 C138 66 102 67 64 73 Z" fill="#090b0f"/>
      <path d="M66 78 C104 72 140 71 178 75 L178 81 C140 77 104 78 66 84 Z" fill="#0d1016"/>
      <path d="M64 66 C102 60 138 59 176 63" fill="none" stroke="rgba(255,255,255,.24)" stroke-width="1"/>
      <path d="M66 78 C104 72 140 71 178 75" fill="none" stroke="var(--c2)" stroke-width="1.6" opacity=".55"/>
      <!-- торцевая пластина -->
      <path d="M74 61 C104 56 136 55 158 59 C168 61 173 68 171 77 L167 146 C166 157 158 163 147 164 L86 170 C74 171 67 164 67 153 L65 76 C65 68 68 63 74 61 Z"
        fill="url(#${uid}-body)" stroke="rgba(255,255,255,.17)" stroke-width="1.2"/>
      <path d="M70 64 C100 59 134 58 158 62" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".28"/>
      <path d="M84 76 C112 72 140 72 162 76 L159 142 C158 150 153 154 146 155 L94 160 C86 161 80 157 80 149 Z" fill="#000000" opacity=".15"/>
      <path d="M84 76 C112 72 140 72 162 76" fill="none" stroke="#000000" stroke-width="1" opacity=".3"/>
      <!-- жалюзи в торцевой пластине -->
      <g stroke="#05070a" stroke-width="2" opacity=".5" stroke-linecap="round">
        <path d="M110 86 L107 150"/><path d="M124 85 L121 152"/>
        <path d="M138 84 L135 153"/><path d="M152 83 L149 154"/>
      </g>
      <!-- актуатор DRS -->
      <path d="M150 70 L166 71 L166 77 L150 76 Z" fill="#0b0e12" stroke="#39414c" stroke-width=".7"/>
      <circle cx="158" cy="73.5" r="1.6" fill="#05070a"/>
      <!-- код команды -->
      <text x="101" y="128" transform="rotate(-90 101 128)" class="car-code" fill="var(--c2)" opacity=".8" text-anchor="middle">${code}</text>
    </g>

    <!-- диффузор и пол -->
    <path d="M258 218 C286 211 316 208 342 212 L348 230 L266 233 Z" fill="url(#${uid}-carbon)"/>
    <path d="M286 214 L290 231 M304 211 L308 230 M322 210 L326 230" stroke="#3c434d" stroke-width="1.2" opacity=".7"/>
    <path d="M318 226 L934 221 L950 226 L944 232 L330 234 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".8"/>
    <path d="M318 226 L934 221 L950 226 L944 232 L330 234 Z" fill="url(#${uid}-weave)" opacity=".55"/>
    <path d="M330 226 L930 222" stroke="var(--c1)" stroke-width="1.2" opacity=".45"/>
    <path d="M334 230 C500 226 720 222 930 221" fill="none" stroke="#05070a" stroke-width="2.4" opacity=".85"/>
    <path d="M342 228 C510 224 726 220 928 219" fill="none" stroke="var(--c2)" stroke-width=".9" opacity=".35"/>
    <path d="M842 222 L834 208 M862 222 L854 208 M882 222 L874 208 M902 222 L894 208" stroke="#0c0f13" stroke-width="2" opacity=".9"/>
    <path d="M758 224 L750 210 M770 224 L762 210 M782 224 L774 210" stroke="#0c0f13" stroke-width="2" opacity=".8"/>
    <path d="M794 223 L784 211 M808 222 L798 210" stroke="#0c0f13" stroke-width="1.6" opacity=".8"/>
    <path d="M928 221 L920 209 M940 220 L932 208" stroke="#0c0f13" stroke-width="1.8" opacity=".85"/>

    <!-- подвеска -->
    <g fill="none" stroke="#080a0d" stroke-width="6" stroke-linecap="round">
      <path d="M330 189 L214 177"/>
      <path d="M344 213 L216 184"/>
      <path d="M330 201 L218 180"/>
      <path d="M744 182 L862 176"/>
      <path d="M766 207 L861 182"/>
      <path d="M748 195 L859 179"/>
    </g>
    <g fill="none" stroke="#5a636f" stroke-width="1.2" opacity=".3" stroke-linecap="round">
      <path d="M330 187 L216 175"/>
      <path d="M344 211 L217 182"/>
      <path d="M744 180 L860 174"/>
      <path d="M766 205 L859 180"/>
    </g>
    <g fill="none" stroke="#0c0f14" stroke-width="3.2" stroke-linecap="round">
      <path d="M352 206 L228 192"/>
      <path d="M752 204 L844 190"/>
    </g>

    <!-- коробка передач и задняя структура -->
    <path d="M300 178 C286 182 274 188 266 196 L274 208 C286 202 298 199 310 201 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".8"/>
    <path d="M300 179 C288 183 277 189 269 197" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1"/>

    <!-- кузов -->
    <path d="${body}" fill="url(#${uid}-body)" stroke="rgba(255,255,255,.14)" stroke-width="1.3"/>
    <g clip-path="url(#${uid}-clip)">
      ${liveryMarkup(team)}
      <rect x="300" y="70" width="720" height="170" fill="url(#${uid}-side)"/>
      <path d="M744 166 C790 172 850 181 910 190 L1004 204" fill="none" stroke="#ffffff" stroke-width="5" opacity=".08" stroke-linecap="round"/>
      <path d="M340 196 C420 190 520 184 610 180" fill="none" stroke="#ffffff" stroke-width="10" opacity=".05" stroke-linecap="round"/>
      <g fill="none" stroke="#000000" stroke-width="1.2" opacity=".2">
        <path d="M716 168 C722 182 724 196 722 210"/>
        <path d="M596 128 C590 154 580 184 570 214"/>
        <path d="M470 210 C500 214 540 215 580 214"/>
      </g>
      <g fill="rgba(255,255,255,.18)">
        <circle cx="722" cy="176" r="1"/><circle cx="723" cy="188" r="1"/><circle cx="722" cy="200" r="1"/>
        <circle cx="596" cy="138" r="1"/><circle cx="590" cy="158" r="1"/><circle cx="584" cy="178" r="1"/>
      </g>
      <g fill="none" stroke="#000000" stroke-width="1" opacity=".18">
        <path d="M566 98 C560 128 548 170 536 208"/>
        <path d="M610 116 C604 146 594 182 584 216"/>
        <path d="M690 132 C684 158 674 188 664 216"/>
        <path d="M744 166 C760 172 776 178 792 184"/>
        <path d="M818 172 C830 176 842 180 854 184"/>
      </g>
      <g fill="#ffffff" opacity=".24">
        <circle cx="566" cy="112" r=".9"/><circle cx="562" cy="130" r=".9"/>
        <circle cx="556" cy="150" r=".9"/><circle cx="550" cy="170" r=".9"/>
        <circle cx="690" cy="142" r=".9"/><circle cx="684" cy="162" r=".9"/>
      </g>
      <ellipse cx="494" cy="102" rx="150" ry="18" fill="url(#${uid}-gloss)" opacity=".55" transform="rotate(-16 494 102)"/>
      <path d="M314 182 C352 158 398 126 452 111 C468 106 492 92 512 86" fill="none" stroke="#ffffff" stroke-width="3.4" opacity=".18" stroke-linecap="round"/>
      <path d="M680 134 C760 150 850 170 940 188" fill="none" stroke="#ffffff" stroke-width="2.6" opacity=".12" stroke-linecap="round"/>
      <path d="M316 181 C354 158 398 126 452 111 C468 106 492 92 512 86 C534 79 556 83 568 95" fill="none" stroke="#ffffff" stroke-width="2.2" opacity=".26" stroke-linecap="round"/>
      <path d="M674 131 C762 149 862 171 960 191 L1003 201" fill="none" stroke="#ffffff" stroke-width="2" opacity=".22" stroke-linecap="round"/>
      <path d="M700 149 C790 165 876 181 960 196" fill="none" stroke="var(--c2)" stroke-width="2.4" opacity=".8"/>
      <path d="M370 162 C412 138 454 118 492 103" fill="none" stroke="var(--c2)" stroke-width="2" opacity=".6"/>
      <path d="M356 166 l5 10 M372 159 l5 10 M388 152 l5 10 M404 145 l5 10 M420 138 l5 10" stroke="#07090c" stroke-width="1.8" opacity=".55"/>
      <path d="M566 120 C560 160 548 198 536 222" stroke="#000000" stroke-width="1" opacity=".18"/>
      <path d="M540 86 C520 118 486 162 440 196" stroke="#000000" stroke-width="1" opacity=".14"/>
    </g>

    <!-- боковой понтон -->
    <path d="${pod}" fill="url(#${uid}-body)" stroke="rgba(255,255,255,.13)" stroke-width="1.2"/>
    <g clip-path="url(#${uid}-podclip)">
      ${liveryMarkup(team)}
      <path d="M332 184 C430 166 560 156 662 160" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".22"/>
      <path d="M340 214 C450 221 570 219 666 208" fill="none" stroke="#000000" stroke-width="8" opacity=".28"/>
      <path d="M420 198 C500 203 590 201 660 192" fill="none" stroke="#000000" stroke-width="1" opacity=".15"/>
      <g stroke="#05070a" stroke-width="1.4" opacity=".48" stroke-linecap="round">
        <path d="M648 171 L642 190"/><path d="M658 173 L652 192"/><path d="M668 176 L662 194"/>
      </g>
      <path d="M340 192 C430 176 550 166 660 168" fill="none" stroke="url(#${uid}-gloss)" stroke-width="5" opacity=".55"/>
    </g>
    <path d="${inlet}" fill="#080a0d" stroke="rgba(255,255,255,.16)" stroke-width="1"/>
    <path d="M676 165 C700 165 717 173 723 183" fill="none" stroke="var(--c2)" stroke-width="2" opacity=".8"/>
    <text x="512" y="207" class="car-num" fill="var(--ink)" text-anchor="middle">${num}</text>

    <!-- поворотные лопатки перед понтоном -->
    <g fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".7">
      <path d="M744 176 C756 186 764 199 766 214 L758 215 C756 200 750 188 738 179 Z"/>
      <path d="M760 172 C772 183 780 197 782 214 L774 215 C772 199 766 187 754 177 Z"/>
    </g>
    <path d="M760 172 C772 183 780 197 782 214" fill="none" stroke="var(--c2)" stroke-width="1" opacity=".35"/>

    <!-- кокпит, гонщик и halo -->
    <path d="M570 126 C596 116 636 117 672 128 L666 140 C632 130 600 130 578 136 Z" fill="#05070a"/>
    <path d="M584 133 C602 127 626 127 648 133 L644 141 C624 136 604 136 590 141 Z" fill="#0c1015" stroke="rgba(255,255,255,.08)" stroke-width=".7"/>
    <path d="M588 122 C600 116 620 115 636 119 L634 128 C618 124 602 125 591 131 Z" fill="#0a0d11"/>
    <circle cx="628" cy="112" r="16" fill="var(--c2)"/>
    <path d="M613 105 C619 99 633 98 641 103 L643 111 C634 105 621 105 614 111 Z" fill="var(--c1)" opacity=".9"/>
    <path d="M610 112 C617 105 638 104 646 111 L645 119 C632 115 618 115 611 118 Z" fill="#080a0e"/>
    <path d="M612 111 C620 106 634 105 643 109" fill="none" stroke="#ffffff" stroke-width="1.4" opacity=".35"/>
    <path d="M615 117 C625 114 636 114 645 117" fill="none" stroke="#ffffff" stroke-width=".8" opacity=".12"/>
    <ellipse cx="620" cy="104" rx="4.6" ry="2.2" fill="#ffffff" opacity=".3" transform="rotate(-20 620 104)"/>
    <circle cx="640" cy="124" r="1.4" fill="#0a0c10" opacity=".6"/>
    <path d="M568 130 C580 98 632 88 678 102 C692 107 702 117 708 129" fill="none" stroke="#05070a" stroke-width="8" stroke-linecap="round"/>
    <path d="M568 130 C580 98 632 88 678 102 C692 107 702 117 708 129" fill="none" stroke="var(--c2)" stroke-width="1.2" opacity=".28" stroke-linecap="round"/>
    <path d="M570 128 C582 99 632 90 676 103" fill="none" stroke="#ffffff" stroke-width="1.6" opacity=".16" stroke-linecap="round"/>
    <path d="M646 96 L650 122" stroke="#05070a" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M647 98 L649 118" stroke="rgba(255,255,255,.22)" stroke-width="1"/>
    <path d="M696 139 L688 142" stroke="#0b0e12" stroke-width="2.4"/>
    <path d="M700 136 C706 133 715 133 721 136 L719 143 C712 140 705 140 700 142 Z" fill="#0b0e12" stroke="var(--c1)" stroke-width=".9"/>
    <path d="M703 137 C708 135 714 135 718 137" fill="none" stroke="var(--c2)" stroke-width="1" opacity=".6"/>

    <!-- воздухозаборник, T-камера, антенна -->
    <ellipse cx="516" cy="90" rx="17" ry="7.5" fill="#05070a" transform="rotate(-14 516 90)"/>
    <ellipse cx="517.5" cy="90" rx="11.5" ry="4.2" fill="#000000" transform="rotate(-14 517 90)"/>
    <path d="M502 88 C509 83 520 83 529 86" fill="none" stroke="var(--c2)" stroke-width="1.5" opacity=".7"/>
    <path d="M505 86 C511 83 519 83 526 85" fill="none" stroke="#ffffff" stroke-width=".8" opacity=".3"/>
    <path d="M509 86 L509 94" stroke="#0a0c10" stroke-width="1"/>
    <path d="M529 84 C548 86 574 94 600 104" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="1.2"/>
    <g stroke="#05070a" stroke-width="1.3" opacity=".45" stroke-linecap="round">
      <path d="M454 108 L446 120"/><path d="M466 111 L458 123"/><path d="M478 114 L470 126"/>
    </g>
    <path d="M524 78 L524 70" stroke="#0a0c10" stroke-width="2"/>
    <path d="M512 68 L536 68" stroke="#0b0e12" stroke-width="3" stroke-linecap="round"/>
    <rect x="508" y="64" width="9" height="6" rx="2" fill="#0a0d12" stroke="#39414c" stroke-width=".6"/>
    <rect x="531" y="64" width="9" height="6" rx="2" fill="#0a0d12" stroke="#39414c" stroke-width=".6"/>
    <path d="M500 82 L486 69" stroke="#0b0e12" stroke-width="1.3"/>
    <circle cx="486" cy="69" r="1.2" fill="#0a0c10"/>

    <!-- датчики и камеры на носу -->
    <path d="M924 190 L922 184 M936 190 L938 184" stroke="#0a0c10" stroke-width="1.6"/>
    <path d="M919 183 C925 181 934 181 941 183 L940 189 C934 187 927 187 920 189 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".6"/>
    <circle cx="930" cy="185" r="1.3" fill="var(--c2)" opacity=".85"/>
    <path d="M858 172 L857 167 M866 172 L867 167" stroke="#0a0c10" stroke-width="1.4"/>
    <path d="M854 166 C858 165 864 165 868 166 L867 171 C863 170 859 170 855 171 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".6"/>
    <circle cx="861" cy="168" r="1.1" fill="var(--c2)" opacity=".8"/>

    <!-- переднее антикрыло: четыре элемента и торцевая пластина -->
    <g class="car-front-wing">
      <path d="M944 205 L938 218 M978 207 L972 219" stroke="#0b0e12" stroke-width="4" stroke-linecap="round"/>
      <path d="M898 233 C956 227 1020 225 1072 227 L1074 232 C1020 230 958 232 900 238 Z" fill="url(#${uid}-floor)" stroke="#05070a" stroke-width=".8"/>
      <path d="M900 226 C958 220 1022 218 1074 220 L1076 226 C1022 224 960 226 902 232 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".8"/>
      <path d="M900 226 C958 220 1022 218 1074 220 L1076 226 C1022 224 960 226 902 232 Z" fill="url(#${uid}-weave)" opacity=".55"/>
      <path d="M902 226 C960 220 1022 218 1074 220" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="1"/>
      <path d="M908 216 C962 211 1020 209 1070 211 L1072 217 C1020 215 964 217 910 222 Z" fill="url(#${uid}-body)" stroke="rgba(255,255,255,.16)" stroke-width="1"/>
      <path d="M908 216 C962 211 1020 209 1070 211" fill="none" stroke="#ffffff" stroke-width="1.2" opacity=".32"/>
      <path d="M916 208 C966 204 1018 202 1062 205 L1064 210 C1018 207 968 209 918 213 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".7"/>
      <path d="M916 208 C966 204 1018 202 1062 205" fill="none" stroke="var(--c2)" stroke-width="1" opacity=".5"/>
      <g fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".6">
        <path d="M930 212 L932 227 L936 227 L934 211 Z"/>
        <path d="M954 210 L956 226 L960 226 L958 209 Z"/>
        <path d="M978 209 L980 225 L984 225 L982 208 Z"/>
      </g>
      <path d="M1048 203 C1064 200 1077 203 1080 211 L1082 229 C1082 235 1078 238 1072 238 L1056 238 C1051 238 1048 235 1048 230 Z" fill="url(#${uid}-body)" stroke="rgba(255,255,255,.2)" stroke-width="1"/>
      <path d="M1051 206 C1064 203 1075 205 1079 211" fill="none" stroke="var(--c2)" stroke-width="1.4" opacity=".8"/>
      <rect x="1055" y="210" width="16" height="20" rx="3" fill="#0b0e12" opacity=".5"/>
      <g stroke="#0b0e12" stroke-width="1" opacity=".7">
        <path d="M1058 211 L1058 229"/><path d="M1063 211 L1063 229"/><path d="M1068 211 L1068 229"/>
      </g>
      <text x="1059" y="221" transform="rotate(-90 1059 221)" class="car-year" fill="var(--ink)" text-anchor="middle" opacity=".75">2026</text>
      <path d="M1080 230 L1086 231 L1086 236 L1074 238 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".6"/>
      <path d="M788 216 C800 209 816 208 828 214 L824 220 C812 215 800 216 792 221 Z" fill="url(#${uid}-carbon)" stroke="#05070a" stroke-width=".7"/>
      <path d="M794 214 C804 210 816 210 824 214" fill="none" stroke="var(--c2)" stroke-width="1" opacity=".55"/>
    </g>

    <!-- выхлоп и дождевой фонарь -->
    <path d="M300 182 C296 183 293 185 292 188" fill="none" stroke="#2a2f36" stroke-width="3" opacity=".5"/>
    <circle cx="298" cy="186" r="5.4" fill="#0a0d11" stroke="#3a424d" stroke-width="1"/>
    <circle cx="298" cy="186" r="3.4" fill="#020304"/>
    <circle cx="298" cy="186" r="1.4" fill="#1a1d22"/>
    <ellipse cx="289.5" cy="201" rx="14" ry="9" fill="#ff2d2d" opacity=".13"/>
    <rect x="286" y="196" width="7" height="10" rx="2.5" fill="#ff3b3b" opacity=".95"/>
    <rect x="288.4" y="198" width="2.2" height="6" rx="1" fill="#ffd6d6" opacity=".8"/>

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

function teamSlide(t) {
  return `
  <section class="slide team-slide" id="${t.id}" data-label="${t.name} · ${t.pos} место"
    style="--c1:${t.colors.c1};--c2:${t.colors.c2};--c3:${t.colors.c3};--ink:${t.colors.ink};--glow:${t.colors.glow}">
    <div class="slide-inner">
      <div class="team-top">
        <div class="team-id">
          <p class="eyebrow"><span class="eyebrow-dot"></span>${t.pos} место · ${t.points} очков</p>
          <h1 class="team-name">${t.name}</h1>
          <p class="team-full">${t.full}</p>
          <p class="team-blurb">${t.blurb}</p>
        </div>
        <aside class="team-badge" aria-label="Результат команды">
          <span class="badge-pos">P${t.pos}</span>
          <span class="badge-points"><b>${t.points}</b><small>очков</small></span>
          <span class="badge-title">${t.titlesShort}</span>
        </aside>
      </div>

      <div class="team-mid">
        <div class="watermark" aria-hidden="true">${t.code}</div>
        <div class="car-stage">
          <div class="spotlights" aria-hidden="true">
            <i class="spot-beam spot-beam--left"></i>
            <i class="spot-beam spot-beam--right"></i>
            <i class="spot-flash"></i>
          </div>
          <div class="car-wrap">${carSVG(t)}</div>
          <div class="stage-ground" aria-hidden="true"></div>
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
        <div class="car-stage intro-stage">
          <div class="spotlights" aria-hidden="true">
            <i class="spot-beam spot-beam--left"></i>
            <i class="spot-beam spot-beam--right"></i>
            <i class="spot-flash"></i>
          </div>
          <div class="car-wrap">${carSVG({ name: "F1 2026", code: "F1", drivers: [{ n: 1 }] }, { number: 1 })}</div>
          <div class="stage-ground" aria-hidden="true"></div>
        </div>
        <p class="intro-hint">Листайте колесом, свайпом или стрелками — болид зажжётся светом.</p>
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
  const max = 666;
  const teamById = Object.fromEntries(TEAMS.map(t => [t.id, t]));
  const teamsSorted = [...TEAMS].sort((a, b) => b.points - a.points);
  return `
  <section class="slide standings-slide" id="standings" data-label="Итоги сезона"
    style="--c1:#f4c542;--c2:#ffe9a3;--c3:#161003;--ink:#ffffff;--glow:244, 197, 66">
    <div class="slide-inner">
      <div class="rules-head">
        <p class="eyebrow"><span class="eyebrow-dot"></span>После 22 из 23 этапов</p>
        <h1 class="section-title">Итоги сезона</h1>
        <p class="section-sub">Антонелли выиграл в Катаре и взял 10-ю победу сезона. Mercedes оформила дубль, Ferrari закрепила второе место в Кубке конструкторов. Впереди финал в Абу-Даби.</p>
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
        <span class="next-race-label">Следующий этап</span>
        <b>Абу-Даби</b>
        <span>6 декабря</span>
        <span class="next-race-note">Данные: сезон-2026, Википедия · обновлено 3 декабря 2026</span>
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
        <p class="dm-foot-note">${team.name} · сезон-2026<br />после 22 из 23 этапов</p>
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
