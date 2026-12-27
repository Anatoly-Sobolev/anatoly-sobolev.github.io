// Files are local. Images in the event archive are reused without a second copy.
const productMedia = {
  hermes: {
    credit: 'Демонстрационная версия приложения ИТ‑Лаборатории «Проектим» с вымышленными данными',
    frames: [
      ['hermes-worker.png', 'Задача', 'В карточке задачи разработчик сдаёт сборку на проверку или запрашивает помощь.'],
      ['hermes-review.png', 'Приёмка', 'В сводке руководитель может принять сборку или вернуть её на доработку.'],
      ['hermes-report.png', 'Отчёт', 'Разработчик и тестировщик сдали сборку, дизайнер — макет. В отчёте три участника и две принятые работы.'],
      ['hermes-sales.png', 'CRM', 'В разделе продаж видны запланированные звонки, компании без ответственного и договоры на проверке.'],
      ['hermes-agent.png', 'Журнал', 'Журнал показывает статус отправки. При отсутствии подтверждения агент не дублирует сообщение автоматически.'],
    ],
  },
  'hack-in-home': {
    credit: 'Прототип FiveDegrees',
    clipTitle: 'Почему изменился приоритет',
    clipCaption: 'Другой пример из прототипа. В журнале отчёта только 12 минут ожидания можно убрать. Поэтому программа выбирает сбор данных с экономией 18 минут. Запись команды ускорена в 1,6 раза.',
    frames: [
      ['process-map.png', 'Карта заявки', 'Из 313 минут работы и ожидания 120 уходят на очередь к руководителю. Это самый длинный оранжевый отрезок.', 'pilot-choice'],
      ['recommendation.png', 'Причина задержки', 'В карточке меры видны исходное время, допущение о сокращении очереди и риск для качества.'],
      ['optimization.png', 'Выбор мер', 'Аналитик задаёт бюджет в человеко-днях. Программа подбирает сочетание мер в пределах бюджета.'],
      ['kpi-comparison.png', 'Сравнение сценариев', 'Экран переводит модельный выигрыш в часы и деньги. Это прогноз на учебных данных.'],
    ],
  },
  warPlans: {
    credit: 'Схемы из статьи на Хабре',
    frames: [
      ['war-match.jpg', 'Сборка матча', 'Модуль Match соединяет ввод, ядро и отображение. Только ядро меняет ход матча.'],
      ['war-core.jpg', 'Игровое ядро', 'Приказы, расчёт пути, правила боя и ИИ работают с общими данными матча.'],
      ['war-render.jpg', 'Отрисовка', 'Render Sync передаёт изменения из ядра карте, миникарте, анимации и звуку.'],
      ['war-debt.jpg', 'Перегрузка', 'За длинный кадр копятся такты. Попытка догнать их все делает следующий кадр ещё длиннее.'],
    ],
  },
  aurora: {
    credit: 'Из статьи на Хабре', cover: [0],
    clipTitle: 'Обучение жестам на ОС «Аврора»',
    clipCaption: 'Двойное касание и выделение пехотинцев. Фрагмент из статьи на Хабре.',
    frames: [
      ['war-menu', 'Warcraft II на «Авроре»', 'Начало кампании, загрузка и настройки на экране телефона.'],
      ['war-training', 'Обучение жестам', 'Игрок учится выделять пехотинцев двойным касанием.', 'training'],
      ['war-touch', 'Матч на телефоне', 'Миникарта и команды по краям экрана, под большими пальцами.'],
      ['war-logic', 'Архитектура матча', 'Касания и сценарий миссии передают команды в одно ядро.'],
    ],
  },
  karfogen: {
    credit: 'Материалы команды Karfogen',
    frames: [
      ['print-slicer', 'Помощник в STE Slicer', 'Панель справа принимает запрос. Слева остаётся рабочее пространство инженера с настройками принтера.'],
      ['print-wheel', 'Колесо конвейера', 'Модель из тестового набора. У детали есть ось вращения, а отношение длины к диаметру составляет 0,42.'],
      ['print-logic', 'Обоснование выбора', 'Плагин показывает, почему предложил режим 5D, и перечисляет свойства альтернативных материалов.'],
      ['print-report', 'Расчёт слайсера', 'Для Enduse PA6 программа получила 6 ч 43 мин и 37 г. Это оценка до печати.'],
    ],
  },
  optimization: {
    credit: 'Практикум в браузере',
    frames: [
      ['op0', 'Первый план доставки', 'Из двух складов нужно развезти девять ящиков. На карте можно обменять маршруты и сразу проверить стоимость.', 'exchange'],
      ['op3', 'После трёх обменов', 'Стоимость снизилась с 26 до 11 рублей. В «Парк» по-прежнему едут четыре ящика, в «Мир» — пять.'],
      ['op4', 'Графический метод', 'В другой главе читатель выбирает, сколько льна и шёлка можно соткать на одном станке.'],
    ],
  },
  honour: {
    credit: 'Экраны Double Win', cover: [3],
    frames: [
      ['honour-island', 'Прибытие на остров', 'Рыцарь прибывает на архипелаг за редким ресурсом. Первый разговор у причала знакомит игрока с экспедицией.'],
      ['honour-castle', 'База экспедиции', 'В замке игрок нанимает отряд, улучшает постройки и готовит караван для Короны.'],
      ['honour-hire', 'Найм на базу', 'Лучник и копейщик усиливают отряд. Рабочему можно поручить добычу ресурсов в лагере.'],
      ['honour-combat', 'Поход', 'Пока герой исследует остров и сражается, на базе сохраняется выбранное поручение. При возвращении игра начислит ресурсы.'],
    ],
  },
  khlop: {
    credit: 'Экраны версии для RuStore', cover: [1,2], paired: true,
    frames: [
      ['square-start', 'Начало игры', 'С главного экрана игрок переходит к партии. Правила можно освоить за несколько ходов.'],
      ['square-move', 'Выбор фигуры', 'Внизу три фигуры. Чтобы получить следующий набор, нужно разместить на поле все три.'],
      ['square-combo', 'Собранная линия', 'Строки и столбцы, заполненные одним ходом, исчезают одновременно.'],
      ['square-clear', 'Чистое поле', 'Отдельный результат хода — поле полностью освободилось. Кадры показывают разные партии.'],
    ],
  },
  'hack-afisha': {
    credit: 'Снимки от 27 декабря 2026 года',
    frames: [
      ['af0', 'Поиск соревнования', 'Выбираю онлайн-участие, сохраняю подходящее событие и перехожу к срокам регистрации.', 'afisha'],
      ['af1', 'Избранное', 'У сохранённого соревнования видны численность команды, формат и крайний срок подачи заявки.'],
      ['af2', 'Календарь сроков', 'Список упорядочен по ближайшей дате. Время указано для Омска, в каждой строке есть переход к событию.'],
    ],
  },
  hologramma: {
    credit: 'Тестовый контур «Голограммы»', cover: [0,1], paired: true,
    frames: [
      ['stars', 'Карта историй', 'Открытые истории можно найти на звёздном небе. За каждой точкой — отдельная публикация.'],
      ['anonymous', 'Лента читателя', 'В тестовой публикации видны текст, дата и отклики. Имя автора скрыто.'],
      ['owner', 'Панель владельца', 'Владелец видит число созданных и опубликованных историй. Здесь показаны тестовые данные.'],
    ],
  },
  english: {
    credit: 'My English Fluency', paired: true, spreads: true,
    frames: [
      ['book-sounds.jpg', 'Зачем учить транскрипцию · стр. 6', 'С помощью транскрипции можно проверить произношение незнакомого слова по словарю.'],
      ['book-consonants.jpg', 'Согласные звуки · стр. 7', 'Пример со звуком [k] показывает, как родной язык влияет на произношение.'],
      ['book-articles.jpg', 'Артикли · стр. 32', 'В английском одно слово может выступать и существительным, и глаголом.'],
      ['book-indefinite.jpg', 'Неопределённый артикль · стр. 33', 'Сравните a drink и to drink. Слово то же, а роль в предложении меняется.'],
      ['book-negative.jpg', 'Отрицание · стр. 42', 'В этом упражнении нужно перенести русскую фразу в прошедшее время.'],
      ['book-grammar', 'Глагол to be · стр. 43', 'Три столбца показывают, как меняется порядок слов в вопросе, утверждении и отрицании.'],
      ['book-diary', 'Дневник прогресса · стр. 68', 'Читатель отмечает, какие конструкции удалось произнести без ошибок и в заданное время.'],
      ['book-drill', 'Упражнение I am here · стр. 69', 'Одну и ту же фразу нужно произнести с разными местоимениями, а затем поменять время.'],
    ],
  },
};

function frameFile(key) {
  if (key.endsWith('.jpg') || key.startsWith('hermes-')) return 'assets/cases/'+key;
  return key.endsWith('.png') ? 'assets/events/'+key : 'assets/cases/'+key+'.webp';
}
function frameImage(frame, eager=false) {
  return `<img src="${frameFile(frame[0])}" alt="${frame[1]}" decoding="async" loading="${eager?'eager':'lazy'}">`;
}
function cover(id, frame) {
  if (id === 'hermes' && frame == null) return '<div class="cover case-cover" data-product="hermes" aria-hidden="true"><img src="assets/hermes-system.svg" alt="" loading="lazy" decoding="async"></div>';
  if (id === 'english' && frame == null) return '<div class="cover case-cover" data-product="english" aria-hidden="true"><img src="assets/cases/book-cover.jpg" alt="" loading="lazy" decoding="async"></div>';
  const item = productMedia[id];
  const frames = frame == null ? item.cover || [0] : [frame].flat();
  return `<div class="cover case-cover${frames.length>1?' duo':''}${frame != null ? ' frame-preview' : ''}" data-product="${id}" aria-hidden="true">${frames.map(i=>frameImage(item.frames[i])).join('')}</div>`;
}
function caseViewer(id) {
  const {frames,credit} = productMedia[id];
  if (id === 'warPlans') return `<figure class="blueprint-view" data-product="warPlans" aria-label="${credit}">
    <div class="blueprint-keys" role="group" aria-label="Схемы Warcraft II">
      ${['Матч','Ядро','Отрисовка','Перегрузка'].map((name,i)=>`<button type="button" data-frame="${i}">${name}</button>`).join('')}
    </div>
    <div class="projection"></div>
    <figcaption aria-live="polite" aria-atomic="true"></figcaption>
  </figure>`;
  if (id === 'hermes') return `
    <figure class="viewer lab-tour" id="app-tour" data-product="hermes" tabindex="-1" aria-labelledby="tour-title">
      <h2 id="tour-title">Мобильная панель</h2>
      <div class="tour-scenes" role="group" aria-label="Экраны приложения">
        ${frames.map((frame,i)=>`<button type="button" data-frame="${i}">${frame[1]}${svg('arrow')}</button>`).join('')}
      </div>
      <div class="tour-stage"><div class="projection"></div></div>
      <figcaption aria-live="polite" aria-atomic="true"></figcaption>
      <div class="viewer-bar">
        <button type="button" class="round" data-skip="-1" aria-label="Предыдущий экран">${svg('back')}</button>
        <button type="button" class="round" data-skip="1" aria-label="Следующий экран">${svg('arrow')}</button>
      </div>
    </figure>`;
  return `<figure class="viewer" data-product="${id}" aria-label="Обзор проекта. ${credit}">
    <div class="projection"></div>
    <div class="viewer-bar">
      <div class="stills" role="group" aria-label="Экраны проекта">
        ${frames.map((f,i)=>`<button type="button" data-frame="${i}" aria-label="${i+1}. ${f[1]}">${frameImage(f)}</button>`).join('')}
      </div>
      <button type="button" class="round" data-skip="-1" aria-label="Предыдущий кадр">${svg('back')}</button>
      <button type="button" class="round" data-skip="1" aria-label="Следующий кадр">${svg('arrow')}</button>
    </div>
    <figcaption aria-live="polite" aria-atomic="true"></figcaption>
  </figure>`;
}
function videoFrame(file, name, poster) {
  return `<video controls playsinline muted preload="none" poster="${poster}" aria-label="${name}">
    <source src="assets/cases/${file}.mp4" type="video/mp4">
    <source src="assets/cases/${file}.webm" type="video/webm"></video>`;
}
function mountViewer(id, root = document.querySelector('#story .viewer')) {
  const {frames,credit,paired,spreads} = productMedia[id];
  const stage = root.querySelector('.projection');
  const thumbs = root.querySelectorAll('[data-frame]');
  let index = 0;
  function play(box) {
    const video = box.querySelector('video');
    if (video) video.play().catch(()=>{}); // Native controls stay available if autoplay is blocked.
  }
  function enlarge(movie=false) {
    const [key,caption,description,clip] = frames[index];
    const title = movie && productMedia[id].clipTitle || caption;
    const note = movie && productMedia[id].clipCaption || description;
    const content = movie ? videoFrame(clip,title,frameFile(key)) :
      `<button type="button" class="magnify" aria-label="Показать в полном размере" aria-pressed="false">${frameImage(frames[index],true)}</button>`;
    dialog.onkeydown=e=>keys(e,true);
    dialog.addEventListener('close',()=>{dialog.onkeydown=null},{once:true});
    panel('projection-dialog',`<figure><div class="projection-full">${content}</div>
      <figcaption><div><h2 id="panel-title">${title}</h2><p>${note}</p><small>${credit} · ${index+1} / ${frames.length}</small></div>
      <div class="viewer-bar"><button type="button" class="round" data-skip="-1" aria-label="Предыдущий кадр">${svg('back')}</button>
        <button type="button" class="round" data-skip="1" aria-label="Следующий кадр">${svg('arrow')}</button></div>
      </figcaption></figure>`);
    detail.querySelectorAll('[data-skip]').forEach(b=>b.onclick=()=>shift(+b.dataset.skip,true));
    const zoom = detail.querySelector('.magnify');
    if (zoom && clip) {
      const watch = document.createElement('button');
      watch.className = 'text-link watch-expanded';
      watch.textContent = 'Смотреть видео';
      watch.onclick=()=>enlarge(true);
      detail.querySelector('figcaption > div').append(watch);
    }
    if (zoom) zoom.onclick=()=>{
      const large = zoom.classList.toggle('actual');
      zoom.setAttribute('aria-pressed',String(large));
      zoom.setAttribute('aria-label',large?'Уместить в окне':'Показать в полном размере');
      zoom.parentElement.scrollTo(0,0);
    };
    if (movie) play(detail);
  }
  function shift(delta,expanded=false) {
    // The closed reader turns spreads. The full-screen view advances one page at a time.
    select(spreads && !expanded ? index-index%2 + 2*delta : index+delta);
    if (expanded) {
      enlarge(false);
      detail.querySelector(`[data-skip="${delta}"]`).focus({preventScroll:true});
    }
  }
  function select(n) {
    index = (n+frames.length)%frames.length;
    const frame = frames[index], [key,title,note,clip] = frame;
    const previewClip = id === 'aurora' && index === 0;
    const duo = !!paired && key!=='owner';
    const first = spreads ? index-index%2 : index;
    const other = frames[first+1] && frames[first+1][0]!=='owner' ? first+1 : first-1;
    stage.classList.toggle('duo',duo);
    const still = i=>`<button type="button" data-zoom="${i}" aria-label="Увеличить. ${frames[i][1]}">${frameImage(frames[i],true)}</button>`;
    stage.innerHTML = `<div class="projection-media">${still(first)}${duo?still(other):''}</div>
      <div class="projection-actions">
        ${clip || previewClip ? `<button type="button" class="play-clip"><i aria-hidden="true"></i>${previewClip ? 'Смотреть обучение' : 'Смотреть видео'}</button>` : ''}
        <button type="button" class="round expand" aria-label="Увеличить текущий кадр">${svg('plus')}</button>
      </div>`;
    stage.querySelectorAll('[data-zoom]').forEach(b=>b.onclick=()=>{
      const i=+b.dataset.zoom;
      if (i!==index) { thumbs[spreads ? Math.floor(i/2) : i].focus({preventScroll:true}); select(i); }
      enlarge();
    });
    stage.querySelector('.expand').onclick=()=>enlarge();
    if (clip || previewClip) stage.querySelector('.play-clip').onclick=()=>{
      if (previewClip) {
        const videoIndex = frames.findIndex(frame=>frame[3]);
        select(videoIndex);
        thumbs[videoIndex].focus({preventScroll:true});
      }
      enlarge(true);
    };
    thumbs.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.frame===first)));
    if (spreads) {
      root.querySelector('figcaption').innerHTML = fluencyCaption(first/2);
      return;
    }
    root.querySelector('figcaption').innerHTML=`<strong>${title}</strong><span>${note}</span><small>${credit}</small>`;
  }
  thumbs.forEach(btn=>btn.onclick=()=>select(+btn.dataset.frame));
  root.querySelectorAll('[data-skip]').forEach(b=>b.onclick=()=>shift(+b.dataset.skip));
  function keys(event,expanded) {
    if (event.target.closest('video,.actual') || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key!=='ArrowLeft' && event.key!=='ArrowRight') return;
    event.preventDefault();
    shift(event.key==='ArrowRight'?1:-1,expanded);
    if (!expanded) thumbs[spreads ? Math.floor(index/2) : index].focus({preventScroll:true});
  }
  root.onkeydown=e=>keys(e,false);

  let origin;
  stage.addEventListener('touchstart', e=>{
    origin=e.touches.length===1 ? e.touches[0] : null;
  },{passive:true});
  stage.addEventListener('touchcancel', ()=>{origin=null});
  stage.addEventListener('touchend', e=>{
    if (!origin) return;
    const dx=e.changedTouches[0].clientX-origin.clientX, dy=e.changedTouches[0].clientY-origin.clientY;
    if (Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.5) {
      if(e.cancelable)e.preventDefault();
      shift(dx<0?1:-1);
    }
    origin=null;
  },{passive:false});
  select(0);
}
