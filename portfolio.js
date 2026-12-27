// Редакционная выборка материалов Brand. Внешние ссылки взяты из growth_portfolio.
// Только согласованный текст и публичная подпись. Черновики хранятся вне сайта.
// Поля записи и связь с проектом описаны в site-lab/README.md.
const references = [];

const referenceSamples = [];

// Public counters captured on 27 December 2026. Posts exclude YouTube videos.
const fluencySources = {
  book: 'https://drive.google.com/file/d/1H_apxGHpt6S0pO7EcjZ2ZIZWA9kLA1hx/view',
  course: 'https://www.youtube.com/playlist?list=PLiqX4tYzc8uiswAaNNO7h-XXxjDxcLDQl',
  articles: 'https://vk.ru/@club174696336',
  reviews: 'https://vk.ru/topic-174696336_40179615?offset=0',
  gerund: 'https://pikabu.ru/story/zachem_na_samom_dele_nuzhen_gerundiy_7819875',
  channels: [
    ['Telegram', 'https://t.me/myEnglishfluency', 3312, 134],
    ['Пикабу', 'https://pikabu.ru/@Toly.Leto', 2242, 44],
    ['ВКонтакте', 'https://vk.ru/myenglishfluency', 2088, 115],
    ['YouTube', 'https://www.youtube.com/channel/UCUQJPqUhuRLLo5lgyLq7P8Q/videos', 1160, null],
    ['Instagram', 'https://www.instagram.com/my_english_fluency/', 243, 53],
  ],
  videos: 12,
};

const fluencyLinks = [
  [fluencySources.book, 'Читать книгу'],
  [fluencySources.course, 'Видеокурс для начинающих'],
  [fluencySources.articles, 'Все статьи во ВКонтакте'],
  [fluencySources.reviews, 'Отзывы читателей'],
  [fluencySources.gerund, 'Разбор герундия'],
  ...fluencySources.channels.map(([name, url]) => [url, name]),
];

const works = [
  {
    id: 'labchik',
    name: 'Лабчик',
    category: ['Инженерия', 'Управление'],
    time: 'ИТ-Лаборатория «Проектим»',
    timeLabel: 'Лаборатория',
    role: 'Исполнительный директор',
    tools: 'Hermes Agent, Python, SQLite, React',
    intro: 'ИИ-агент связывает рабочие чаты, реестр задач и CRM Лаборатории.',
    status: 'ИИ-агент для управления проектами',
    lead: 'В ИТ‑Лаборатории «Проектим» я связал Telegram с реестром задач и CRM. С телефона я могу принять работу, проверить сроки и посмотреть план звонков заказчикам.',
    chapter: 'Сдача и приёмка',
    body: [
      'Сообщение разработчика о готовности сборки переводит задачу на проверку. В отчёт она попадает после моего подтверждения.',
      'Лабчик определяет задачу по переписке. Код проверяет автора сообщения и статус работы. Повторная отправка одного сообщения не меняет результат.',
      'Сводка руководителя',
      'В одной сводке я проверяю работы, оставляю замечания и вижу ближайшие сроки. Из записи о задаче могу перейти к исходному сообщению в Telegram.',
    ],
    links: [['https://github.com/NousResearch/hermes-agent', 'Исходный код Hermes Agent']],
  },
  {
    id: 'aurora',
    name: 'Warcraft II на ОС «Аврора»',
    category: ['Управление', 'Инженерия'],
    time: 'ИТ-Лаборатория «Проектим»',
    timeLabel: 'Лаборатория',
    intro: 'Две кампании и 28 миссий для мобильной ОС. Команда вошла в четвёрку финалистов «ДемоФеста».',
    role: 'Тимлид и разработчик',
    tools: 'Godot 4.4, ОС «Аврора»',
    status: 'Мобильная стратегия · ИТ-Лаборатория «Проектим»',
    title: 'Warcraft II на «Авроре»',
    projectEvent: 'warcraft',
    lead: 'Я руководил командой из шести человек и отвечал за архитектуру игры. За два с половиной месяца мы перенесли 28 миссий и адаптировали управление для сенсорного экрана.',
    chapter: 'Игровое ядро и отрисовка',
    body: [
      'Я отделил расчёт матча от отрисовки. На слабых устройствах мы снизили частоту обновления карты. Это позволило сохранить темп движения и боя при умеренной нагрузке.',
      'С помощью ИИ мы изучали настройки Wargus на Lua и логику Stratagus на C++. Агент готовил код и тесты. Команда проверяла поведение игровых механик в новом ядре.',
      'Финал «ДемоФеста»',
      'Проект вошёл в четвёрку финалистов в Омске. Мы проверили обе кампании на F+ T1100, KVADRAT_T и AYYA T1. На больших картах производительность остаётся ограничением для слабых устройств.',
    ],
    links: [
      ['https://habr.com/ru/articles/1096692/', 'Статья на Хабре'],
      ['https://vk.ru/wall-211011274_27076','«ОС Аврора» о тимлиде проекта'],
      ['https://t.me/studentlabs/1272','Финал «ДемоФеста»'],
    ],
  },
  {
    id: 'hack-in-home',
    name: 'AI Process Architect',
    category: ['Управление', 'Инженерия'],
    time: '4–6 декабря 2026',
    intro: 'Второе место в кейсе Альфа-Банка на всероссийском хакатоне Hack iN Home.',
    role: 'Тимлид и капитан FiveDegrees',
    tools: 'Python, целочисленная оптимизация',
    status: 'Всероссийский хакатон Hack iN Home · МГТУ «СТАНКИН»',
    lead: 'Я руководил командой FiveDegrees. Мы разработали прототип, который помогает выбрать, что автоматизировать в первую очередь при ограниченном бюджете. В кейсе Альфа-Банка мы заняли второе место.',
    chapter: 'Выбор мер при заданном бюджете',
    body: [
      'В одном из примеров обработка заявки заняла 313 минут. Из них 245 минут ушло на ожидание. Самая длинная очередь возникла на этапе согласования с руководителем.',
      'Я распределил работу между пятью участниками, связал расчёты с рекомендациями и доработал интерфейс. Задачу выбора мер мы свели к целочисленной оптимизации. Алгоритм подбирает сочетание, которое экономит больше всего времени в пределах бюджета.',
      'Защита прототипа',
      'Мы собрали прототип за одну ночь. На защите Тарлан Назаров показал, как меняется длительность процесса при разных сценариях. Расчёты основаны на данных хакатона. Эффект в самом банке мы не измеряли.',
    ],
    links: [
      ['https://omskzdes.ru/society/93990.html', 'Интервью команды'],
      ['https://github.com/TarlanNaz/stankin-hackathon-2026', 'Код команды'],
      ['https://github.com/TarlanNaz/stankin-hackathon-2026/blob/main/alpha-bank/demo/walkthrough.mp4', 'Полная демонстрация · 1 мин 39 с'],
      ['https://shop.omgtu.ru/news/?eid=114352', 'Материал ОмГТУ'],
      ['https://github.com/TarlanNaz/stankin-hackathon-2026/blob/main/docs/optimization.md', 'Метод расчёта'],
    ],
  },
  {
    id: 'karfogen',
    name: 'Karfogen',
    category: ['Инженерия'],
    time: 'Октябрь 2026',
    role: 'Разработчик режима одного запроса',
    tools: 'Python, MCP, STE Slicer',
    intro: 'Подбор материала и режима 3D-печати по описанию детали в STE Slicer.',
    status: 'ИИ-агент для 3D-печати · Прототип',
    lead: 'Я разработал для STE Slicer режим настройки печати по одному запросу. Пользователь описывает назначение детали, а плагин предлагает материал и режим печати с обоснованием выбора.',
    chapter: 'Проверка требований к детали',
    body: [
      'Для колеса конвейера в задании указаны нагрузка до 18 кг и допуск отверстия под вал 0,1 мм. При подборе материала нужно учесть и геометрию модели, и возможности принтера.',
      'Я связал языковую модель с инструментами слайсера через MCP. Модель извлекает требования из запроса, а код сопоставляет их с характеристиками детали и доступных материалов.',
      'Семь тестовых деталей',
      'На хакатоне «Открой#Моспром» мы проверили правила подбора на семи моделях. Для колеса слайсер рассчитал 6 часов 43 минуты печати и расход материала 37 г. Для подтверждения прочности нужны физические испытания.',
    ],
    links: [
      ['https://hackathon2026.otkroimosprom.ru/', 'Кейс хакатона'],
      ['https://sudostroenie.info/novosti/48575.html', 'Итоги соревнования'],
    ],
  },
  {
    id: 'honour',
    name: 'Честь Авроры',
    time: 'Апрель — июнь 2026',
    category: ['Инженерия'],
    intro: 'Игровая логика, сохранения и мобильные сборки ролевой игры Double Win.',
    role: 'Разработчик Double Win',
    tools: 'Godot 4.4, GDScript, Android, ОС «Аврора»',
    status: 'Ролевая игра · ТОП-ИТ ОмГТУ',
    lead: 'В команде Double Win я отвечал за игровую логику, сохранение заданий и сборки для Android и ОС «Аврора». Игра получила награду «Визуально Вау» на открытом демо ТОП-ИТ.',
    chapter: 'Сохранение состояния лагеря',
    body: [
      'Пока герой исследует архипелаг, рабочие в лагере собирают ресурсы для каравана. Игрок может в любой момент сменить их задание и закрыть игру.',
      'Я реализовал сохранение поручения в момент его изменения. После загрузки рабочие продолжают последнее задание. Добыча самой шахты учитывается отдельно.',
      'Релизы для двух платформ',
      'В мае мы выпустили демоверсию для Android и ОС «Аврора». В июне подготовили сборки для 32- и 64-битных устройств на «Авроре».',
    ],
    links: [
      ['https://t.me/auroraosgames/141','Видеообзор в Telegram · @auroraosgames'],
      ['https://vk.ru/wall-211011274_25278','Видео в сообществе «ОС Аврора»'],
      ['https://github.com/top-it-090304/Double_win','Проект на GitHub'],
      ['https://github.com/top-it-090304/Double_win/releases/tag/auroraos-v03062026-9','Июньский релиз'],
    ],
  },
  {
    id: 'hologramma',
    name: 'Голограмма',
    category: ['Инженерия', 'Управление'],
    time: '12 декабря 2026',
    timeLabel: 'Показ на Большом демо',
    intro: 'Личный архив голосовых и текстовых историй с публикацией без имени автора.',
    status: 'Мобильное приложение · ИТ-Лаборатория «Проектим»',
    lead: 'Я руководил командой, которая разработала приложение для хранения личных историй. Сам доработал интерфейс на Flutter, вход через VK ID и серверную часть анонимной публикации.',
    role: 'Тимлид и разработчик',
    tools: 'Flutter, VK ID, Go, PostgreSQL',
    chapter: 'Доступ к записям',
    body: [
      'Пользователь записывает голосовое сообщение или набирает текст. Черновик хранится в личном архиве. Автор сам решает, отправлять ли его на модерацию.',
      'Для редактирования сервис проверяет владельца записи. После одобрения читатели видят историю в ленте и на карте без имени аккаунта.',
      'Пилот на Большом демо',
      'На Большом демо Лаборатории мы представили приложение. В карте продукта мы описали 64 сценария работы с приложением.',
    ],
    links: [
      ['https://anatoly-sobolev.github.io/gologramma-usm/usm.html', 'Карта продукта'],
      ['https://t.me/studentlabs/1290', 'Большое демо'],
    ],
  },
  {
    id: 'optimization',
    name: 'Методы оптимизации',
    category: ['Наука', 'Образование'],
    time: 'Осень 2026',
    intro: 'Практикум по оптимизации с пошаговыми расчётами и собственными данными.',
    status: 'Интерактивный практикум · 19 разделов',
    lead: 'Я разработал практикум, в котором можно проследить каждый шаг алгоритма. В учебной задаче о перевозках три изменения маршрута снижают стоимость доставки с 26 до 11 рублей.',
    role: 'Автор и разработчик',
    tools: 'JavaScript, Playwright',
    chapter: 'Транспортная задача',
    body: [
      'Два склада отправляют девять ящиков в два магазина. При изменении плана поставок нужно сохранить объём отгрузки с каждого склада и доставить каждому магазину его заказ.',
      'В исходном плане доставка двух ящиков стоит семь рублей. Если поменять их маршруты, стоимость снизится до двух рублей. За один шаг экономим пять рублей.',
      'Работа с собственными данными',
      'В браузере можно задать исходные данные и сверить промежуточные расчёты. В практикум также входят симплекс-метод, метод Гомори и сетевое планирование.',
    ],
    links: [
      ['https://anatoly-sobolev.github.io/optimization-calculator/', 'Открыть практикум'],
      ['https://github.com/Anatoly-Sobolev/optimization-calculator', 'Код на GitHub'],
    ],
  },
  {
    id: 'khlop',
    name: 'Хлоп-квадрат!',
    category: ['Инженерия'],
    time: '2026',
    intro: 'Головоломка для Android с двумя способами управления. Опубликована в RuStore.',
    status: 'Головоломка для Android',
    lead: 'Я разработал и выпустил в RuStore головоломку на Godot. Игрок размещает фигуры на поле 8 × 8 и освобождает заполненные строки и столбцы.',
    role: 'Автор и разработчик',
    tools: 'Godot, Android',
    chapter: 'Точность управления',
    body: [
      'При перетаскивании палец закрывает нужную клетку. Я добавил второй способ управления. Первым касанием игрок выбирает фигуру, вторым указывает место на поле.',
      'Один ход может заполнить строку и столбец одновременно. Алгоритм находит все заполненные линии до очистки поля, затем проверяет, куда поместятся оставшиеся фигуры.',
      'Игра без подключения к сети',
      'Игра работает без регистрации и доступа к интернету. Рекорды для каждого режима хранятся на устройстве.',
    ],
    links: [['https://www.rustore.ru/catalog/app/com.anatolysobolev.khlopkvadrat', 'Игра в RuStore']],
  },
  {
    id: 'hack-afisha',
    name: 'ХакАфиша',
    category: ['Инженерия'],
    time: 'Декабрь 2026',
    intro: 'Календарь хакатонов с местным временем регистрации и экспортом в iCalendar.',
    status: 'Календарь соревнований для студенческих команд',
    lead: 'Я собрал афишу с сортировкой по сроку подачи заявок. В карточке хакатона видны формат участия, требования к составу команды и время окончания регистрации.',
    role: 'Автор и разработчик',
    tools: 'Веб, iCalendar',
    chapter: 'Местное время регистрации',
    body: [
      'Срок подачи заявки может наступить задолго до начала хакатона. Поэтому при поиске соревнований я вывел на первый план дату закрытия регистрации.',
      'При переводе времени между часовыми поясами сервис учитывает и смену даты. Регистрация, которая закрывается поздно вечером в Москве, в Омске может завершиться уже на следующий день.',
      'Экспорт в календарь',
      'Выбранные соревнования сохраняются в браузере. Событие можно выгрузить в формате iCalendar, а условия участия сверить по ссылке на организатора.',
    ],
    links: [
      ['https://anatoly-sobolev.github.io/hack-afisha/', 'Открыть афишу'],
      ['https://github.com/Anatoly-Sobolev/hack-afisha', 'Код на GitHub'],
    ],
  },
  {
    id: 'english',
    name: 'My English Fluency',
    category: ['Образование'],
    time: 'Проект завершён',
    intro: 'Моя книга, видеокурс и статьи об английском. Около 15 тысяч подписок на пике проекта.',
    status: 'Образовательный проект',
    lead: 'Я написал книгу «Первые шаги в английском» для тех, кто учится самостоятельно. К ней записал восемь видеоуроков, а в статьях разбирал грамматику на примерах из живой речи.',
    role: 'Автор книги, статей и видеокурса',
    tools: 'Книга, статьи, видео',
    links: [...fluencyLinks],
  },
];
const pilot = {
  id: 'pilot',
  name: 'Разбор заявок в Лаборатории',
  role: 'ИТ-Лаборатория «Проектим»',
  time: 'Замысел',
  tools: 'Разбор входящих заявок',
  status: 'План пилота в Лаборатории',
  title: 'Разбор заявок с ИИ',
  lead: 'Предлагаю проверить, сократит ли ИИ время подготовки к первой встрече с заказчиком. Пилот пока не запущен.',
  chapter: 'Подготовка к встрече',
  body: [
    'Помощник выделяет из письма цель проекта, исходные данные и критерии приёмки. Недостающие сведения попадают в список вопросов к заказчику.',
    'Куратор сверяет выводы с письмом, исправляет неточности и выбирает вопросы для встречи.',
    'Критерии оценки',
    'На одних и тех же обезличенных заявках сравним время ручного разбора и работы с помощником. Отдельно учтём пропущенные требования и ошибочные выводы.',
  ],
  links: [],
};
const awards = [
  {
    id: 'tochka',
    publication: 'Игровые проекты на финале школы «Точка Входа»',
    date: '20 декабря 2026',
    category: 'Экспертиза',
    title: 'Председатель экспертной комиссии',
    event: 'Финал школы «Точка Входа»',
    details: 'Оценивал игровые проекты школьников на Godot после восьми недель разработки.',
    link: 'https://t.me/studentlabs/1298',
    source: 'ИТ-Лаборатория «Проектим»',
  },
  {
    id: 'big-demo',
    project: 'hologramma',
    date: '12–13 декабря 2026',
    category: 'Управление',
    title: 'Большое демо ИТ-Лаборатории «Проектим»',
    event: 'Защита студенческих проектов',
    details: 'Руководил командой проекта «Голограмма» и готовил наградные документы для участников демо.',
    link: 'https://t.me/studentlabs/1290',
    source: 'ИТ-Лаборатория «Проектим»',
  },
  {
    id: 'hack-in-home',
    project: 'hack-in-home',
    date: '4–6 декабря 2026',
    category: 'Награды',
    title: 'II место в кейсе Альфа-Банка',
    event: 'Всероссийский хакатон Hack iN Home · МГТУ «СТАНКИН»',
    details:
      'Капитан команды FiveDegrees. За одну ночь мы собрали прототип для выбора мер автоматизации при ограниченном бюджете.',
    link: 'https://shop.omgtu.ru/news/?eid=114352',
    source: 'ОмГТУ',
  },
  {
    id: 'gamejam',
    date: '4 декабря 2026',
    category: 'Выступления',
    title: 'Кейс по разработке игр для ОС «Аврора»',
    event: 'Региональный чемпионат GameJam',
    details: 'На открытии чемпионата представил участникам задание АНО «ИТ-лифт».',
    link: 'https://t.me/omp_edu/493',
    source: 'Aurora Education',
  },
  {
    id: 'sibadi',
    date: '2 декабря 2026',
    category: 'Выступления',
    title: 'Как ИИ-агенты меняют роль разработчика',
    event: 'Пленарное заседание СибАДИ',
    details:
      'Выступил с докладом о работе продуктовой команды на VI Международной научно-практической конференции «Цифровизация и кибербезопасность».',
    link: 'https://sibadi.org/news/Zavershilas%20VI%20megdynarodnya%20konferencia%20%22Cifrovizaciya%20i%20kiberbezopasnosti%20i%20tyrnir%20SibForce%20CTF%202026/',
    source: 'Официальный итог СибАДИ',
  },
  {
    id: 'round-table',
    date: '13 ноября 2026',
    category: 'Выступления',
    title: 'Практика студентов в ИТ-проектах',
    event: 'Круглый стол в «Школе 21»',
    details: 'Представил опыт ИТ-Лаборатории «Проектим» в дискуссии с представителями вузов и компаний.',
    link: 'https://t.me/studentlabs/1281',
    source: 'ИТ-Лаборатория «Проектим»',
  },
  {
    id: 'mos',
    project: 'karfogen',
    date: '23–25 октября 2026',
    category: 'Инженерия',
    title: 'Помощник для настройки 3D-печати',
    event: '«Открой#Моспром» · Karfogen',
    details: 'Разработал режим подбора параметров FDM-печати по одному запросу пользователя.',
    link: 'https://hackathon2026.otkroimosprom.ru/',
    source: '«Открой#Моспром»',
  },
  {
    id: 'warcraft',
    project: 'aurora',
    publication: 'Перенос стратегии Warcraft II на ОС «Аврора»',
    date: '17 сентября 2026',
    category: 'Управление',
    title: 'Warcraft II в финале «ДемоФеста»',
    event: 'Тимлид · Финал «ДемоФеста» · ИТ-Лаборатория «Проектим»',
    details:
      'Отвечал за архитектуру игрового проекта на Godot 4.4. Команда работала с двумя кампаниями, 28 миссиями и адаптацией управления под сенсорный экран.',
    link: 'https://habr.com/ru/articles/1096692/',
    source: 'Техническая статья на Хабре',
  },
  {
    id: 'uxwin',
    publication: 'Результаты первого регионального UX-хакатона',
    date: '27 мая 2026',
    category: 'Награды',
    title: 'Лучшая защита проекта',
    event: 'I региональный UX-хакатон',
    details:
      'С командой Primi gradus спроектировали мобильное приложение для изучения английского языка. Выиграли в номинации «Лучшее представление и защита проекта».',
    link: 'https://shop.omgtu.ru/news/?eid=101401',
    source: 'Новость ОмГТУ',
  },
  {
    id: 'mayhack',
    publication: 'Конференция и хакатон на форуме «ИТ. НАУКА. КРЕАТИВ»',
    date: '12–14 мая 2026',
    category: 'Награды',
    title: 'II место на региональном хакатоне',
    event: 'Форум «ИТ. НАУКА. КРЕАТИВ»',
    details:
      'В команде разрабатывал игру на Godot под ОС «Аврора» для хакатона «Цифровые технологии и автоматизация управления».',
    link: 'https://shop.omgtu.ru/news/?eid=101287',
    source: 'Отчёт ОмГТУ о форуме',
  },
  {
    id: 'mayconf',
    date: 'Май 2026',
    category: 'Выступления',
    title: 'Портирование игр на Godot под ОС «Аврора»',
    event: 'Доклад на XVII Всероссийской научно-практической конференции ОмГТУ',
    details: 'Выступил с докладом о разработке игр на Godot на конференции «Информационные технологии и автоматизация управления».',
    link: 'https://conferences.omgtu.ru/conference/IFORUM2026',
    source: 'ОмГТУ',
  },
  {
    id: 'honour',
    project: 'honour',
    publication: 'Видеообзор «Чести Авроры»',
    date: '10 апреля 2026',
    category: 'Награды',
    title: 'Победа в номинации «Визуально Вау»',
    event: '«Честь Авроры» · команда Double Win',
    details:
      'В команде занимался игровой логикой, сохранением заданий рабочих и сборками под Android и две архитектуры ОС «Аврора».',
    link: 'https://vk.ru/wall-211011274_25278',
    source: '«ОС Аврора» во ВКонтакте',
  },
  {
    id: 'digital-mvp',
    date: '2026',
    category: 'Награды',
    title: 'Победа в номинации «Лучший MVP»',
    event: 'Цифровой хакатон · Омск',
    details: 'Участник команды, получившей награду за минимально жизнеспособный продукт.',
    link: 'https://www.omgtu.ru/l/?eid=100697',
    source: 'ОмГТУ',
  },
  {
    id: 'infosoft',
    date: '15–19 сентября 2025',
    category: 'Награды',
    title: 'Награда за проработку идеи',
    event: '«Инфософт» · OM FEST',
    details: 'Вместе с командой победил в номинации «Глубокая проработка идеи цифрового решения».',
    link: 'https://shop.omgtu.ru/news/?eid=98900',
    source: 'ОмГТУ',
  },
];
const photos = [
  {
    file: 'sibadi-stage',
    title: 'Доклад на пленарном заседании СибАДИ',
    date: '2 декабря 2026',
    description: 'Анатолий Соболев представляет опыт ИТ-Лаборатории «Проектим». Кадр из видео СибАДИ.',
    link: 'https://t.me/omskdigit/3046',
  },
  {
    file: 'sibadi-hall',
    title: 'Зал конференции в СибАДИ',
    date: '2 декабря 2026',
    description: 'Участники конференции «Цифровизация и кибербезопасность». Снимок из альбома конференции.',
    link: awards.find((a) => a.id === 'sibadi').link,
  },
  {
    file: 'sibadi-audience',
    title: 'На пленарном заседании',
    date: '2 декабря 2026',
    description: 'Слушатели в аудитории СибАДИ. Снимок из альбома конференции.',
    link: awards.find((a) => a.id === 'sibadi').link,
  },
  {
    file: 'jam-talk',
    title: 'Открытие GameJam',
    date: '4 декабря 2026',
    description: 'Представляю участникам задание по разработке игры под ОС «Аврора».',
    link: 'https://t.me/studentlabs/1284',
  },
  {
    file: 'fivedegrees',
    title: 'Команда FiveDegrees',
    date: 'Декабрь 2026',
    description: 'Команда FiveDegrees в Омском государственном техническом университете.',
    link: 'https://shop.omgtu.ru/news/?eid=114352',
  },
  {
    file: 'roundtable',
    title: 'Круглый стол в «Школе 21»',
    date: '13 ноября 2026',
    description: 'Вместе с руководителем производства представили опыт ИТ-Лаборатории «Проектим».',
    link: 'https://t.me/studentlabs/1281',
  },
  {
    file: 'jam-wide',
    title: 'Зал чемпионата GameJam',
    date: '4 декабря 2026',
    description: 'Омск. Открытие регионального чемпионата по разработке игр.',
    link: 'https://t.me/studentlabs/1284',
  },
];
const clock = document.getElementById('clock');
const formatter = new Intl.DateTimeFormat('ru-RU', {
  timeZone: 'Asia/Omsk',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});
const updateTime = () => (clock.textContent = formatter.format(Date.now()));
updateTime();
setInterval(updateTime, 1000);
const $ = (s) => document.querySelector(s);
const svg = (name) => '<svg class="icon" aria-hidden="true"><use href="#' + name + '"/></svg>';
const external = ([href, title]) =>
  '<a class="text-link" href="' +
  href +
  '" target="_blank" rel="noopener noreferrer">' +
  title +
  svg('out') +
  '</a>';
const menu = $('.menu'),
  nav = $('#links'),
  dialog = $('#panel'),
  detail = $('#detail');
function showMenu(open) {
  if (open === nav.classList.contains('shown')) return;
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('shown', open);
  menu.innerHTML = svg(open ? 'close' : 'menu');
}
menu.onclick = () => {
  const opening = !nav.classList.contains('shown');
  showMenu(opening);
  if (opening) nav.querySelector('a').focus({preventScroll:true});
};
document.addEventListener('focusin', ({target}) => {
  if (!nav.contains(target) && target !== menu) showMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('shown')) {
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.menu')) showMenu(false);
});
let previous = null;
function panel(style, content) {
  if (!dialog.open) previous = document.activeElement;
  detail.innerHTML = content;
  dialog.className = style;
  document.body.classList.add('fixed');
  if (!dialog.open) dialog.showModal();
  dialog.querySelector('.dismiss').focus({ preventScroll: true });
  dialog.scrollTop = 0;
}
dialog.querySelector('.dismiss').onclick = () => dialog.close();
dialog.addEventListener('close', () => {
  document.body.classList.remove('fixed');
  detail.replaceChildren();
  if (previous?.isConnected) previous.focus({ preventScroll: true });
});
dialog.addEventListener('click', (e) => {
  const rect = dialog.getBoundingClientRect();
  if (
    e.target.closest('a[href="#top"]') ||
    (e.target === dialog &&
      (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom))
  )
    dialog.close();
});
document.querySelectorAll('[data-contact]').forEach(
  (el) =>
    (el.onclick = () => {
      panel('contacts', $('#contact-sheet').innerHTML);
      detail.querySelectorAll('a').forEach((link) => link.insertAdjacentHTML('beforeend', svg('out')));
    }),
);
$('#colophon').onclick = () => panel('site-info', $('#about-site').innerHTML);

function filters(node, labels, update) {
  const group = $(node);
  let current;
  function select(button) {
    if (button === current) return;
    current?.setAttribute('aria-pressed', 'false');
    current = button;
    current.setAttribute('aria-pressed', 'true');
    update(button === group.firstElementChild ? null : button.textContent);
  }
  for (const label of ['Все', ...labels]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => select(button);
    group.append(button);
  }
  const reset = () => select(group.firstElementChild);
  reset();
  return reset;
}

const reel = $('#reel');
const photoSrc = (file) => (/^photo-[a-f0-9]{64}$/.test(file) ? 'brand/' : 'assets/') + file + '.jpg';
function renderReel() {
  reel.innerHTML = photos.map(({file,title,date},i) =>
    `<button data-photo="${i}"><img loading="lazy" src="${photoSrc(file)}" alt="">
     <strong>${title}</strong><span>${date}</span></button>`).join('');
}
let photoNumber = 0, album = photos;
function showPhoto(n) {
  photoNumber = (n + album.length) % album.length;
  const p = album[photoNumber];
  const article = album === photos && Object.keys(reports).find((id) => reports[id].photos.includes(p.file));
  panel(
    'lightbox',
    '<figure><img src="' +
      photoSrc(p.file) +
      '" alt="' +
      p.title +
      '"><figcaption><div><h2 id="panel-title">' +
      p.title +
      '</h2><span>' +
      p.date +
      '</span><p>' +
      p.description +
      '</p>' +
      (article
        ? '<a class="text-link" href="' + reportRoute(article) + '">О событии ' + svg('arrow') + '</a>'
        : p.link ? external([p.link, 'Публикация о событии']) : '') +
      '</div>' +
      (album.length > 1 ? '<div class="film-nav">' + $('#photos .film-nav').innerHTML + '</div>' : '') +
      '</figcaption></figure>',
  );
}
document.addEventListener('click', (e) => {
  const photo = e.target.closest('[data-photo]');
  if (photo) {
    album = photo.dataset.album ? eventPhotos(photo.dataset.album) : photos;
    showPhoto(+photo.dataset.photo);
  }
  const dir = e.target.closest('[data-dir]');
  if (!dir) return;
  const step = Number(dir.dataset.dir);
  if (dialog.open) return showPhoto(photoNumber + step);
  const dist = reel.children[1].offsetLeft - reel.children[0].offsetLeft;
  const limit = reel.scrollWidth - reel.clientWidth;
  const gone = step > 0 && reel.scrollLeft >= limit - 1,
    back = step < 0 && reel.scrollLeft <= 1;
  reel.scrollTo({
    left: gone ? 0 : back ? limit : reel.scrollLeft + dist * step,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
});
dialog.addEventListener('keydown', (e) => {
  if (dialog.classList.contains('lightbox') && ['ArrowRight', 'ArrowLeft'].includes(e.key))
    showPhoto(photoNumber + (e.key === 'ArrowRight' ? 1 : -1));
});
