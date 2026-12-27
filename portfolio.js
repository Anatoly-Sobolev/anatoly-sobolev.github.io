// Редакционная выборка материалов Brand. Внешние ссылки взяты из growth_portfolio.
// Только согласованный текст и публичная подпись. Черновики хранятся вне сайта.
// Поля записи и связь с проектом описаны в site-lab/README.md.
const references = [];

const referenceSamples = [];

const works = [
  {
    id: 'labchik',
    name: 'Лабчик',
    category: ['Инженерия', 'Управление'],
    time: 'ИТ-лаборатория «Проектим»',
    role: 'Исполнительный директор',
    tools: 'Hermes Agent, Python, SQLite, React',
    status: 'Лабчик · ИИ-агент «Проектима»',
    intro: 'Как я связал Telegram, задачи и CRM «Проектима» с помощью ИИ‑агента на базе Hermes.',
    title: 'Можно закрывать задачу?',
    lead: 'Разработчик написал в чат «готово». Отлично. А я эту работу уже принял? Покажу, как Лабчик отличает сдачу задачи от её приёмки.',
    chapter: 'Что я поручил агенту',
    body: [
      'Я руковожу ИТ-лабораторией «Проектим». У нас есть рабочие чаты, база задач и CRM. Мне важно за минуту выяснить, кто ждёт моего ответа, где застряла работа и с кем из заказчиков уже связались.',
      'Для этого я внедряю в наши процессы агента на базе Hermes. Мы зовём его Лабчиком. Я разделил работу между агентом и кодом. Лабчик разбирает, о чём договорились в чате. Дальше программа сверяет автора, задачу и порядок событий. Иначе я рискую принять работу, которую ещё даже не видел.',
      'Что я вижу с телефона',
      'Сданная задача попадает ко мне на проверку. Могу принять её, оставить пометку или поручить Лабчику уточнить причину задержки по другой задаче. У менеджера по продажам свой экран с закреплёнными компаниями. А когда я открываю отчёт, одна принятая работа считается один раз, сколько бы человек ею ни занимались.',
    ],
    links: [['https://github.com/NousResearch/hermes-agent', 'Исходный код Hermes Agent']],
  },
  {
    id: 'aurora',
    name: 'Warcraft II на ОС «Аврора»',
    category: ['Управление', 'Инженерия'],
    time: '«Проектим»',
    intro: 'Две кампании, 28 миссий и борьба за каждый кадр на телефоне.',
    role: 'Тимлид и разработчик',
    tools: 'Godot 4.4, ОС «Аврора»',
    status: 'Тимлид · Финал «ДемоФеста»',
    title: 'Как ускорить Warcraft II?',
    projectEvent: 'warcraft',
    lead: 'Карта дёргается, а отряд идёт с прежней скоростью. Как так? Когда мы переносили игру на «Аврору», я разделил время матча и время отрисовки.',
    chapter: 'Зачем нам своё ядро',
    body: [
      'В «Проектиме» я руководил командой из шести человек. Нам предстояло перенести Warcraft II на ОС «Аврора». Я начал с вопроса, что останется от игры, если вообще выключить экран. Оказалось, почти всё. Рабочий всё так же должен донести золото до ратуши.',
      'Мы заново собрали логику на Godot 4.4. Для каждой механики разбирали с ИИ, где в Lua у Wargus записаны параметры и как с ними работает код Stratagus на C++. Агент готовил реализацию и тесты. Мы проверяли поведение и следили, чтобы правила игры оставались в ядре.',
      '28 миссий за два с половиной месяца',
      'Мы перенесли две кампании по 14 миссий, за людей и за орков. Проверили игру на F+ T1100, KVADRAT_T и AYYA T1. На больших картах слабые устройства всё ещё проседают. В Омске проект вошёл в четвёрку финалистов «ДемоФеста».',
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
    intro: 'Как решить, что автоматизировать в первую очередь',
    role: 'Капитан FiveDegrees',
    tools: 'Python, целочисленная оптимизация',
    status: 'Прототип · Hack iN Home II',
    title: 'Куда уходят пять часов?',
    lead: 'В примере Альфа-Банка заявка проходит обработку за 313 минут. С ней работают всего 68. Остальные 245 она лежит в очереди.',
    chapter: 'Где застряла заявка?',
    body: [
      'На хакатоне СТАНКИН нам дали бюджет и предложили выбрать, что автоматизировать. Допустим, мы вдвое ускорим сверку реквизитов. А сколько минут от этого выиграет человек, который ждёт решения?',
      'Я был капитаном FiveDegrees. Разделил работу на пятерых, выбрал методы оптимизации, связал модули и доработал интерфейс. Задачу выбора мер мы свели к целочисленной оптимизации. У каждой меры есть цена и выигрыш во времени. Нужно подобрать сочетание, на которое хватит денег.',
      'Второе место в кейсе Альфа-Банка',
      'К пяти утра прототип был готов. Тарлан Назаров показал жюри, как меняется время обработки при разном наборе мер. Цифры в примере взяты из задачи хакатона. Эффект в самом банке мы не измеряли.',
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
    status: 'ИИ-агент · Прототип хакатона',
    intro: 'Как ИИ-агент подбирает настройки 3D-печати и объясняет свой выбор',
    title: 'От одного запроса к настройкам печати',
    lead: 'Мне нужно колесо для конвейера. Нагрузка до 18 кг, допуск отверстия под вал — десятая доля миллиметра. Этого уже хватит, чтобы выбрать пластик и режим печати?',
    chapter: 'Кто выбирает материал?',
    body: [
      'На хакатоне «Открой#Моспром» мы делали плагин для STE Slicer. В слайсере десятки настроек. Меня интересовало, сколько из них можно подобрать, если человек просто опишет, для чего ему деталь.',
      'Я отвечал за режим одного запроса. Модель разбирает описание и через MCP обращается к инструментам слайсера. Код проверяет геометрию, сверяет требования со свойствами материалов и возвращает причины выбора. Их я и показываю вместе с рекомендацией.',
      'Осталось напечатать',
      'Мы проверяли правила подбора на семи тестовых деталях. Для колеса слайсер насчитал 6 часов 43 минуты и 37 граммов материала. А выдержит ли колесо нагрузку, покажут пробная печать и проверка у технолога.',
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
    lead: 'Я отправил рабочих за рудой, передумал и велел им добывать дерево. Потом закрыл игру. С чем они встретят меня после загрузки?',
    chapter: 'Куда делась моя руда?',
    body: [
      'Для программы ТОП-ИТ в ОмГТУ мы с командой Double Win сделали ролевую игру. Пока рыцарь изучает архипелаг, в лагере готовят караван. Часть игры проходит там, где самого героя сейчас нет.',
      'Я занимался логикой, сохранениями и мобильными сборками. Поручение записываю в момент, когда игрок его меняет. При загрузке рабочие получают последнее задание. А шахта даёт свою руду независимо от того, чем они заняты.',
      'Сборки для двух платформ',
      'В апреле команда получила награду «Визуально Вау». В мае мы выпустили демоверсию для Android и «Авроры», в июне подготовили версии для 32- и 64-битных устройств с ОС «Аврора».',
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
    category: ['Инженерия'],
    time: '12 декабря 2026',
    intro: 'Мобильное приложение для личных историй',
    title: 'Как поделиться историей без имени?',
    lead: 'Я могу опубликовать историю без имени. А как тогда приложение поймёт, что именно мне можно дать её отредактировать?',
    role: 'Разработчик в команде',
    tools: 'Flutter, VK ID, Go, PostgreSQL',
    chapter: 'Чей это черновик?',
    body: [
      'В «Голограмме» человек записывает голос или набирает текст. Он может оставить историю у себя, а может отправить её на модерацию. В обоих случаях у черновика есть владелец.',
      'Я дорабатывал интерфейс на Flutter, вход через VK ID и серверную часть анонимной публикации. При входе нам нужно понять, кто открыл свой архив. Когда отдаём одобренную историю в общую ленту, имя автора там уже ни к чему.',
      'Что показали на Большом демо',
      'Мы представили пилот в «Проектиме». Опубликованные истории можно читать в ленте и находить на карте. В карте продукта мы описали 64 сценария работы с приложением.',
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
    intro: 'Практикум с пошаговыми решениями в браузере',
    title: 'Как доставить девять ящиков дешевле?',
    lead: 'Девять ящиков, два склада и два магазина. За доставку насчитали 26 рублей. Я трижды поменяю маршруты и привезу всем ровно столько же за 11.',
    role: 'Автор и разработчик',
    tools: 'JavaScript, Playwright',
    chapter: 'Откуда взялись 15 рублей?',
    body: [
      'Я делал практикум по методам оптимизации. Вывести в конце правильный ответ просто. А как показать тот самый шаг, на котором вдруг стало дешевле?',
      'Взял два ящика с разных складов и поменял им адреса. Раньше я платил за эти рейсы три и четыре рубля, теперь плачу по рублю. Выиграл пять. На этом примере я и предлагаю разобраться, что можно менять в транспортной задаче.',
      '19 разделов практикума',
      'В браузере можно ввести свои данные и пройти вычисления по шагам. Так я разобрал и другие темы, включая симплекс-метод, метод Гомори и сетевое планирование.',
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
    intro: 'Логическая игра для Android, выпущенная в RuStore',
    title: 'Три фигуры на поле 8 × 8',
    lead: 'Куда положить третью фигуру? Можно освободить сразу две линии. Главное, чтобы на поле осталось место для следующей тройки.',
    role: 'Автор и разработчик',
    tools: 'Godot, Android',
    chapter: 'Палец всё закрыл',
    body: [
      'Когда я делал головоломку для телефона, обнаружилась занятная проблема. Мне нужно точно попасть в клетку, а я её закрыл собственным пальцем. Поэтому оставил перетаскивание и добавил второй способ. Касаюсь фигуры, затем места на поле.',
      'С проверкой хода тоже есть тонкость. Если сначала стереть строку, можно потерять заполненный столбец на пересечении. Я проверяю все линии за один ход, убираю их вместе и только потом ищу место для оставшихся фигур.',
      'Игра в RuStore',
      'Я выпустил «Хлоп-квадрат!» для Android. Можно играть без сети и регистрации. Рекорды для каждого режима хранятся на телефоне.',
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
    lead: 'Допустим, хакатон через месяц, а регистрация заканчивается сегодня. Какую из двух дат мне хочется увидеть первой?',
    role: 'Автор и разработчик',
    tools: 'Веб, iCalendar',
    chapter: 'В Омске уже понедельник',
    body: [
      'Когда я собираю команду, сначала выясняю три вещи. Сколько человек можно взять, получится ли участвовать из Омска и сколько времени у меня осталось на заявку.',
      'Я вынес ответы в карточку соревнования и отсортировал афишу по ближайшему сроку. С часами пришлось заодно переводить и дату. Поздний московский вечер в Омске приходится уже на следующий день.',
      'Срок в моём календаре',
      'Я сделал избранное в браузере и выгрузку события в формате iCalendar. Теперь можно сохранить дату, а перед заявкой перейти из карточки к правилам организатора.',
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
    time: 'До 2026 года',
    intro: 'Авторские разборы грамматики и книга по английскому',
    title: 'Как заметить правило в живой речи?',
    lead: 'Я люблю музыку. Я люблю играть. Вроде бы я дважды ответил на один и тот же вопрос. А что изменится, если сказать это по-английски?',
    role: 'Автор проекта',
    tools: 'Книга, статьи, видео',
    chapter: 'Зачем нужен герундий?',
    body: [
      'Мне нравится брать знакомую фразу и менять в ней по одному слову. Сразу видно, какую работу выполняет каждое из них. Так я объяснял читателям, зачем в английском нужен герундий.',
      'В книге я предложил читателю проделать похожий опыт самому. Взять одну фразу, поменять лицо и время, задать вопрос. А потом заглянуть в дневник прогресса и отметить, что уже получается без подсказки.',
      'Книга в свободном доступе',
      'Я собрал упражнения в книгу, выпустил видео и опубликовал разборы грамматики на трёх площадках — Пикабу, ВКонтакте и Telegram.',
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
  name: 'Разбор заявок в «Проектиме»',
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
