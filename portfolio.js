// Редакционная выборка материалов Brand. Внешние ссылки взяты из growth_portfolio.
// Только согласованный текст и публичная подпись. Черновики хранятся вне сайта.
// Поля записи и связь с проектом описаны в site-lab/README.md.
const references = [];

const referenceSamples = [];

const works = [
  {
    id: 'optimization',
    name: 'Методы оптимизации',
    category: ['Наука', 'Образование'],
    time: 'Осень 2026',
    intro: 'Практикум с пошаговыми решениями в браузере',
    title: 'Как доставить девять ящиков дешевле?',
    lead: 'Два склада и два магазина. За три обмена можно сократить стоимость доставки с 26 до 11 рублей, сохранив объём заказа.',
    role: 'Автор и разработчик',
    tools: 'JavaScript, Playwright',
    body: [
      'В задаче по оптимизации можно получить правильное число и так и не понять, откуда оно взялось. В практикуме я показываю, как меняется решение на каждом шаге.',
      'Для первого задания я выбрал доставку. Если один ящик поменять на другой между двумя маршрутами, склады отдадут столько же, магазины получат заказ целиком, а сумма изменится. На карте видно, откуда взялась экономия.',
      'От примера к своим данным',
      'Я собрал 19 разделов. Среди них симплекс-метод, метод Гомори, транспортная задача и сетевое планирование. Вводишь свои данные, строишь график и проверяешь ход вычислений.',
    ],
    links: [
      ['https://anatoly-sobolev.github.io/optimization-calculator/', 'Открыть практикум'],
      ['https://github.com/Anatoly-Sobolev/optimization-calculator', 'Код на GitHub'],
    ],
  },
  {
    id: 'hack-in-home',
    name: 'AI Process Architect',
    category: ['Управление', 'Инженерия'],
    time: '4–6 декабря 2026',
    intro: 'Как решить, что автоматизировать в первую очередь',
    role: 'Капитан FiveDegrees',
    tools: 'Python, целочисленная оптимизация',
    status: 'Прототип · Hack iN Home II',
    title: 'Куда уходят пять часов?',
    lead: 'На обработку заявки уходит 313 минут. Из них 245 минут она просто ждёт. Что сильнее сократит время обработки?',
    body: [
      'На хакатоне СТАНКИН мы работали над кейсом Альфа-Банка. Нужно было определить, где заявка задерживается, и выбрать, на что потратить ограниченный бюджет.',
      'Нас было пятеро, а на разработку оставалась одна ночь. Я распределил задачи, выбрал методы оптимизации, связал модули и доработал интерфейс. К пяти утра у нас был рабочий прототип. Защиту взял на себя Тарлан Назаров.',
      'Второе место в кейсе Альфа-Банка',
      'Мы показали, как аналитик может сравнить меры по стоимости и ожидаемому выигрышу во времени. Это учебные данные хакатона. Измерений эффекта в банке у нас нет.',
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
    id: 'aurora',
    name: 'Warcraft II на ОС «Аврора»',
    category: ['Управление', 'Инженерия'],
    time: '«Проектим»',
    intro: 'Руководил командой из шести человек. Мы перенесли 28 миссий и адаптировали управление для сенсорного экрана.',
    role: 'Тимлид и разработчик',
    tools: 'Godot 4.4, ОС «Аврора»',
    status: 'Тимлид · Финал «ДемоФеста»',
    title: 'Как играть без мыши?',
    projectEvent: 'warcraft',
    lead: 'В классической стратегии у игрока есть две кнопки мыши и клавиатура. На телефоне все команды нужно отдавать пальцами.',
    body: [
      'В «Проектиме» мы взялись за адаптацию Warcraft II для мобильной ОС «Аврора». Запустить старую версию в эмуляторе было бы проще. Но тогда игроку пришлось бы попадать пальцем в элементы интерфейса, рассчитанные на курсор.',
      'Я руководил командой из шести человек. У нас было три разработчика, дизайнер, менеджер и тестировщик. На активную разработку ушло около двух с половиной месяцев. Мы отделили логику игры от интерфейса. Это позволило проверять движение и бой, пока экран ещё менялся.',
      'Две кампании и 28 миссий',
      'Мы проверили сборки на трёх устройствах с ОС «Аврора». На больших картах слабые устройства всё ещё теряли в производительности. Проект вошёл в четвёрку финалистов «ДемоФеста» в Омске.',
    ],
    links: [
      ['https://habr.com/ru/articles/1096692/', 'Мой разбор на Хабре'],
      ['https://vk.ru/wall-211011274_27076','«ОС Аврора» о тимлиде проекта'],
      ['https://t.me/studentlabs/1272','Финал «ДемоФеста»'],
    ],
  },
  {
    id: 'karfogen',
    name: 'Karfogen',
    category: ['Инженерия'],
    time: 'Октябрь 2026',
    role: 'Разработчик режима одного запроса',
    tools: 'Python, MCP, STE Slicer',
    status: 'ИИ-агент · Прототип хакатона',
    intro: 'Как ИИ-агент подбирает настройки 3D-печати и объясняет свой выбор',
    title: 'От одного запроса к настройкам печати',
    lead: 'Человек описывает деталь. Помощник обращается к программе подготовки печати и показывает, как из требований получились конкретные настройки.',
    body: [
      'В STE Slicer десятки параметров. На хакатоне «Открой#Моспром» наша команда сделала плагин, который помогает пройти путь от модели детали до проекта печати.',
      'Я реализовал режим работы по одному запросу. Языковая модель разбирает задачу и вызывает инструменты слайсера. Код проверяет геометрию, сопоставляет требования со свойствами доступных материалов и возвращает причины выбора. Их можно показать пользователю.',
      'Где заканчивается проверка',
      'В прототипе правила подбора построены на семи тестовых деталях. Слайсер рассчитывает время и расход, а реальное качество детали можно оценить после пробной печати и проверки технологом.',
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
    intro: 'Мобильная ролевая игра про экспедицию, лагерь и караваны',
    role: 'Разработчик Double Win',
    tools: 'Godot 4.4, GDScript, Android, ОС «Аврора»',
    status: 'Мобильная игра · Double Win',
    title: 'Что помнит лагерь, когда игрок уходит?',
    lead: 'Пока рыцарь исследует архипелаг, рабочие в лагере собирают ресурсы. Игрок может закрыть приложение в походе. При возвращении игра должна учесть последнее поручение.',
    body: [
      'Мы сделали ролевую игру для программы ТОП-ИТ в ОмГТУ. Корона ждёт караван с редким ресурсом. Игрок решает, кого нанять, что улучшить в лагере и какие запасы оставить отряду.',
      'Я занимался игровой логикой, сохранениями и мобильными сборками. Когда игрок меняет задание, игра сразу сохраняет выбор для базы. При загрузке рабочие получают это задание, а при возвращении героя оно определяет, какой ресурс добавить.',
      'Две архитектуры ОС «Аврора»',
      'В апреле Double Win получила командную награду «Визуально Вау». В мае вышла демоверсия для Android и «Авроры», в июне мы опубликовали сборки для 32- и 64-битных устройств.',
    ],
    links: [
      ['https://t.me/auroraosgames/141','Видеообзор в Telegram · @auroraosgames'],
      ['https://vk.ru/wall-211011274_25278','Видео в сообществе «ОС Аврора»'],
      ['https://github.com/top-it-090304/Double_win','Проект на GitHub'],
      ['https://github.com/top-it-090304/Double_win/releases/tag/auroraos-v03062026-9','Июньский релиз'],
    ],
  },
  {
    id: 'khlop',
    name: 'Хлоп-квадрат!',
    category: ['Инженерия'],
    time: '2026',
    intro: 'Логическая игра для Android, выпущенная в RuStore',
    title: 'Три фигуры на поле 8 × 8',
    lead: 'Нужно разместить три фигуры и оставить место для следующего набора. Один удачный ход может освободить сразу и строку, и столбец.',
    role: 'Автор и разработчик',
    tools: 'Godot, Android',
    body: [
      'На маленьком экране палец закрывает клетки как раз тогда, когда нужно точно положить фигуру. Поэтому я предусмотрел два способа управления. Можно перетащить фигуру или по очереди коснуться фигуры и места на поле.',
      'После хода игра проверяет строки и столбцы вместе, убирает заполненные линии и только затем проверяет, есть ли место для остальных фигур. Следующий набор появляется после третьего хода.',
      'Партия без подключения к сети',
      'Я выпустил игру в RuStore. Играть и сравнивать свои результаты можно без регистрации. Для разных режимов рекорды хранятся на устройстве отдельно.',
    ],
    links: [['https://www.rustore.ru/catalog/app/com.anatolysobolev.khlopkvadrat', 'Игра в RuStore']],
  },
  {
    id: 'hack-afisha',
    name: 'ХакАфиша',
    category: ['Инженерия'],
    time: 'Декабрь 2026',
    intro: 'Календарь соревнований для студенческих команд',
    title: 'Когда собирать команду?',
    lead: 'У соревнования две важные даты. До одной нужно успеть зарегистрироваться, к другой — подготовить команду. Для участника из Омска часы тоже имеют значение.',
    role: 'Автор и разработчик',
    tools: 'Веб, iCalendar',
    body: [
      'Чтобы решить, стоит ли собирать команду, нужно знать, сколько в ней может быть человек, можно ли участвовать из Омска и когда закроется регистрация.',
      'Я вынес в карточку размер команды, формат участия и срок подачи. В календаре события идут по ближайшему сроку. Время показываю по Омску, чтобы поздний московский вечер не остался в расписании накануне реальной даты.',
      'Отбор и напоминание',
      'Избранное сохраняется в браузере. Для календаря я формирую файл .ics. Перед подачей заявки участник может открыть правила организатора и сверить дату.',
    ],
    links: [
      ['https://anatoly-sobolev.github.io/hack-afisha/', 'Открыть афишу'],
      ['https://github.com/Anatoly-Sobolev/hack-afisha', 'Код на GitHub'],
    ],
  },
  {
    id: 'hologramma',
    name: 'Голограмма',
    category: ['Инженерия'],
    time: '12 декабря 2026',
    intro: 'Мобильное приложение для личных историй',
    title: 'Как поделиться историей без имени?',
    lead: 'Автор записывает голос или набирает текст, проверяет черновик и решает, оставить ли историю в личном архиве или отправить на публикацию.',
    role: 'Разработчик в команде',
    tools: 'Flutter, VK ID, Go, PostgreSQL',
    body: [
      'Приложению нужно знать, кому принадлежит черновик. Читателю в общей ленте достаточно самой истории. Для этого пришлось разделить вход в аккаунт и показ сведений об авторе.',
      'В команде я дорабатывал интерфейс на Flutter, вход через VK ID и серверную часть анонимной публикации. После модерации доступные всем истории можно читать в ленте и находить на карте.',
      'Пилот на Большом демо',
      'Мы представили приложение в «Проектиме». В карте продукта описали 64 пользовательские истории. Это сценарии использования, по которым команда планировала работу.',
    ],
    links: [
      ['https://anatoly-sobolev.github.io/gologramma-usm/usm.html', 'Карта продукта'],
      ['https://t.me/studentlabs/1290', 'Большое демо'],
    ],
  },
  {
    id: 'english',
    name: 'My English Fluency',
    category: ['Образование'],
    time: 'До 2026 года',
    intro: 'Авторские разборы грамматики и книга по английскому',
    title: 'Как заметить правило в живой речи?',
    lead: 'В книге я ставлю рядом несколько вариантов одной фразы. По тому, что в них меняется, можно увидеть механизм вопроса или отрицания.',
    role: 'Автор проекта',
    tools: 'Книга, статьи, видео',
    body: [
      'Зачем в английском нужен герундий? В одном из разборов я начал с этого вопроса. Если понять, какую задачу решает конструкция, проще заметить её в обычной речи.',
      'В книге я добавил дневник прогресса. Читатель берёт одну фразу, меняет лицо и время, строит вопросы и отрицания. Закончив упражнение, отмечает, что уже получается без подсказки.',
      'Отдельные разборы и книга',
      'Я писал материалы по английской грамматике для Пикабу, ВКонтакте и Telegram, выпускал видео и выложил книгу в свободный доступ.',
    ],
    links: [
      ['https://pikabu.ru/story/zachem_na_samom_dele_nuzhen_gerundiy_7819875', 'Пример разбора'],
      ['https://drive.google.com/file/d/1H_apxGHpt6S0pO7EcjZ2ZIZWA9kLA1hx/view', 'Книга'],
      ['https://t.me/myEnglishfluency', 'Канал проекта'],
    ],
  },
];
const pilot = {
  id: 'pilot',
  name: 'ИИ в работе лаборатории',
  role: 'Предложение для «Проектима»',
  time: 'Замысел',
  tools: 'Разбор входящих заявок',
  status: 'Предложение · Пока не внедрено',
  title: 'Чего не хватает в заявке?',
  lead: 'Заказчик описывает идею своими словами. Как помочь куратору увидеть, какие вопросы нужно задать до начала работы?',
  body: [
    'Хочу проверить, может ли ИИ ускорить разбор входящих заявок в «Проектиме». Для первой пробы я бы выбрал короткий этап до встречи с заказчиком.',
    'Помощник выделяет задачу, исходные данные и критерий готовности. Если в письме чего-то нет, он оставляет вопрос. Куратор сверяет черновик с оригиналом и сам решает, что уточнить.',
    'Как проверить пользу',
    'На обезличенных примерах стоит сравнить время разбора вручную и с помощником. Отдельно посчитать, сколько важных деталей пропущено и сколько утверждений пришлось исправить. По этим данным можно решить, стоит ли продолжать пилот.',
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
    source: 'ИТ-лаборатория «Проектим»',
  },
  {
    id: 'big-demo',
    project: 'hologramma',
    date: '12–13 декабря 2026',
    category: 'Управление',
    title: 'Большое демо «Проектима»',
    event: 'Защита студенческих проектов',
    details: 'Готовил наградные документы для участников и тех, кто помогал проектам.',
    link: 'https://t.me/studentlabs/1290',
    source: 'ИТ-лаборатория «Проектим»',
  },
  {
    id: 'hack-in-home',
    project: 'hack-in-home',
    date: '4–6 декабря 2026',
    category: 'Награды',
    title: 'II место в кейсе Альфа-Банка',
    event: 'Hack iN Home · команда FiveDegrees',
    details:
      'Как капитан команды готовил техническую защиту прототипа для выбора мер автоматизации при ограниченном бюджете.',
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
    details: 'Представил опыт ИТ-лаборатории «Проектим» в дискуссии с представителями вузов и компаний.',
    link: 'https://t.me/studentlabs/1281',
    source: 'ИТ-лаборатория «Проектим»',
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
    event: 'Тимлид · Финал «ДемоФеста» · «Проектим»',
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
    description: 'Анатолий Соболев представляет опыт ИТ-лаборатории «Проектим». Кадр из видео СибАДИ.',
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
    description: 'Вместе с руководителем производства представили опыт ИТ-лаборатории «Проектим».',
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
