const featuredReports = ['sibadi', 'warcraft', 'hack-in-home', 'gamejam'];
const eventRecord = (id) => awards.find((a) => a.id === id);
const eventPhotos = (id) => reports[id].photos.map((file) => photos.find((p) => p.file === file));
const reportRoute = (id, part = '') => '#event/' + id + (part ? '/' + part : '');
const mediaImage = (file, alt = '') =>
  '<img src="' + photoSrc(file) + '" alt="' + alt + '" loading="lazy" decoding="async">';

// The manual portfolio remains usable offline, including when a feed is missing or empty.
function mergePortfolio(items) {
  const escape = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  const extra = [];
  const seen = new Set();
  for (const row of Array.isArray(items) ? items : []) {
    if (!row || typeof row.id !== 'string' || !/^[a-z0-9][a-z0-9-]{0,62}$/.test(row.id) ||
        row.id in Object.prototype || seen.has(row.id) || !Array.isArray(row.links) || !Array.isArray(row.photos)) continue;
    seen.add(row.id);
    const links = row.links.filter((pair) => Array.isArray(pair) && pair.length === 2 &&
      pair.every((s) => typeof s === 'string') && /^https:\/\/[^\s<>"\\]+$/.test(pair[0]) &&
      URL.canParse(pair[0])).map(([url, name]) => [escape(url), escape(name)]);
    if (row.type === 'project') {
      const work = works.find((w) => w.id === row.id);
      if (work) work.links.push(...links.filter(([url]) => !work.links.some(([u]) => u === url)));
      continue;
    }
    let event = eventRecord(row.id);
    if (!event && row.type === 'new') {
      if (![row.title, row.role, row.body, row.date, row.category].every((v) => typeof v === 'string' && v)) continue;
      event = {id:row.id, title:escape(row.title), event:escape(row.role), details:escape(row.body),
        date:escape(row.date), category:escape(row.category), fromBrand:true};
      if (links.length) {
        [event.link, event.source] = links.shift();
        event.publication = event.title;
      }
      extra.push(event);
    } else if (!event || row.type !== 'event') continue;
    const article = reports[row.id];
    const used = new Set([event.link, ...(article?.links || []).map(([url]) => url)]);
    const additions = links.filter(([url]) => !used.has(url))
      .map(([url, name]) => [url, name, event.title]);
    const album = [];
    for (const pic of row.photos) {
      if (!pic || typeof pic.src !== 'string' || !/^photo-[a-f0-9]{64}\.jpg$/.test(pic.src)) continue;
      const file = pic.src.slice(0, -4);
      if (photos.some((p) => p.file === file)) continue;
      photos.push({file, title:event.title, date:event.date, description:escape(pic.caption || event.title), link:event.link});
      album.push(file);
    }
    if (article) {
      article.links.push(...additions);
      article.photos.push(...album);
    } else {
      const area = {'Инженерия':'engineering', 'Управление':'teams'}[event.category];
      reports[row.id] = {title:event.title, label:event.category, place:'', role:event.event,
        photos:album, lead:event.details, chapters:[], source:event.title, links:additions, related:area ? [area] : []};
    }
  }
  awards.unshift(...extra);
}

function featureLink(id, main = false) {
  const item = reports[id], event = eventRecord(id);
  const pictures = item.photos.slice(0, main ? 2 : 1);
  const media = pictures.length ? pictures.map(src => mediaImage(src)).join('') : eventArt(id);
  return `<a href="${reportRoute(id)}" class="feature-link${main ? ' front-story' : ''}">
    ${media ? `<div class="feature-images${pictures.length > 1 ? ' paired' : ''}">${media}</div>` : ''}
    <div class="feature-caption"><div><span>${item.label} <span class="feature-date">${event.date}</span></span>
    <h3>${item.title}</h3></div>${main ? arrow : ''}</div>
  </a>`;
}

function pressLinks(items) {
  return items.map(([link, publisher, title, date]) =>
    `<a href="${link}" target="_blank" rel="noopener noreferrer">
      <span>${publisher}${date ? '<small>' + date + '</small>' : ''}</span>
      <strong>${title}</strong>${svg('out')}</a>`).join('');
}

function authorLink(id) {
  const item = reports[id];
  return `<a href="${eventRecord(id).link}" class="author-link" target="_blank" rel="noopener noreferrer">
    <strong>${item.byline}</strong><span>Хабр · ${item.published}</span>${svg('out')}</a>`;
}

function renderJournal() {
  mergePortfolio(window.brandPortfolio);
  renderReel();
  const [main, ...more] = featuredReports;
  $('#media-selection').innerHTML = featureLink(main, true) +
    '<div class="feature-list">' + more.map((id) => featureLink(id)).join('') + '</div>';
  $('#author-articles').innerHTML = '<h3 id="article-title">Статьи на Хабре</h3><div>' +
    awards.filter(({id})=>reports[id].byline).map(({id})=>authorLink(id)).join('') + '</div>';
  const press = new Map();
  for (const event of awards) {
    const item = reports[event.id];
    if (event.link) press.set(event.link, [event.link, event.source, item.source, item.published]);
    for (const entry of item.links) {
      if (!['Код и проверка','Итоги и документы','По теме доклада','Пример из проекта'].includes(entry[4])) press.set(entry[0], entry);
    }
  }
  const articles = [...press.values()];
  $('#press-index').innerHTML = pressLinks(articles.slice(0,6)) + (articles.length > 6 ?
    `<details class="more-press"><summary>Ещё публикации (${articles.length - 6}) ${svg('plus')}</summary>${pressLinks(articles.slice(6))}</details>` : '');
  filters('#award-filter', [...new Set(awards.map((a) => a.category))], (tag) => {
    $('#records').innerHTML = awards.filter((a) => !tag || a.category === tag).map((a) => {
      const file = reports[a.id].photos[0];
      const media = file ? mediaImage(file) : eventArt(a.id);
      return `<a href="${reportRoute(a.id)}" data-entry="${a.id}" class="event-entry">
        <span class="date">${a.date}</span>
        <span class="subject"><strong>${a.title}</strong><span>${a.event}</span></span>
        ${media ? `<span class="event-thumb" aria-hidden="true">${media}</span>` : ''}
        <span class="kind">${a.category}</span>${svg('arrow')}</a>`;
    }).join('');
  });
  renderPractices();
}

// The direction pages show a selection, while the catalogue keeps the complete project list.
function practiceWork(id, role, heading, body, {photo, frame, caption} = {}) {
  const visual = photo ? '<div class="field-photo">' + mediaImage(photo) + '</div>' : cover(id, frame);
  const preview = caption ? `<figure>${visual}<figcaption>${caption}</figcaption></figure>` : visual;
  return caseLink(findWork(id), 'field-work', preview + `
    <div><span class="field-role">${role}</span><h2>${heading}</h2><p>${body}</p>
    <span class="text-link">Смотреть проект ${svg('arrow')}</span></div>`);
}

function relatedStories(area) {
  const items = [...new Set([...featuredReports, ...awards.map(({id}) => id)])].filter((id) => reports[id]?.related.includes(area)).slice(0, 3);
  if (!items.length) return '';
  return '<section class="field-news"><h2>По теме</h2><div class="feature-list">' +
    items.map((id) => featureLink(id)).join('') + '</div></section>';
}

function renderPractices() {
  $('#practice').innerHTML = `
    <header class="field-intro"><h1 tabindex="-1">Технические навыки</h1>
      <p>Разрабатываю ИИ-агентов, мобильные приложения и инструменты для принятия решений. В проектах отвечаю за архитектуру, алгоритмы и проверку результата.</p></header>
    <div class="field-worklist">
      ${practiceWork('hermes','Telegram · Python · SQLite','Внедрение Hermes Agent',
        'Hermes Agent сопоставляет сообщения из Telegram с задачами. Сервис на Python проверяет права исполнителя и записывает сдачу в реестр. Закрыть задачу может руководитель после проверки.')}
      ${practiceWork('aurora','Архитектура игры · Godot','Warcraft II на ОС «Аврора»',
        'Игровое ядро и отрисовка работают с разной частотой. На слабом телефоне карта обновляется реже, а движение и бой сохраняют свой темп.',
        {frame:3, caption:'Схема игрового ядра из статьи на Хабре'})}
      ${practiceWork('hack-in-home','Всероссийский хакатон Hack iN Home','Анализ бизнес-процессов',
        'AI Process Architect находит задержки в обработке заявок. Алгоритм целочисленной оптимизации выбирает, какие этапы автоматизировать в пределах бюджета.')}
      ${practiceWork('karfogen','Агентная разработка · Python и MCP','ИИ-агент для STE Slicer',
        'Karfogen подбирает материал и режим 3D-печати по описанию детали. Плагин учитывает геометрию модели, требования к нагрузке и возможности принтера.')}
      ${practiceWork('optimization','Действующий практикум','Методы оптимизации',
        'В 19 разделах практикума можно подставить свои данные и проверить каждый шаг решения. В примере с перевозками видна экономия от смены маршрута.')}
      ${practiceWork('honour','Godot · Android и ОС «Аврора»','Честь Авроры',
        'В ролевой игре рабочие добывают ресурсы, пока герой исследует острова. После перезапуска каждый продолжает своё задание.')}
      ${practiceWork('khlop','Опубликовано в RuStore','Хлоп-квадрат!',
        'В головоломке для Android нужно заполнять строки и столбцы на поле 8 × 8. Фигуры можно ставить двумя касаниями, чтобы палец не закрывал клетку.')}
      ${caseLink(pilot, 'field-work', `<div><span class="field-role">В планах · ИТ‑Лаборатория «Проектим»</span><h2>ИИ для разбора заявок</h2></div>
        <div><p>ИИ выделит требования из письма заказчика. Пилот покажет, сколько времени куратор тратит на проверку и какие требования остаются незамеченными.</p>
        <span class="text-link">Разобрать пример заявки ${svg('arrow')}</span></div>`)}
    </div>${relatedStories('engineering')}`;
  $('#teams').innerHTML = `
    <header class="field-intro"><h1 tabindex="-1">Управленческий опыт</h1>
      <p>Я исполнительный директор ИТ‑Лаборатории «Проектим». Руковожу тремя отделами, координирую работу проектных команд и представляю Лабораторию на встречах с партнёрами.</p></header>
    <div class="field-worklist">
      ${practiceWork('hermes','Исполнительный директор','Работа трёх отделов',
        'В системе на базе Hermes Agent руководитель видит просроченные задачи и работы на проверке по трём отделам. В сводке можно принять результат или вернуть его на доработку. В отчёте за 14 дней виден вклад каждого сотрудника.',
        {frame:[1,2],caption:'Сводка руководителя и отчёт на демонстрационных данных'})}
    </div>
    <section class="team-projects" aria-labelledby="team-projects-title">
      <h2 id="team-projects-title">Руководство разработкой</h2>
      ${teamProject('aurora','Тимлид · 6 человек','Warcraft II на ОС «Аврора»',
        'Команда параллельно разрабатывала игровое ядро и сенсорный интерфейс. За два с половиной месяца шесть человек перенесли 28 миссий. Проект вышел в финал «ДемоФеста».',
        cover('aurora',1), 'Обучение жестам в мобильной версии', 'warcraft/team','Роли в команде')}
      ${teamProject('hologramma','Тимлид и разработчик','Голограмма',
        'Команда описала 64 сценария работы с личными историями и представила приложение на Большом демо Лаборатории. В зону ответственности тимлида входили интерфейс, вход через VK ID и анонимная публикация.',
        cover('hologramma'), 'Карта историй и лента читателя', 'big-demo','Большое демо')}
      ${teamProject('hack-in-home','Тимлид и капитан · 5 человек','FiveDegrees',
        'На всероссийском хакатоне Hack iN Home участники параллельно работали над расчётами, рекомендациями и интерфейсом. За ночь команда собрала прототип и заняла второе место в кейсе Альфа-Банка.',
        '<div class="field-photo">'+mediaImage('fivedegrees')+'</div>', 'Команда FiveDegrees в ОмГТУ', 'hack-in-home/team','Роли в команде')}
    </section>
    <section class="field-news"><h2>Выступления и встречи</h2><div class="feature-list">
      ${['round-table','gamejam','sibadi'].map(id=>featureLink(id)).join('')}
    </div></section>`;
}

function teamProject(id,role,title,description,visual,caption,eventPath,eventLabel) {
  return `<article class="field-work leader-proof">
    <figure>${visual}<figcaption>${caption}</figcaption></figure>
    <div><div class="field-role">${role}</div><h3>${title}</h3><p>${description}</p>
      <div class="lead-choices">
        ${caseLink(findWork(id),'text-link','О проекте<span class="sr"> '+title+'</span> '+svg('arrow'))}
        <a class="text-link" href="#event/${eventPath}">${eventLabel}<span class="sr"> ${title}</span> ${svg('arrow')}</a>
      </div>
    </div>
  </article>`;
}

function fieldNotes(w) {
  const ids = Object.keys(reports).filter((id) => eventRecord(id).project === w.id || reports[id].example?.project === w.id);
  if (!ids.length) return '';
  return '<section class="field-news"><h2>События</h2><div class="feature-list">' +
    ids.map((id) => featureLink(id)).join('') + '</div></section>';
}

function reportPhoto(id,index) {
  const image = eventPhotos(id)[index];
  return `<button class="journal-photo" data-photo="${index}" data-album="${id}" aria-label="Увеличить фото. ${image.title}">
    ${mediaImage(image.file,image.title)}<span class="round">${svg('plus')}</span>
  </button>`;
}

function renderScores(root, groups) {
  const rows = groups.flatMap(([, projects]) => projects);
  const decimal = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 3 });
  root.innerHTML = `
    <div class="score-heading">
      <h2>Восемь проектов</h2>
      <div role="group" aria-label="Показатель для сравнения">
        <button type="button" data-score="1">Оценка продукта</button>
        <button type="button" data-score="2">Итоговый рейтинг</button>
      </div>
    </div>
    <div class="score-plots">${groups.map(([group, projects]) =>
      `<section><h3>${group}</h3><dl>${projects.map(([name]) =>
        `<div><dt>${name}</dt><dd></dd></div>`).join('')}</dl></section>`).join('')}
    </div>
    <p aria-live="polite"></p><small></small>`;
  const buttons = root.querySelectorAll('button');
  const values = root.querySelectorAll('dd');
  const update = (column) => {
    const max = Math.max(...rows.map((entry) => entry[column]));
    buttons.forEach((button) => button.setAttribute('aria-pressed', Number(button.dataset.score) === column));
    values.forEach((el, i) => {
      const score = rows[i][column];
      el.textContent = decimal.format(score);
      el.style.setProperty('--extent', score / max);
    });
    root.querySelector('p').textContent = column === 1
      ? 'У Vintage и «Личной культуры» одинаковая оценка продукта — 4,7. Посмотрите, как они расположились в итоговом рейтинге.'
      : 'В итоговом рейтинге «Личная культура» набрала 83,4 балла, а Vintage — 65,9. При одинаковой оценке продукта разница составила 17,5 балла.';
    root.querySelector('small').textContent = 'Слайд 4 · Шкала от 0 до ' + decimal.format(max) + ' по лучшему результату в выборке';
  };
  buttons.forEach((button) => button.onclick = () => update(Number(button.dataset.score)));
  update(1);
}

function renderDeck(root,slides,id,screens = false) {
  const name = screens ? 'экран' : 'слайд';
  let index = 0;
  const draw = (pos, expanded = false) => {
    index = (pos + slides.length) % slides.length;
    const [page, caption, info] = slides[index];
    const file = screens ? `events/${page}` : `${id}-slide-${page}`;
    const image = `<img src="assets/${file}.png" alt="${caption}">`;
    const content = expanded ? image :
      `<button class="zoom-page" aria-label="Увеличить ${name}">${image}<span class="round">${svg('plus')}</span></button>`;
    const html = `<figure>${content}<figcaption>
        <span ${expanded ? 'id="panel-title"' : ''} aria-live="polite" aria-atomic="true">${index+1} из ${slides.length} · ${caption}${info ? '<small>' + info + '</small>' : ''}</span>
        <div class="film-nav"><button class="round" data-slide="-1" aria-label="Предыдущий ${name}">${svg('back')}</button>
        <button class="round" data-slide="1" aria-label="Следующий ${name}">${svg('arrow')}</button></div>
      </figcaption></figure>`;
    if (expanded) panel('deck-view',html);
    else root.innerHTML=html;
  };
  root.onclick=(e) => {
    const move=e.target.closest('[data-slide]');
    if (move) {
      draw(index+Number(move.dataset.slide));
      root.querySelector('[data-slide="'+move.dataset.slide+'"]').focus({preventScroll:true});
    } else if (e.target.closest('.zoom-page')) {
      draw(index,true);
      const change=(e)=>{
        const btn = e.type==='click' && e.target.closest('[data-slide]');
        const step = btn ? Number(btn.dataset.slide) :
          e.key==='ArrowRight' ? 1 : e.key==='ArrowLeft' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        draw(index+step,true);
        if (btn) dialog.querySelector('[data-slide="'+step+'"]').focus({preventScroll:true});
      };
      dialog.addEventListener('keydown',change);
      dialog.addEventListener('click',change);
      dialog.addEventListener('close',()=>{
        dialog.removeEventListener('keydown',change);
        dialog.removeEventListener('click',change);
        if (root.isConnected) {
          draw(index);
          root.querySelector('.zoom-page').focus({preventScroll:true});
        }
      },{once:true});
    }
  };
  draw(0);
}
