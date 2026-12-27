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
      ${practiceWork('labchik','Hermes Agent · Python и SQLite','Лабчик',
        'Связал Telegram с реестром задач и CRM. Агент извлекает договорённости из сообщений, сервис проверяет права участников и сохраняет историю действий.')}
      ${practiceWork('aurora','Архитектура игры · Godot','Warcraft II на ОС «Аврора»',
        'Разделил игровую логику и отрисовку. На слабых устройствах это позволяет реже обновлять карту и сохранять отзывчивость управления.',
        {frame:3, caption:'Схема игрового ядра из моей статьи на Хабре'})}
      ${practiceWork('hack-in-home','Прототип · Hack iN Home','Анализ бизнес-процессов',
        'В составе FiveDegrees разработал прототип для выбора мер автоматизации при ограниченном бюджете. В основе расчёта — целочисленная оптимизация.')}
      ${practiceWork('karfogen','Агентная разработка · Python и MCP','ИИ-агент для STE Slicer',
        'Реализовал настройку 3D-печати по описанию детали. Плагин учитывает геометрию модели, свойства материалов и возможности принтера.')}
      ${practiceWork('optimization','Действующий практикум','Методы оптимизации',
        'Создал практикум из 19 разделов с пошаговыми расчётами и вводом собственных данных.')}
      ${practiceWork('honour','Godot · Android и ОС «Аврора»','Честь Авроры',
        'Реализовал сохранение заданий между запусками игры и подготовил мобильные сборки для двух платформ.')}
      ${practiceWork('khlop','Опубликовано в RuStore','Хлоп-квадрат!',
        'Придумал механику головоломки, реализовал её на Godot и выпустил игру для Android.')}
      ${caseLink(pilot, 'field-work', `<div><span class="field-role">В планах · «Проектим»</span><h2>ИИ для разбора заявок</h2></div>
        <div><p>Предложил сравнить ручной разбор заявок и подготовку с ИИ по двум показателям — времени работы куратора и числу пропущенных требований.</p>
        <span class="text-link">Разобрать пример заявки ${svg('arrow')}</span></div>`)}
    </div>${relatedStories('engineering')}`;
  $('#teams').innerHTML = `
    <header class="field-intro"><h1 tabindex="-1">Управленческий опыт</h1>
      <p>В ИТ-лаборатории «Проектим» я координирую работу команд и представляю лабораторию на встречах с партнёрами. В роли тимлида отвечал за архитектуру, распределение задач и выпуск сборок.</p></header>
    <div class="field-worklist">
      ${practiceWork('labchik','Исполнительный директор · «Проектим»','Контроль задач в «Проектиме»',
        'Внедрил Лабчика в работу лаборатории. С его помощью я отслеживаю задержки, принимаю результаты и проверяю вклад участников за две недели.',
        {frame:[1,2],caption:'Сводка руководителя и отчёт на демонстрационных данных'})}
      <div class="field-work leader-proof">
        <figure>${cover('aurora',1)}<figcaption>Обучение жестам. Управление можно было проверять отдельно от игрового ядра.</figcaption></figure>
        <div><span class="field-role">Тимлид · Финал «ДемоФеста»</span><h2>Команда Warcraft II</h2>
          <p>Организовал параллельную работу над игровым ядром и сенсорным интерфейсом. Команда из шести человек перенесла 28 миссий и вышла в финал «ДемоФеста».</p>
          <div class="lead-choices"><a class="text-link" href="#event/warcraft/team">Роли в команде ${svg('arrow')}</a>
          ${caseLink(findWork('aurora'),'text-link','Проект Warcraft II '+svg('arrow'))}</div></div>
      </div>
      <a class="field-work" href="#event/round-table">
        <div class="field-photo">${mediaImage('roundtable')}</div>
        <div><span class="field-role">Исполнительный директор</span><h2>ИТ-лаборатория «Проектим»</h2>
        <p>На круглом столе в «Школе 21» вместе с руководителем производства представил наш опыт работы со студенческими командами и заказчиками.</p>
        <span class="text-link">Круглый стол в Омске ${svg('arrow')}</span></div>
      </a>
      <a class="field-work" href="#event/gamejam">
        <div class="field-photo">${mediaImage('jam-talk')}</div>
        <div><span class="field-role">Сотрудничество с партнёрами</span><h2>Чемпионат GameJam</h2>
          <p>На открытии чемпионата от имени «Проектима» представил участникам задание АНО «ИТ-лифт» по разработке мобильной головоломки для ОС «Аврора».</p>
          <span class="text-link">Кейс и публикация партнёра ${svg('arrow')}</span></div>
      </a>
      ${practiceWork('hack-in-home','Капитан · 5 человек','FiveDegrees',
        'Распределил задачи между участниками, выбрал методы оптимизации и связал модули в рабочий прототип. Команда получила второе место в кейсе Альфа-Банка.',{photo:'fivedegrees'})}
    </div>${relatedStories('teams')}`;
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
