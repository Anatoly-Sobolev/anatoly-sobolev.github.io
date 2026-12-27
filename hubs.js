// Event pages share the portfolio reader, lightbox and browser history.
function eventLinks(id) {
  const item = reports[id], event = eventRecord(id);
  const primary = event.link ? [[event.link, event.source, item.source, item.published]] : [];
  return [...primary, ...item.links];
}

function eventSections(id) {
  const item = reports[id];
  const pages = [['', 'Обзор']];
  if (item.chapters.length) pages.push(['solution', item.chapterName]);
  if (item.team?.length) pages.push(['team', 'Команда']);
  if (item.photos.length > 1) pages.push(['photos', 'Фото']);
  if (item.document || eventLinks(id).length > 1) pages.push(['materials', 'Материалы']);
  return pages;
}

// Small axonometric illustrations for events without a cleared photograph.
function eventArt(id) {
  const {art, document:doc, example} = reports[id];
  if (art === 'project') return frameImage(productMedia[example?.project || eventRecord(id).project].frames[example?.frame ?? 0]);
  if (doc) return `<img src="assets/events/${doc.file}.jpg" alt="${doc.title}" loading="lazy">`;
  if (art === 'bolt') return '<img src="assets/events/karfogen-bolt.png" alt="Модель болта М8 в STE Slicer" loading="lazy">';
  const block = (x,y,w,d,h,color = '#fbfbf9',side = '#bbc0c5',front = '#d9dcdf') =>
    `<g transform="translate(${x} ${y})">
      <path d="M0 0l${w} ${w/2}v${h}l-${w} -${w/2}Z" fill="${front}"/>
      <path d="M${w} ${w/2}l${d} -${d/2}v${h}l-${d} ${d/2}Z" fill="${side}"/>
      <path d="M0 0l${d} -${d/2} ${w} ${w/2} -${d} ${d/2}Z" fill="${color}"/></g>`;
  const orange = ['#ff641c','#ce3500','#f0490c'], black = ['#393b3e','#181a1d','#27292e'];
  const plane = (x,y,content) => `<g transform="matrix(1 .5 1 -.5 ${x} ${y})">${content}</g>`;
  const stairs = Array.from({length:8},(_,i) => block(115+i*39,315-i*34,86,39,12+i*14.5,...(i === 7 ? orange : []))).join('');
  const key = (x,y,col) => block(x,y,45,45,12,...col);
  const plots = {
    jury: stairs + '<path d="M447 80V22h-3v58Z" fill="#222"/><path d="m446 22 52 21-52 7Z" fill="#ff5014" stroke="none"/>',
    demo: [0,1,2].map((v) => {
      const x=84+v*108, y=182+v*54;
      return block(x,y,95,124,49,...(v===1 ? orange : [])) +
        block(x+96,y-143,95,15,95,...(v===1 ? orange : [])) +
        `<g transform="matrix(1 .5 0 1 ${x+96} ${y-143})" stroke="none" fill="${v===1 ? 'white' : '#242527'}">
          <rect x="14" y="16" width="31" height="27"/><rect x="14" y="57" width="63" height="5"/><rect x="14" y="68" width="46" height="3"/></g>` +
        block(x+56,y-36,42,38,12,...black);
    }).join(''),
    ux: block(82,245,143,324,20,...black) + plane(82,245,
      `<rect x="7" y="7" width="129" height="310" rx="8" fill="#fafafa"/>
       <rect x="20" y="25" width="103" height="30" rx="6" fill="#ff5014" stroke="none"/>
       <path d="M22 215H73M22 204H119M22 193H98M22 123H112M22 112H80M22 101H109" stroke="#424444" stroke-width="4"/>
       <path d="M21 300H57" stroke="#222" stroke-width="6"/><circle cx="112" cy="298" r="7" fill="#ff5014"/>`)
       + block(196,172,140,100,6) + plane(196,172,'<circle cx="70" cy="50" r="32" fill="#ff5014" stroke="none"/><path d="M63 65V35L82 50Z" fill="white" stroke="none"/>'),
    game: block(100,196,200,200,25,...black) + block(100,185,200,200,20) +
      key(148,185,black) + key(248,135,black) + key(198,160,black) + key(248,185,black) + key(148,135,black) +
      block(371,183,42,42,21,...orange) + block(425,156,42,42,21,...orange),
    mvp: block(100,200,200,200,14,...black) +
      block(128,197,122,120,40) + block(254,134,48,120,40,...orange) +
      block(251,257,125,48,40) + block(378,194,44,48,40) +
      plane(128,197,'<circle cx="60" cy="60" r="36" fill="#222"/><path d="M47 40V80L80 60Z" fill="#fff" stroke="none"/>'),
    idea: block(90,198,200,210,14) + block(90,170,200,210,4,...black) +
      block(90,140,200,210,4) +
      plane(90,140,'<path d="M45 42H146V154H48V44M45 42L146 154M45 154L146 42" stroke="#babec3" fill="none" stroke-width="2"/><circle cx="45" cy="42" r="9" fill="#222"/><circle cx="146" cy="154" r="9" fill="#222"/><circle cx="45" cy="154" r="9" fill="#222"/><circle cx="146" cy="42" r="9" fill="#222"/>') +
      block(234,84,55,55,55,...orange),
    note: block(115,220,146,224,40) + block(115,192,146,224,4,...orange) +
      block(115,160,146,224,4) + plane(115,160,'<path d="M24 175H84M24 140H120M24 110H98M24 80H118" stroke-width="7" stroke="#202122"/>'),
  };
  return `<svg class="event-art" viewBox="0 0 600 400" aria-hidden="true">
    <g fill="#242527" opacity=".12"><ellipse cx="314" cy="314" rx="188" ry="25"/></g>
    <g stroke="#666b72" stroke-width=".95" stroke-linejoin="round">${plots[art] || plots.note}</g>
  </svg>`;
}

function heroArt(id) {
  const item = reports[id];
  if (item.photos.length) return `<figure>${reportPhoto(id,0)}<figcaption>${eventPhotos(id)[0].description}</figcaption></figure>`;
  if (item.art === 'project') {
    const work = findWork(item.example?.project || eventRecord(id).project);
    const label = item.example?.label || (id==='honour' ? 'Кадры игры и расчёт добычи' : 'К проекту Warcraft II');
    return `<figure>${caseLink(work,'hub-project',cover(work.id,item.example?.frame)+'<span class="text-link">'+label+svg('arrow')+'</span>')}</figure>`;
  }
  if (item.document) return `<figure><button class="journal-photo proof-photo" data-document aria-label="Увеличить награду">
    ${eventArt(id)}<span class="round">${svg('plus')}</span></button><figcaption>${item.document.caption}</figcaption></figure>`;
  if (item.art === 'bolt') return `<figure><button class="journal-photo component-image" data-component aria-label="Увеличить модель">${eventArt(id)}
    <span class="round">${svg('plus')}</span></button><figcaption>Модель болта M8 в STE Slicer · Кадр из презентации Karfogen</figcaption></figure>`;
  const captions = {mvp:'Первый рабочий сценарий',idea:'Проработка идеи проекта',jury:'Восемь недель работы над игрой', game:'Управление в игре', ux:'Прототипирование мобильного интерфейса',
    demo:'Стендовая защита проектов'};
  return `<figure><div class="art-plate">${eventArt(id)}</div><figcaption>Иллюстрация${captions[item.art] ? ' · ' + captions[item.art] : ''}</figcaption></figure>`;
}

function documentControls(doc) {
  const pdf = `assets/events/${doc.file}.pdf`;
  return `<div class="paper-links">
    <a class="text-link" href="${pdf}" target="_blank" rel="noopener">Открыть PDF ${svg('out')}</a>
    <a href="${pdf}" download>Скачать · ${doc.size}</a>
  </div>`;
}
function showDocument(doc) {
  panel('proof-view', `<figure>
    <img alt="${doc.title}" src="assets/events/${doc.file}.jpg">
    <figcaption><div><h2 id="panel-title">${doc.title}</h2><p>${doc.caption}</p></div>${documentControls(doc)}</figcaption>
  </figure>`);
}

function sectionLead(id,title,description) {
  const item = reports[id];
  return `<header class="hub-title"><a class="field-role" href="${reportRoute(id)}">${svg('back')} ${item.label} · ${eventRecord(id).date}</a>
    <h1 tabindex="-1">${title}</h1>${description ? '<p>'+description+'</p>' : ''}</header>`;
}

function nextStory(id) {
  const item = reports[id], event = eventRecord(id), work = event.project && findWork(event.project);
  if (work) return caseLink(work, 'project next', cover(work.id) + '<div>Связанный проект<strong>' + work.name + '</strong></div>' + arrow);
  if (item.seeAlso) return `<a href="${reportRoute(item.seeAlso)}" class="hub-more"><div>По теме<strong>${reports[item.seeAlso].title}</strong></div>${arrow}</a>`;
  return '';
}

function selectedSources(id,hasMaterials) {
  const all = eventLinks(id);
  if (!all.length) return '';
  const regional = all.filter((row)=>row[4]==='Региональные СМИ');
  const selection = regional.length ? regional.slice(0,2) : all.slice(0,reports[id].previewCount || 1);
  const title = regional.length ? 'В региональных СМИ' : selection.length === 1 ? 'Публикация' : 'Публикации';
  return `<section class="hub-preview">
    <div><h2>${title}</h2>
      ${reports[id].attribution ? '<p class="source-note">'+reports[id].attribution+'</p>' : ''}
      ${hasMaterials ? `<a class="text-link" href="${reportRoute(id,'materials')}">Все источники (${all.length}) ${svg('arrow')}</a>` : ''}
    </div>
    <div class="press-list">${pressLinks(selection)}</div>
  </section>`;
}

function overview(id,hasMaterials) {
  const item = reports[id], event = eventRecord(id), doc = item.document;
  return `<header class="report-hero wrap">
    <div class="report-lead"><div class="field-role">${item.label} <span class="feature-date">${event.date}</span></div>
      <h1 tabindex="-1">${item.title}</h1><p>${item.lead}</p>
      <div class="report-role"><strong>${item.role}</strong>${item.place ? '<span>'+item.place+'</span>' : ''}
        ${item.endorsement ? '<a href="'+item.endorsement+'" target="_blank" rel="noopener noreferrer">«ОС Аврора» о моей роли '+svg('out')+'</a>' : ''}</div>
      <div class="hub-actions">
        ${item.action ? `<a class="cta" href="${reportRoute(id,item.actionPage || 'solution')}">${item.action} ${svg('arrow')}</a>` : ''}
        ${item.talk ? `<a class="text-link" href="${reportRoute(id,'materials')}">Тема и источники ${svg('arrow')}</a>` : ''}
        ${doc ? `<button class="paper-button" data-document aria-label="Открыть документ. ${doc.title}"><img src="assets/events/${doc.file}.jpg" alt="">${doc.short} ${svg('plus')}</button>` : ''}
      </div>
    </div>${heroArt(id)}
  </header>
  <div class="wrap report-body">${item.byline ? authorLink(id) : ''}${selectedSources(id,hasMaterials)}${nextStory(id)}</div>`;
}

// P002, management report. Costs and gains are hypotheses from the team's model.
// Retain half-minutes and quarter-minutes exactly. A waiting-time saving never frees an employee.
const reportMeasures = [
  {title:'Собрать данные через API', days:5, gain:18},
  {title:'Сверить показатели по формулам', days:3, gain:12.25},
  {title:'Заполнить шаблон отчёта', days:2, gain:8.25},
  {title:'Сократить ожидание согласования', days:10, gain:96, wait:true},
];
function chooseMeasures(budget, workOnly) {
  const best = Array.from({length:budget + 1}, () => ({gain:0, cost:0, measures:[]}));
  reportMeasures.forEach((action, index) => {
    if (workOnly && action.wait) return;
    // Descend so a measure cannot be used twice in one scenario.
    for (let b = budget; b >= action.days; b--) {
      const prev = best[b - action.days];
      const gain = prev.gain + action.gain, cost = prev.cost + action.days;
      if (gain > best[b].gain || (gain === best[b].gain && cost < best[b].cost)) {
        best[b] = {gain,cost,measures:[...prev.measures,index]};
      }
    }
  });
  return best[budget];
}

function renderBudget(root) {
  const fmt = n => n.toLocaleString('ru-RU',{maximumFractionDigits:2});
  const saved = history.state?.budgetTrial;
  let workOnly = saved?.workOnly === true;
  root.innerHTML = `<div class="trial-top"><h2>Как распределить бюджет?</h2>
      <p>Другой пример из кейса — подготовка отчёта. Из 680 минут 155 уходят на работу, 525 — на ожидание. Выберите цель и задайте бюджет разработки.</p></div>
    <div class="trial-main"><div class="trial-controls">
      <div role="group" aria-label="Что сократить"><button type="button" data-mode="cycle">Весь цикл</button><button type="button" data-mode="work">Только работу</button></div>
      <label for="budget">Бюджет, чел.-дн. <output for="budget" id="budget-days"></output></label>
      <input id="budget" type="range" min="0" max="20" step="1" value="5">
      <div class="range-scale" aria-hidden="true"><span>0</span><span>5</span><span>10</span><span>15</span><span>20</span></div>
      <div aria-live="polite" aria-atomic="true" class="trial-total"><span>Экономия на одном отчёте</span>
        <strong><output id="saved-time"></output> мин</strong><small id="trial-after"></small></div>
    </div>
    <div class="trial-selection">
      <div class="trial-row trial-caption"><span>Мера</span><span>чел.-дн.</span><span>мин</span></div>
      <ul>${reportMeasures.map(m=>`<li class="trial-row"><span><i aria-hidden="true"></i><b class="measure-state"></b>${m.title}</span><span>${m.days}</span><span>${fmt(m.gain)}</span></li>`).join('')}</ul>
      <p id="trial-note"></p>
    </div></div>
    <p class="trial-source">Расчёт на учебных данных. Стоимость внедрения и экономия времени заданы для примера.
      <a href="https://github.com/TarlanNaz/stankin-hackathon-2026/blob/main/docs/optimization.md" target="_blank" rel="noopener">Исходные допущения ${svg('out')}</a></p>`;
  const slider = root.querySelector('input');
  if (Number.isInteger(saved?.days)) slider.value = saved.days;
  const buttons = root.querySelectorAll('button'), rows = root.querySelectorAll('li');
  function update(persist = true) {
    const days = Number(slider.value), plan = chooseMeasures(days, workOnly), base = workOnly ? 155 : 680;
    root.querySelector('#budget-days').textContent = days;
    slider.setAttribute('aria-valuetext',days + ' чел.-дн.');
    slider.style.setProperty('--fill', days * 5 + '%');
    buttons.forEach(btn=>btn.setAttribute('aria-pressed', workOnly === (btn.dataset.mode === 'work')));
    rows.forEach((row,i)=>{
      const selected = plan.measures.includes(i);
      row.classList.toggle('picked',selected);
      row.classList.toggle('omitted',workOnly && !!reportMeasures[i].wait);
      row.querySelector('i').textContent = selected ? '✓' : '';
      row.querySelector('.measure-state').textContent = selected ? 'Выбрано. ' : 'Вне набора. ';
    });
    root.querySelector('#saved-time').textContent = fmt(plan.gain);
    root.querySelector('#trial-after').textContent = (workOnly ? 'Работа' : 'Цикл')+' · '+base+' → '+fmt(base-plan.gain)+' мин';
    root.querySelector('#trial-note').textContent = days === 5 ?
      'Сбор через API занял бы все пять дней и сэкономил 18 минут. Сверка и шаблон вместе дают 20,5 минуты за те же пять дней.' :
      !plan.cost ? 'Самая доступная мера стоит два человеко-дня. Увеличьте бюджет, чтобы включить её.' :
      `Задействовано ${plan.cost} из ${days} чел.-дн. ` + (workOnly ?
        'Очередь не меняет время работы сотрудника, поэтому она исключена из расчёта.' :
        plan.measures.includes(3) ? 'Наибольший вклад даёт сокращение очереди на 20% при сохранении самого согласования.' :
        'Чтобы сократить очередь, нужно выделить как минимум десять человеко-дней.');
    if (persist) history.replaceState({...history.state, budgetTrial:{days,workOnly}},'');
  }
  slider.oninput = () => update();
  buttons.forEach(button => button.onclick = () => {
    workOnly = button.dataset.mode === 'work';
    update();
  });
  update(false);
}

function algorithmNotes() {
  const base = 'https://github.com/TarlanNaz/stankin-hackathon-2026/blob/main/alpha-bank/';
  const rows = [
    ['Исходный', 'Реестр → Дубль → Формат','1 310','9 750'],
    ['Меньше вызовов','Дубль → Формат → Реестр','1 133','6 735'],
    ['Меньше времени','Формат → Дубль → Реестр','1 161','6 367'],
  ];
  return `<section class="algorithm-notes"><h2>Какие алгоритмы мы использовали</h2>
    <details><summary>Когда достаточно сортировки ${svg('plus')}</summary><div>
      <p>Если меры независимы и стоят одинаково, можно отсортировать их по убыванию экономии. Первые K дадут наибольший выигрыш за K изменений. Если заранее задана экономия в минутах, берём меры по порядку, пока не достигнем цели.</p>
    </div></details>
    <details><summary>Разная стоимость мер и задача о рюкзаке ${svg('plus')}</summary><div>
      <p>Каждую меру можно применить один раз. Её вес — число человеко-дней на внедрение, ценность — сэкономленные минуты. При разных затратах одной сортировки мало. В примере выше самая выгодная отдельная мера за пять дней проигрывает паре более дешёвых.</p>
      <p>Мы применили динамическое программирование. Для каждого бюджета храним лучший доступный набор. На каждом шаге сравниваем два варианта — сохранить предыдущий набор или добавить новую меру к лучшему набору на остаток бюджета. Идём от большего бюджета к меньшему, чтобы не учесть одну меру дважды.</p>
      <p>Для N мер и целочисленного бюджета B нужно O(N × B) сравнений. Расчёт предполагает, что эффекты независимы и складываются.</p>
      <a class="text-link" href="${base}robust_pilot.py" target="_blank" rel="noopener">Реализация на Python ${svg('out')}</a>
    </div></details>
    <details><summary>Как выбрать порядок проверок ${svg('plus')}</summary><div>
      <p>Если заявка не прошла обязательную проверку, дальнейшие проверки можно остановить. Мы меняем только порядок тех шагов, где это допустимо и результаты от порядка не зависят. Правила допуска остаются прежними.</p>
      <p>Здесь мы использовали динамическое программирование по подмножествам. Для каждого набора уже выполненных проверок считаем, сколько заявок прошло их все. Столько раз придётся вызвать следующую проверку. Для оптимизации времени дополнительно умножаем число вызовов на длительность проверки.</p>
      <p>Мы подобрали порядок на 1 000 модельных заявок и сравнили варианты на 500 других. Во всех трёх случаях прошли одни и те же 285 заявок. Самая быстрая последовательность потребовала на 28 вызовов больше, чем последовательность с минимумом вызовов.</p>
      <table><caption>Три порядка на проверочной выборке</caption><thead><tr><th>Цель и порядок</th><th>Вызовы</th><th>Секунды</th></tr></thead>
        <tbody>${rows.map(([goal,steps,n,t])=>`<tr><th scope="row">${goal}<small>${steps}</small></th><td>${n}</td><td>${t}</td></tr>`).join('')}</tbody></table>
      <a class="text-link" href="${base}check_order.py" target="_blank" rel="noopener">Код подбора порядка ${svg('out')}</a>
    </div></details>
  </section>`;
}

// Files in the June release illustrate the talk. They are separate from the May conference record.
function buildExample(item) {
  const sources = item.links.filter(row => row[5]);
  return `<section class="prose build-example"><h2>Какой пакет выбрать</h2><div>
    <p>В настройках экспорта Godot мы включили две архитектуры ARM. У каждой свой установочный файл RPM. Выберите архитектуру системы и посмотрите, как найти нужный файл в релизе.</p>
    <fieldset><legend>Архитектура ОС «Аврора»</legend>
      ${item.builds.map(([arch,bits,file],i) => `<label><input type="radio" name="build" value="${file}" ${i === 0 ? 'checked' : ''}>
        <span>${arch} · ${bits} бита</span></label>`).join('')}
    </fieldset>
    <output aria-live="polite" aria-label="Имя пакета">${item.builds[0][2]}</output>
    <div class="build-links">${sources.map(([url,,,,,label]) => `<a href="${url}" class="text-link" target="_blank" rel="noopener noreferrer">${label} ${svg('out')}</a>`).join('')}</div>
  </div></section>`;
}

function solutionPage(id) {
  const item = reports[id];
  const paragraphs = item.chapters.map(([heading,...parts]) => `<section class="prose"><h2>${heading}</h2><div>
    ${parts.map(p=>'<p>'+p+'</p>').join('')}</div></section>`);
  return sectionLead(id,item.headline,item.summary) + paragraphs.shift() +
    (item.scores ? '<section class="score-figure" aria-label="Сравнение проектов по данным четвёртого слайда"></section>' : '') +
    (item.builds ? buildExample(item) : '') +
    paragraphs.join('') +
    (id === 'hack-in-home' ? '<section class="budget-trial" aria-label="Выбор мер автоматизации"></section>' + algorithmNotes() : '') +
    (item.screens ? `<section class="slide-section"><div><h2>Интерфейс прототипа</h2><p>Четыре экрана AI Process Architect. Нажмите на изображение, чтобы рассмотреть детали.</p></div><div id="screen-deck"></div></section>` : '') +
    (item.slides ? `<section class="slide-section"><div><h2>Из доклада</h2><p>Слайды о методике, результатах и распределении задач в учебной команде.</p></div><div id="slide-deck"></div></section>` : '') +
    nextStory(id);
}

function teamPage(id) {
  const item = reports[id];
  const source = eventLinks(id).find(([url]) => url === item.teamSource);
  return sectionLead(id,item.teamTitle || 'Команда',item.teamIntro) +
    `<ul class="team-roster">${item.team.map(([name,role,note])=>`<li><div><h2>${name}</h2><span>${role}</span></div><p>${note}</p></li>`).join('')}</ul>
    ${source ? '<div class="press-list">' + pressLinks([source]) + '</div>' : ''}`;
}

function photoPage(id) {
  const pictures = eventPhotos(id);
  return sectionLead(id, 'Фотографии',reports[id].title) +
    `<div class="report-gallery">${pictures.map((photo,i)=>
      `<figure>${reportPhoto(id,i)}<figcaption>${photo.description}</figcaption></figure>`).join('')}</div>`;
}

function sourcePage(id) {
  const item = reports[id], doc = item.document;
  const groups = new Map();
  for (const link of eventLinks(id)) {
    const group = link[4] || 'Публикации';
    if (!groups.has(group)) groups.set(group,[]);
    groups.get(group).push(link);
  }
  const talk = item.talk;
  const heading = talk ? 'Материалы доклада' : doc ? 'Награда и источники' : 'Публикации и источники';
  return sectionLead(id,heading,talk ? '' : item.title) +
    (talk ? `<section class="prose talk-record"><h2>Тема доклада</h2><div>
      <p><strong>${talk.title}</strong></p><p>${talk.conference}</p><p>${talk.forum}</p>
    </div></section>` : '') +
    (doc ? `<section class="proof-card">
      <button class="journal-photo proof-photo" data-document aria-label="Увеличить документ">
        <img src="assets/events/${doc.file}.jpg" alt="${doc.title}"><span class="round">${svg('plus')}</span>
      </button>
      <div><h2>${doc.title}</h2><p>${doc.caption}</p>${documentControls(doc)}</div>
    </section>` : '') +
    (!talk && item.attribution ? '<p class="source-note">'+item.attribution+'</p>' : '') +
    [...groups].map(([label,links])=>`<section class="hub-preview"><div><h2>${label}</h2></div><div class="press-list">${pressLinks(links)}</div></section>`).join('');
}

function showEvent(id,part) {
  const item = reports[id], pages = eventSections(id);
  const position = pages.findIndex(([key])=>key===part);
  const hasMaterials = pages.some(([key])=>key==='materials');
  openReader(reportRoute(id,part).slice(1));
  const render = {solution:solutionPage,team:teamPage,photos:photoPage,materials:sourcePage};
  const [next,label] = pages[position+1] || pages[0];
  const content = part ? `<div class="wrap report-body">
    ${render[part](id)}
    ${!hasMaterials ? selectedSources(id,false) : ''}
    <a class="hub-continue" href="${reportRoute(id,next)}">${next ? 'Далее · ' + label : 'К обзору события'} ${svg('arrow')}</a>
  </div>` : overview(id,hasMaterials);
  const links = pages.length > 1 ? pages.map(([key,name]) =>
    `<a href="${reportRoute(id,key)}"${key===part?' aria-current="page"':''}>${name}</a>`).join('') : '';
  renderReader(item.label, links);
  story.innerHTML = `<article class="report-page" data-report="${id}" data-section="${part}">${content}</article>`;
  document.title = $('#story h1').textContent + (part ? ' · '+item.label : '') + ' — Анатолий Соболев';
  if (part === 'solution') {
    if (item.builds) {
      const example = story.querySelector('.build-example');
      example.onchange = event => { example.querySelector('output').value = event.target.value; };
    }
    if (item.scores) renderScores($('.score-figure'), item.scores);
    if (item.slides) renderDeck($('#slide-deck'), item.slides, id);
    if (item.screens) renderDeck($('#screen-deck'), item.screens, id, true);
    if (id === 'hack-in-home') renderBudget($('.budget-trial'));
    const foldouts = story.querySelectorAll('.algorithm-notes details');
    for (const index of history.state?.openNotes || []) {
      if (foldouts[index]) foldouts[index].open = true;
    }
  }
  for (const btn of story.querySelectorAll('[data-document]')) btn.onclick=()=>showDocument(item.document);
  const component = story.querySelector('[data-component]');
  if (component) component.onclick = () => panel('proof-view', `<figure>${eventArt(id)}
    <figcaption id="panel-title">Модель болта M8 в STE Slicer · Karfogen</figcaption></figure>`);
  startOfPage();
}
