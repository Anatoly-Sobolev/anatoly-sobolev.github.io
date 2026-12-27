// The index and every chapter share the same page. This preserves the live scene on return.
const home = $('#home'),
  story = $('#story'),
  catalogue = $('#works');
const homeTitle = document.title;
const findWork = (id) => (id === pilot.id ? pilot : works.find((w) => w.id === id));
// One editorial order for the home page, filtered catalogue and next links.
const order = works;
const featured = order.slice(0, 3).map(w => w.id);
const arrow = '<span class="round">' + svg('arrow') + '</span>';
const caseLink = (w, style, inner) =>
  '<a class="' + style + '" data-case="' + w.id + '" href="#project/' + w.id + '">' + inner + '</a>';

function referencePortrait(entry, sampleIndex) {
  const box = document.createElement('span');
  box.className = 'reference-photo';
  box.setAttribute('aria-hidden', 'true');
  // A local portrait is optional. Its absence never substitutes a fictional face.
  const initials = entry.author
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toLocaleUpperCase('ru-RU');
  box.textContent = initials;
  const source = sampleIndex >= 0 ? 'assets/reference-samples.webp' : entry.photo;
  if (source) {
    const image = new Image();
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.onerror = () => image.remove();
    if (sampleIndex >= 0) image.style.objectPosition = sampleIndex * 50 + '% center';
    image.src = source;
    box.append(image);
  }
  return box;
}

function referenceCard(entry, projectId, sampleIndex) {
  const card = document.createElement('figure');
  const signature = document.createElement('figcaption');
  const bio = document.createElement('div');
  const author = document.createElement('strong');
  author.textContent = entry.author;
  const role = document.createElement('span');
  role.textContent = entry.role;
  bio.append(author, role);
  if (entry.organization) {
    const org = document.createElement('span');
    org.textContent = entry.organization;
    bio.append(org);
  }
  signature.append(referencePortrait(entry, sampleIndex), bio);
  const quote = document.createElement('blockquote');
  const text = entry.quote.trim();
  quote.textContent =
    text.endsWith('.') && !text.endsWith('...') ? '«' + text.slice(0, -1) + '».' : '«' + text + '»';
  card.append(signature, quote);
  if (entry.relation || sampleIndex >= 0) {
    const credit = document.createElement('p');
    credit.className = 'reference-credit';
    credit.textContent = entry.relation || '';
    if (sampleIndex >= 0) {
      const label = document.createElement('span');
      label.textContent = 'Образец';
      credit.append(label);
    }
    card.append(credit);
  }
  if (!projectId && entry.project) {
    const work = findWork(entry.project);
    card.insertAdjacentHTML('beforeend', caseLink(work, 'text-link', work.name + svg('arrow')));
  }
  return card;
}

// Samples appear only at the end of the home page. Project chapters require approval.
function showReferences(after, projectId) {
  const entries = references.filter((entry) => {
    if (entry?.approved !== true) return false;
    if (![entry.quote, entry.author, entry.role].every((v) => typeof v === 'string' && v.trim()))
      return false;
    if (entry.project && !works.some((w) => w.id === entry.project)) return false;
    return projectId ? entry.project === projectId : entry.home !== false;
  });
  const samples = !projectId && !entries.length;
  const selection = samples ? referenceSamples : projectId ? entries : entries.slice(0, 3);
  const section = projectId ? document.createElement('section') : $('#references');
  if (!projectId) {
    section.hidden = !selection.length;
    $('.profile-index a[href="#references"]').hidden = section.hidden;
    section.replaceChildren();
  }
  if (!selection.length) return;
  section.classList.add('references');
  const heading = document.createElement('div');
  heading.className = 'reference-heading';
  const title = document.createElement('h2');
  title.textContent = projectId ? 'О работе над проектом' : 'От коллег';
  if (projectId) heading.classList.add('sr');
  else title.id = 'references-title';
  heading.append(title);
  if (samples) {
    const note = document.createElement('p');
    note.textContent = 'Имена, портреты и цитаты в макете вымышлены.';
    heading.append(note);
  }
  const grid = document.createElement('div');
  grid.className = 'reference-cards';
  selection.forEach((entry, i) => grid.append(referenceCard(entry, projectId, samples ? i : -1)));
  section.append(heading, grid);
  if (projectId) after.after(section);
}
showReferences();
if (location.protocol === 'file:' && new URLSearchParams(location.search).has('samples')) {
  const examples = document.createElement('script');
  examples.src = '../site-lab/reference-samples.js';
  document.head.append(examples);
}

// Keep the names and direct links available without a carousel or a pointer.
const library = $('#library');
const sheets = [...library.querySelectorAll('.library-page')];
function projectCard(w, style) {
  return caseLink(w,'project '+style,
    cover(w.id) + `<strong>${w.name}</strong><span>${w.intro}</span>` + arrow);
}
$('#featured-work').innerHTML = featured.map((id,i) =>
  projectCard(findWork(id), i === 0 ? 'spotlight' : 'selection')).join('');
$('#work-count').textContent = '(' + order.length + ')';
let visibleWorks = order;
let catalogFilter = null;
const showAllProjects = filters('#work-filter', ['Инженерия', 'Управление', 'Образование', 'Наука'], (tag) => {
  catalogFilter = tag;
  visibleWorks = order.filter((w) => !tag || w.category.includes(tag));
  catalogue.innerHTML = visibleWorks.map(w => projectCard(w, 'compact')).join('');
  $('#plan').hidden = !!tag;
});

function nextProject(w) {
  const filtered = shelf === 'catalog' && catalogFilter && visibleWorks.includes(w);
  const items = filtered ? visibleWorks : order;
  if (items.length < 2) {
    return `<button type="button" class="hub-continue" data-return>Вернуться к подборке «${catalogFilter}» ${svg('back')}</button>`;
  }
  const next = items[(items.indexOf(w) + 1) % items.length];
  const label = filtered ? `Ещё из подборки «${catalogFilter}»` : 'Следующий проект';
  return caseLink(next, 'project next', cover(next.id) +
    `<div>${label}<strong>${next.name}</strong></div>` + arrow);
}

const experiments = {
  labchik: labScenarios,
  'hack-in-home': compareProcesses,
  aurora: architecture,
  karfogen: agentTrace,
  optimization: deliveryPlan,
  honour: campReturns,
  pilot: proposal,
  khlop: lineCheck,
  english: gerund,
  hologramma: attribution,
  'hack-afisha': eventTime,
};
const exampleActions = {
  labchik: 'Три сценария',
  'hack-in-home': 'Сравнить сценарии', aurora: 'Изменить нагрузку', karfogen: 'Рассмотреть деталь',
  optimization: 'Обменять маршруты', honour: 'Рассчитать добычу', khlop: 'Разобрать ход',
  'hack-afisha':'Сверить время', hologramma:'Проследить путь истории', english:'Разобрать фразу',
  pilot:'Проверить гипотезу',
};
const shortLabel = {
  optimization: 'Практикум',
  khlop: 'Мобильная игра',
  english: 'Образовательный проект',
  hologramma: 'Мобильное приложение',
  'hack-afisha': 'Веб-сервис',
};
const noMotion = matchMedia('(prefers-reduced-motion: reduce)');
let chapter = '';
const reader = $('#reader');
const readerTitle = $('#reader-title');
const tabs = $('#event-tabs');
const progress = $('#read');
const instrument = $('.instrument');
const toTop = reader.querySelector('[data-top]');
const homeTop = home.querySelector('[data-top]');

function renderReader(title, links = '') {
  reader.hidden = false;
  reader.classList.toggle('hub-reader', !!links);
  readerTitle.hidden = !!links;
  readerTitle.textContent = title;
  tabs.hidden = !links;
  tabs.innerHTML = links;
  homeTop.hidden = true;
}

function trackProgress() {
  const total = document.documentElement.scrollHeight - innerHeight;
  const fraction = Math.min(1, Math.max(0, scrollY / (total || 1)));
  const show = total > 0 && scrollY > Math.min(120, total * .5);
  if (!reader.hidden) {
    progress.style.transform = 'scaleX(' + fraction + ')';
    if (toTop.hidden === show) toTop.hidden = !show;
  } else if (homeTop.hidden === show) homeTop.hidden = !show;
}

function startOfPage() {
  const heading = chapter ? $('#story h1') : shelf ? document.querySelector('#'+shelf+' h1') : $('#home h1');
  heading?.focus({preventScroll:true});
  window.scrollTo({top:0, behavior:'instant'});
  trackProgress();
}
// On a phone the floating shortcut shares the tool row while the device is pinned.
new IntersectionObserver(([entry]) => {
  homeTop.classList.toggle('beside-model', entry.intersectionRatio >= .98);
}, {threshold:[.98]}).observe(instrument);
for (const button of [homeTop,toTop]) button.onclick = startOfPage;
$('#leave').onclick = leave;

// Native Tab scrolling stops when the target is inside the viewport, even if the
// pinned device covers it. Recheck after the browser has placed keyboard focus.
$('#experience').addEventListener('focusin', ({target}) => {
  if (!target.matches('.facet-tab, .field-link')) return;
  requestAnimationFrame(() => {
    if (target !== document.activeElement || !target.matches(':focus-visible')) return;
    const box = target.getBoundingClientRect();
    const device = instrument.getBoundingClientRect();
    if (box.left < device.right && box.right > device.left && box.top < device.bottom + 12 &&
        getComputedStyle(instrument).position === 'sticky') {
      window.scrollBy({top:box.top - device.bottom - 12, behavior:'instant'});
    }
  });
});
window.addEventListener('scroll', trackProgress, {passive:true});
window.addEventListener('resize', trackProgress);
new ResizeObserver(trackProgress).observe(document.body);
new ResizeObserver(() => {
  if (!reader.hidden) document.body.style.setProperty('--bar-height', reader.offsetHeight + 'px');
}).observe(reader);

function releaseDiagrams() {
  story.querySelector('#match-clocks')?.cleanup?.();
}

function openReader(id) {
  releaseDiagrams();
  if (!chapter) {
    // When Back undoes the Home shortcut, keep the original launching screen.
    if (!home.hidden && history.state?.readingAt != null) shelf = history.state.originShelf || '';
    else remember(shelf ? libraryPosition : homePosition);
  }
  chapter = id;
  library.hidden = true;
  home.hidden = true;
  $('.skip').hidden = true;
  story.hidden = false;
}

function showChapter(w) {
  openReader(w.id);
  renderReader(w.name);
  const viewer = Boolean(productMedia[w.id]);
  const lab = w.id === 'labchik', war = w.id === 'aurora', plan = w.id === 'pilot';
  const illustration = lab ? labDiagram() : viewer ? caseViewer(w.id) : cover(w.id);
  const links = war ? w.links.slice(1) : w.links;
  const evidence = links.map(external).join('');
  const facts = plan ? ['Стадия','Контекст','Процесс'] :
    [lab || war ? 'Лаборатория' : 'Период','Моя роль','Технологии'];
  document.title = w.name + ' — Анатолий Соболев';
  story.innerHTML = `
    <article class="project-story" data-work="${w.id}">
      <div class="opener${viewer || lab ? ' case-opening' : ''}"><div class="wrap">
        <div class="headline">
          <h1 tabindex="-1">${w.title || w.name}</h1>
          <div class="case-context"><span class="mobile-case-name">${lab ? '' : w.name+(war ? '' : ' · ')}</span>${w.status || shortLabel[w.id]}</div>
          <p>${w.lead || w.intro}</p>
          <div class="case-links">
            <button type="button" class="read-on">${exampleActions[w.id] || 'О проекте'} ${svg('down')}</button>
            ${lab ? `<button type="button" class="text-link tour-link">Экраны Лабчика ${svg('down')}</button>` : ''}
            ${war ? external(w.links[0]) : ''}
          </div>
          ${w.projectEvent ? `<a href="${reportRoute(w.projectEvent,'team')}" class="case-team text-link">Как я вёл команду ${svg('arrow')}</a>` : ''}
        </div>
        ${illustration}
      </div></div>
      <div class="wrap">
        <dl class="facts">${[w.time,w.role,w.tools].map((value,i) =>
          `<div><dt>${facts[i]}</dt><dd>${value}</dd></div>`).join('')}</dl>
        ${illustratedStory(w)}
        <section class="experiment" id="try" tabindex="-1"></section>
        ${lab ? caseViewer(w.id) : ''}
        ${war ? optimizationChapter(w.links[0][0]) : ''}
        <section class="prose result"><h2>${w.body[2]}</h2><div>
          <p>${w.body.at(-1)}</p>
          ${evidence ? `<div class="sources">${evidence}</div>` :
            `<button class="text-link propose">Обсудить пилот ${svg('out')}</button>`}
        </div></section>${fieldNotes(w)}
      </div>
    </article>
    <div class="wrap onward">${nextProject(w)}</div>`;
  showReferences(story.querySelector('.result'), w.id);
  experiments[w.id]($('#try'));
  if (lab) {
    mountLabDiagram($('#story .lab-diagram'));
    mountStickers($('#story .sticker-story'));
  }
  if (war) {
    mountViewer('warPlans', $('#story .blueprint-view'));
    mountClockDemo($('#match-clocks'));
  }
  if (viewer) mountViewer(w.id);
  if ($('.propose')) $('.propose').onclick = () => $('#discuss').click();
  if ($('[data-return]')) $('[data-return]').onclick = leave;
  function jumpToExample(destination) {
    destination.scrollIntoView({ block: 'start', behavior: noMotion.matches ? 'instant' : 'smooth' });
    destination.focus({ preventScroll: true });
  }
  $('.read-on').onclick = () => jumpToExample(war ? $('#match-clocks') : $('#try'));
  if (lab) $('.tour-link').onclick = () => jumpToExample($('#app-tour'));
  startOfPage();
}
// Native anchors move within the main page. The two deeper views retain their
// own focus and scroll positions, including a case reached through the catalogue.
const homePosition = { y: 0, focus: null },
  libraryPosition = { y: 0, focus: null };
let shelf = '',
  surveyed = false;
function remember(position) {
  position.y = scrollY;
  position.focus = document.activeElement;
}
function restore(position) {
  const view = document.documentElement;
  const top = position.y;
  const target = position.focus;
  window.scrollTo({ top, behavior: 'instant' });
  if (!target?.isConnected || target === document.body) return;
  target.focus({ preventScroll: true });
  // The browser can reapply the previous fragment after popstate. Restore the
  // precise point of departure after that step, including the selected module.
  requestAnimationFrame(() => {
    if (!view.contains(target) || !target.getClientRects().length) return;
    if (document.activeElement === document.body) target.focus({ preventScroll: true });
    if (document.activeElement === target && Math.abs(scrollY - top) > 1)
      window.scrollTo({ top, behavior: 'instant' });
  });
}
function clearChapter() {
  releaseDiagrams();
  chapter = '';
  dialog.onkeydown = null;
  story.hidden = true;
  story.replaceChildren();
}
function showIndex(toStart = false) {
  if (!chapter && !shelf) return;
  clearChapter();
  shelf = '';
  library.hidden = true;
  document.title = homeTitle;
  home.hidden = false;
  $('.skip').hidden = false;
  reader.hidden = true;
  if (toStart) startOfPage();
  else restore(homePosition);
  trackProgress();
}
function archiveJump(section) {
  const block = document.getElementById(section);
  block.scrollIntoView({ behavior: 'instant' });
  block.querySelector('h2').focus({ preventScroll: true });
}
function showSheet(id, section) {
  const returning = chapter && shelf === id;
  const fromShortcut = !returning && history.state?.shelfAt != null;
  if (!home.hidden && !fromShortcut) remember(homePosition);
  clearChapter();
  home.hidden = true;
  $('.skip').hidden = true;
  library.hidden = false;
  shelf = id;
  if (id === 'education') prepareSurvey();
  for (const el of sheets) el.hidden = el.id !== id;
  const page = document.getElementById(id);
  const heading = page.querySelector('h1');
  document.title = heading.textContent.trim() + ' — Анатолий Соболев';
  renderReader(heading.textContent.trim());
  if (fromShortcut) {
    const link = Array.from(page.querySelectorAll('a')).find(a => a.href === history.state.shelfLink);
    restore({y:history.state.shelfAt, focus:link || reader.querySelector('.reader-home')});
  }
  else if (returning) restore(libraryPosition);
  else {
    startOfPage();
    if (section === 'photos' || section === 'coverage') archiveJump(section);
  }
}
function enter(w, trigger) {
  const from = trigger.querySelector('.cover');
  if (!document.startViewTransition || noMotion.matches || !from) {
    navigate(w);
    return;
  }
  from.style.viewTransitionName = 'artwork';
  let to;
  const transition = document.startViewTransition(() => {
    from.style.viewTransitionName = '';
    navigate(w);
    to = story.querySelector('.opener .projection, .opener .cover');
    if (to) to.style.viewTransitionName = 'artwork';
  });
  transition.finished.finally(() => {
    from.style.viewTransitionName = '';
    if (to) to.style.viewTransitionName = '';
  });
}
function pushReader(hash) {
  if (chapter) {
    const link = document.activeElement?.closest('a');
    const openNotes = Array.from(story.querySelectorAll('.algorithm-notes details'))
      .flatMap((note,i) => note.open ? [i] : []);
    history.replaceState({
      ...history.state, openNotes, originShelf:shelf, readingAt: scrollY, readingLink: link?.getAttribute('href'),
    }, '', location.href);
  }
  history.pushState({ portfolio: true, nested: !!chapter, from: chapter || shelf || 'home' }, '', hash);
}
function navigate(w) {
  if (!chapter || chapter.startsWith('event/')) pushReader('#project/' + w.id);
  else history.replaceState({ ...history.state, readingAt: null, readingLink: null }, '', '#project/' + w.id);
  showChapter(w);
}
function leave() {
  if (history.state?.portfolio && (history.state.nested || homePosition.focus || libraryPosition.focus)) {
    history.back();
  } else {
    if (chapter.startsWith('event/') && chapter.split('/').length > 2) {
      history.replaceState(null, '', reportRoute(chapter.split('/')[1]));
      syncRoute();
      return;
    }
    if (!chapter && shelf === 'grades') {
      history.replaceState(null, '', '#education');
      syncRoute();
      return;
    }
    const destination = chapter.startsWith('event/') || shelf === 'archive' ? '#events'
      : shelf === 'teams' ? '#leadership' : shelf === 'practice' ? '#engineering'
      : shelf === 'education' ? '#foundation' : '#projects';
    history.replaceState(null, '', destination);
    showIndex();
    $(destination).scrollIntoView({ behavior: 'instant' });
    $(destination).querySelector('a,button')?.focus({ preventScroll: true });
  }
}
function restoreReading() {
  const pos = history.state;
  if (pos?.readingAt == null) return;
  const target = Array.from(document.querySelectorAll('#story a, #reader a'))
    .find((a) => a.getAttribute('href') === pos.readingLink);
  if (target) target.focus({preventScroll: true});
  scrollTo({top: pos.readingAt, behavior:'instant'});
}
function syncRoute() {
  const key = location.hash.slice(1);
  if (dialog.open && chapter !== key) dialog.close();
  $('#missing-work').hidden = !history.state?.missingWork;
  $('#missing-event').hidden = !history.state?.missingEvent;
  if (key.startsWith('event/')) {
    const [id, requested] = key.slice(6).split('/');
    if (Object.hasOwn(reports, id) && eventRecord(id)) {
      const part = eventSections(id).some(([page]) => page === requested) ? requested : '';
      const route = reportRoute(id, part);
      if (location.hash !== route) history.replaceState(history.state, '', route);
      if (chapter !== route.slice(1)) showEvent(id, part);
      restoreReading();
    } else {
      history.replaceState({missingEvent:true}, '', '#archive');
      $('#missing-event').hidden = false;
      showSheet('archive');
    }
    return;
  }
  if (key === 'plan' || key.startsWith('project/')) {
    const w = findWork(key === 'plan' ? 'pilot' : key.slice(8));
    if (w) {
      if (w.id !== chapter) showChapter(w);
      restoreReading();
      return;
    }
    history.replaceState({ missingWork: true }, '', '#catalog');
    showSheet('catalog');
    $('#missing-work').hidden = false;
    return;
  }
  const id = ['photos', 'coverage', 'achievements'].includes(key) ? 'archive' : key;
  if (sheets.some((el) => el.id === id)) {
    if (chapter || shelf !== id) showSheet(id, key);
    return;
  }
  showIndex();
}
document.addEventListener('click', (event) => {
  if (
    event.defaultPrevented ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  )
    return;
  const target = event.target.closest('[data-case]');
  const link = event.target.closest('a[href^="#"]');
  if (target) {
    const w = findWork(target.dataset.case);
    if (w) {
      event.preventDefault();
      target.focus({ preventScroll: true });
      enter(w, target);
    }
    return;
  }
  if (!link) return;
  const key = link.hash.slice(1);
  if (link.classList.contains('reader-home')) {
    event.preventDefault();
    if (shelf && !chapter) {
      history.replaceState({...history.state, shelfAt:scrollY, shelfLink:null}, '', location.href);
    }
    pushReader('#top');
    showIndex(true);
    return;
  }
  if (link.closest('.archive-shortcuts')) {
    event.preventDefault();
    history.replaceState(history.state, '', link.hash);
    archiveJump(key);
    return;
  }
  if (key.startsWith('event/')) {
    event.preventDefault();
    const hash = link.hash;
    if (dialog.contains(link)) dialog.close();
    else link.focus({ preventScroll: true });
    if (hash === location.hash) { startOfPage(); return; }
    pushReader(hash);
    syncRoute();
    return;
  }
  if (sheets.some((el) => el.id === key)) {
    event.preventDefault();
    if (key === 'catalog') showAllProjects();
    link.focus({ preventScroll: true });
    if (shelf === 'grades' && key === 'education' && history.state?.from === key) {
      history.back();
      return;
    }
    if (shelf && !chapter) {
      history.replaceState({...history.state, shelfAt:scrollY, shelfLink:link.href}, '', location.href);
    }
    history.pushState({ portfolio: true, from: shelf || 'home', nested:!!shelf }, '', link.hash);
    syncRoute();
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && (chapter || shelf) && !dialog.open) leave();
});
window.addEventListener('popstate', syncRoute);
window.addEventListener('hashchange', syncRoute);
renderJournal();
prepareEducation();
syncRoute();

// Sources and assumptions for all four independent deltas are in docs/optimization.md.
// The comparison illustrates one cycle. The budget solver belongs to the original project.
function compareProcesses(root) {
  const sample = [
    {
      name: 'Заявка',
      a: 68,
      b: 245,
      actions: [
        ['Сократить очередь к руководителю', 24, 'b'],
        ['Сократить очередь к эксперту по рискам', 12, 'b'],
        ['Автоматически сверять реквизиты', 4.2, 'a'],
        ['Готовить разбор документов для эксперта', 2.7, 'a'],
      ],
    },
    {
      name: 'Отчёт',
      a: 155,
      b: 525,
      actions: [
        ['Сократить очередь к руководителю', 96, 'b'],
        ['Собирать данные из трёх систем по API', 18, 'a'],
        ['Сверять показатели по формулам', 12.25, 'a'],
        ['Заполнять повторяющиеся поля', 8.25, 'a'],
      ],
    },
  ];
  root.classList.add('process');
  const fmt = (n) => n.toLocaleString('ru-RU', { maximumFractionDigits: 2 });
  root.innerHTML =
    '<div class="lab-head"><h2>Где теряется время?</h2><div class="choices" role="group" aria-label="Учебный процесс">' +
    sample.map((s, i) => '<button data-idx="' + i + '">' + s.name + '</button>').join('') +
    '</div></div><div class="analysis"><div class="plot"></div><div class="measures"></div></div><p class="note">Расчёт на один цикл по учебным данным команды. Для очередей предполагаем сокращение ожидания на 20%. Согласование остаётся за человеком. ' +
    external([
      'https://github.com/TarlanNaz/stankin-hackathon-2026/blob/main/docs/optimization.md',
      'Исходные данные',
    ]) +
    '</p>';
  const states = sample.map((s) => s.actions.map((_, k) => k < 2));
  let selected = -1;
  function choose(i) {
    if (selected === i) return;
    selected = i;
    const s = sample[i],
      total = s.a + s.b,
      base = root.querySelector('.plot'),
      list = root.querySelector('.measures');
    root.querySelectorAll('.choices button').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    list.innerHTML =
      '<p>Выберите изменения</p>' +
      s.actions
        .map(
          ([title, value], k) =>
            '<label><input type="checkbox" ' +
            (states[i][k] ? 'checked' : '') +
            '><span>' +
            title +
            '</span><em>−' +
            fmt(value) +
            ' мин</em></label>',
        )
        .join('');
    const bar = (label, cls) =>
      '<div class="bar-block ' +
      cls +
      '"><div>' +
      label +
      '<strong></strong></div><div class="bar"><i></i><i></i></div></div>';
    base.innerHTML =
      '<output aria-live="polite"></output>' +
      bar('Сейчас', 'before') +
      bar('По расчёту', 'after') +
      '<div class="legend"></div>';
    function setBar(cls, a, b) {
      const row = base.querySelector(cls);
      row.querySelector('strong').textContent = fmt(a + b) + ' мин';
      row.querySelector('i').style.width = (a / total) * 100 + '%';
      row.querySelector('i+i').style.width = (b / total) * 100 + '%';
    }
    setBar('.before', s.a, s.b);
    function recalc() {
      const r = { a: s.a, b: s.b };
      list.querySelectorAll('input').forEach((box, k) => {
        states[i][k] = box.checked;
        if (box.checked) r[s.actions[k][2]] -= s.actions[k][1];
      });
      const saved = total - r.a - r.b;
      setBar('.after', r.a, r.b);
      base.querySelector('output').innerHTML =
        '<b>' +
        (saved > 0 ? '−' : '') +
        fmt(saved) +
        ' мин</b><span>' +
        (saved > 0
          ? 'Цикл короче на ' + fmt(Math.round((saved * 1000) / total) / 10) + '%'
          : 'Исходный процесс') +
        '</span>';
      base.querySelector('.legend').innerHTML =
        '<span>Работа · ' + fmt(r.a) + ' мин</span><span>Ожидание · ' + fmt(r.b) + ' мин</span>';
    }
    list.onchange = recalc;
    recalc();
  }
  root.querySelectorAll('button').forEach((el, i) => (el.onclick = () => choose(i)));
  choose(0);
}

function architecture(root) {
  root.classList.add('architecture');
  root.innerHTML = `<div class="lab-head"><h2>Путь одного приказа</h2>
      <div class="choices" role="group" aria-label="Устройство"><button>Компьютер</button><button>Телефон</button></div>
    </div>
    <div class="coordinates">
      <div class="map-input">
        <button type="button" class="plane" aria-label="Указать точку. Используйте стрелки для перемещения">
          <img src="assets/cases/war-touch.webp" alt="" width="1400" height="639" loading="lazy"><i></i>
        </button>
        <div class="target-readout"><output></output><p>Укажите цель на снимке или сдвиньте метку стрелками.</p></div>
      </div>
      <div class="pathway" aria-live="polite">
        <div><small>Ввод</small><strong></strong><p></p></div>
        <div><small>Runtime</small><strong>Приказ в очереди</strong><p>На следующем такте ядро ищет путь к цели.</p></div>
        <div><small>WorldView</small><strong>Кадр на экране</strong><p>Отрисовка получает новое положение отряда.</p></div>
      </div>
    </div>
    <p class="note">Здесь я показываю перевод команды на условной сетке. Способ ввода меняется, приказ для ядра остаётся тем же.</p>`;
  const flow = root.querySelector('.pathway');
  const controls = root.querySelectorAll('.choices button');
  function send() {
    if (noMotion.matches) return;
    flow.getAnimations({subtree:true}).forEach(a=>a.cancel());
    flow.querySelectorAll('div').forEach((el,i)=>{
      el.animate([{color:'var(--action)'},{color:'var(--action)',offset:.65},{color:'var(--ink)'}],
        {duration:520, delay:i*280, easing:'ease-out'});
      el.animate([{transform:'scale(.64)'},{transform:'scale(1.48)',offset:.4},{transform:'scale(1)'}],
        {pseudoElement:'::before',duration:510,delay:i*280,easing:'ease-out'});
    });
  }
  function draw(touch) {
    controls.forEach((b,i)=>b.setAttribute('aria-pressed',i===touch));
    root.classList.toggle('touch',!!touch);
    flow.querySelector('strong').textContent=touch?'Касание':'Щелчок мыши';
    flow.querySelector('p').textContent=touch?'Учитываем положение и масштаб карты под пальцем.':'Переводим положение курсора в координаты карты.';
  }
  controls.forEach((b,i)=>b.onclick=()=>{draw(i);send()});
  coordinates(root,send);
  draw(1);
}

// The same four routes and costs as the opening exercise in the published textbook.
function deliveryPlan(root) {
  root.classList.add('delivery');
  root.innerHTML = `<div><h2>Поменяйте маршруты</h2>
    <p>Два склада обмениваются заказами на один ящик. Вместо рейсов за 3 и 4 рубля получаются два рейса по рублю. Экономия за обмен — 5 рублей.</p>
    <label for="slider">Число обменов <b></b></label>
    <input id="slider" type="range" min="0" max="3" step="1" value="0">
    <output for="slider" aria-live="polite"></output></div>
    <div><table><caption>Стоимость доставки</caption><thead><tr><th>Откуда</th><th>В «Парк»</th><th>В «Мир»</th></tr></thead>
    <tbody>${[1,2].map(n=>`<tr><th>Склад ${n}</th><td></td><td></td></tr>`).join('')}</tbody>
    <tfoot><tr><th>Всего</th><td>4 ящика</td><td>5 ящиков</td></tr></tfoot></table>
    <p class="note">В ячейках — количество ящиков и цена доставки одного ящика.</p></div>`;
  const slider = root.querySelector('input');
  slider.oninput = () => {
    const n = Number(slider.value), counts = [4-n,2+n,n,3-n];
    root.querySelector('b').textContent = n+' из 3';
    root.querySelectorAll('tbody td').forEach((el,i)=>{
      el.innerHTML = `<span>${counts[i]} × ${[3,1,1,4][i]} ₽</span>`;
      el.style.setProperty('--share',counts[i]/5);
    });
    root.querySelector('output').textContent = (26-5*n)+' ₽'+(n===3?' · найден минимум':' за 9 ящиков');
  };
  slider.oninput();
}

// Base mine tier zero, unit yield multiplier. The job changes the resource, not the mine.
function campReturns(root) {
  root.classList.add('camp');
  root.innerHTML = `<h2>Что накопится на базе?</h2>
    <p>Задайте поручение для лагеря. При возвращении героя шахта даёт две единицы руды. Рабочие приносят ещё до трёх единиц выбранного ресурса.</p>
    <div class="camp-work"><div>
      <div class="choices" role="group" aria-label="Задание рабочих">${['Руда','Дерево','Провизия','Отдых'].map(label=>`<button>${label}</button>`).join('')}</div>
      <label for="workers">Рабочих на базе <b></b></label>
      <input id="workers" type="range" min="0" max="5" value="2">
      <p class="note">Начальный уровень шахты, множитель добычи 1. Четвёртый и пятый рабочие уже не увеличивают бонус.</p>
    </div><div class="yields" aria-live="polite">${['Руда','Дерево','Провизия'].map(name=>`<div><span>${name}</span><i></i><strong></strong></div>`).join('')}</div></div>`;
  const buttons = root.querySelectorAll('.choices button'), slider = root.querySelector('input');
  let job = 1;
  function refresh() {
    const n = Number(slider.value);
    root.querySelector('b').textContent = n;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===job)));
    root.querySelectorAll('.yields div').forEach((row,i)=>{
      const count = (i===0?2:0) + (i===job?Math.min(n,3):0);
      row.querySelector('strong').textContent = '+'+count;
      row.style.setProperty('--share',count/5);
    });
  }
  buttons.forEach((b,i)=>b.onclick=()=>{job=i;refresh()});
  slider.oninput=refresh;
  refresh();
}

function proposal(root) {
  root.classList.add('proposal');
  const stages = [
    [
      'Письмо',
      '«Хотим, чтобы студенты видели свободные переговорные и могли забронировать их с телефона. Сейчас показываем занятость комнат на бумаге у входа».',
      'Посмотреть черновик',
    ],
    [
      'Черновик помощника',
      'Задача — бронирование с телефона. Данные о занятости — на бумаге. Неясно, кто будет обновлять расписание и что считать успешной бронью.',
      'Проверить вопросы',
    ],
    ['Проверка куратора', 'Какие вопросы стоит задать заказчику?', 'Собрать вопросы'],
  ];
  root.innerHTML =
    '<h2>Заявка на бронирование</h2><p class="note">Вымышленный пример. Черновик подготовлен заранее, данные никуда не отправляются.</p><div class="steps" role="group" aria-label="Этап заявки"></div><div class="paper"></div>';
  const area = root.querySelector('.paper'),
    nav = root.querySelector('.steps');
  nav.innerHTML = stages.map((s, i) => '<button>' + (i + 1) + '. ' + s[0] + '</button>').join('');
  const questions = [
    'Кто будет обновлять расписание комнат?',
    'В какой момент бронь считается подтверждённой?',
    'Как отменить бронь, если встреча сорвалась?',
  ];
  function step(n) {
    nav.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', n === i));
    area.innerHTML =
      '<p>' +
      stages[n][1] +
      '</p>' +
      (n === 2
        ? questions
            .map((q, i) => '<label><input type="checkbox" ' + (i < 2 ? 'checked' : '') + '>' + q + '</label>')
            .join('')
        : '') +
      '<button class="text-link">' +
      stages[n][2] +
      ' ' +
      svg('arrow') +
      '</button>';
    area.querySelector('button').onclick = () => {
      if (n < 2) {
        step(n + 1);
        return;
      }
      const chosen = questions.filter((q, i) => area.querySelectorAll('input')[i].checked);
      area.innerHTML =
        '<p>Вопросы для встречи</p><ol>' +
        chosen.map((q) => '<li>' + q + '</li>').join('') +
        '</ol><button class="text-link">Начать сначала ' +
        svg('reset-icon') +
        '</button>';
      area.querySelector('button').onclick = () => step(0);
    };
    area.onchange = () => {
      area.querySelector('button').disabled = !area.querySelector('input:checked');
    };
  }
  nav.querySelectorAll('button').forEach((b, i) => (b.onclick = () => step(i)));
  step(0);
}

// Synthetic terrain. Cache the isolines and redraw only the moving section and its profile.
function survey() {
  const screen = $('.survey canvas'),
    slider = $('#transect'),
    output = $('#elevation');
  const width = screen.width,
    height = 670,
    ctx = screen.getContext('2d');
  const plate = document.createElement('canvas');
  plate.width = width;
  plate.height = height;
  const pen = plate.getContext('2d');
  function hill(x, y, cx, cy, dx, dy) {
    return Math.exp(-(((x - cx) / dx) ** 2 + ((y - cy) / dy) ** 2));
  }
  function level(x, y) {
    x = x / width;
    y = y / height;
    const u = x + 0.036 * Math.sin(y * 12 + x * 9) + 0.01 * Math.sin(y * 27 - x * 17);
    const v = y + 0.075 * Math.sin(x * 11 - y * 2) + 0.02 * Math.sin(x * 20 + y * 17);
    return (
      85 +
      92 * hill(u, v, 0.28, 0.24, 0.25, 0.3) +
      102 * hill(u, v, 0.74, 0.72, 0.21, 0.33) +
      47 * hill(u, v, 0.4, 0.89, 0.16, 0.29) +
      60 * hill(u, v, 0.94, 0.13, 0.23, 0.44) -
      25 * hill(u, v, 0.08, 0.7, 0.18, 0.28)
    );
  }
  function line(c, x, y, u, v) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(u, v);
    c.stroke();
  }
  const spacing = 5,
    z = [];
  for (let y = 0; y <= height; y += spacing) {
    z.push([]);
    for (let x = 0; x <= width; x += spacing) z.at(-1).push(level(x, y));
  }
  // Linear edge intersections of successive contour levels in the sampled height field.
  for (let h = 60; h <= 205; h += 4) {
    pen.beginPath();
    for (let j = 0; j < z.length - 1; j++) {
      for (let i = 0; i < z[j].length - 1; i++) {
        const a = z[j][i],
          b = z[j][i + 1],
          c = z[j + 1][i + 1],
          d = z[j + 1][i];
        if (h <= Math.min(a, b, c, d) || h > Math.max(a, b, c, d)) continue;
        const x = i * spacing,
          y = j * spacing;
        const cross = [];
        if (a < h !== b < h) cross.push([x + (spacing * (h - a)) / (b - a), y]);
        if (b < h !== c < h) cross.push([x + spacing, y + (spacing * (h - b)) / (c - b)]);
        if (c < h !== d < h) cross.push([x + (spacing * (h - d)) / (c - d), y + spacing]);
        if (d < h !== a < h) cross.push([x, y + (spacing * (h - a)) / (d - a)]);
        for (let k = 0; k < cross.length; k += 2) {
          pen.moveTo(...cross[k]);
          pen.lineTo(...cross[k + 1]);
        }
      }
    }
    pen.lineWidth = h % 20 === 0 ? 2.3 : 1.15;
    pen.strokeStyle = h % 20 === 0 ? '#dce4da' : '#9da7a4';
    pen.stroke();
  }
  pen.strokeStyle = '#ffffff9a';
  pen.lineWidth = 1.5;
  for (let x = 80; x < width; x += 160)
    for (let y = 82; y < height; y += 160) {
      line(pen, x - 7, y, x + 7, y);
      line(pen, x, y - 7, x, y + 7);
    }
  for (const [x, y] of [
    [288, 154],
    [841, 475],
    [149, 482],
    [980, 126],
  ]) {
    pen.fillStyle = '#212524';
    pen.fillRect(x - 9, y - 22, 100, 44);
    pen.fillStyle = '#ebede7';
    pen.beginPath();
    pen.arc(x, y, 5, 0, Math.PI * 2);
    pen.fill();
    pen.font = '500 23px Golos, sans-serif';
    pen.fillText(level(x, y).toFixed(1).replace('.', ','), x + 14, y + 8);
  }
  function profile() {
    const cut = 37 + (Number(slider.value) / 100) * (height - 74);
    ctx.fillStyle = '#212524';
    ctx.fillRect(0, 0, width, screen.height);
    ctx.drawImage(plate, 0, 0);
    const accent = '#ff6833';
    ctx.lineWidth = 4;
    ctx.strokeStyle = accent;
    line(ctx, 0, cut, width, cut);
    ctx.font = '600 25px Golos, sans-serif';
    ctx.textAlign = 'center';
    for (const [x, name] of [
      [36, 'А'],
      [width - 36, 'Б'],
    ]) {
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.arc(x, cut, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16171b';
      ctx.fillText(name, x, cut + 8);
    }
    ctx.strokeStyle = '#525855';
    ctx.lineWidth = 1.3;
    for (let gy = 722; gy <= 938; gy += 54) line(ctx, 35, gy, width - 35, gy);
    for (let gx = 35; gx < width - 34; gx += 105) line(ctx, gx, 722, gx, 938);
    let hi = -Infinity,
      lo = Infinity;
    ctx.beginPath();
    for (let x = 0; x <= width; x += 2) {
      const v = level(x, cut);
      hi = Math.max(v, hi);
      lo = Math.min(v, lo);
      ctx.lineTo(35 + (x * (width - 70)) / width, 938 - (v - 50) * 1.44);
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.lineTo(width - 35, 938);
    ctx.lineTo(35, 938);
    ctx.closePath();
    const wash = ctx.createLinearGradient(0, 740, 0, 950);
    wash.addColorStop(0, '#ff642daa');
    wash.addColorStop(1, '#ff57220a');
    ctx.fillStyle = wash;
    ctx.fill();
    ctx.fillStyle = '#d2d7d4';
    ctx.fillText('А', 35, 978);
    ctx.fillText('Б', width - 35, 978);
    ctx.fillText('Перепад высот  ' + (Math.round(hi) - Math.round(lo)) + ' м', width / 2, 978);
    output.textContent = Math.round(lo) + ' – ' + Math.round(hi) + ' м';
  }
  function drag(e) {
    const bounds = screen.getBoundingClientRect();
    const y = ((e.clientY - bounds.top) * screen.height) / bounds.height;
    slider.value = String(Math.round(((y - 37) / (height - 74)) * 100));
    profile();
  }
  screen.onpointerdown = (e) => {
    if (e.button !== 0) return;
    screen.setPointerCapture(e.pointerId);
    drag(e);
  };
  screen.onpointermove = (e) => {
    if (screen.hasPointerCapture(e.pointerId)) drag(e);
  };
  slider.oninput = profile;
  profile();
}
function prepareSurvey() {
  if (!surveyed) {
    surveyed = true;
    document.fonts.ready.then(survey);
  }
}

// Short exhibits below the lead stories use local material, without remote previews.
function exhibitSwitch(root, heading, labels, render) {
  root.innerHTML =
    '<div class="lab-head"><h2>' +
    heading +
    '</h2><div class="choices" role="group" aria-label="' +
    heading +
    '">' +
    labels.map((t) => '<button>' + t + '</button>').join('') +
    '</div></div><div class="exhibit-body" aria-live="polite"></div>';
  const keys = [...root.querySelectorAll('button')],
    body = root.querySelector('.exhibit-body');
  function set(i) {
    keys.forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    body.innerHTML = render(i);

  }
  keys.forEach((b, i) => (b.onclick = () => set(i)));
  set(0);
}
// Show why row and column detection must see the same board snapshot.
function lineCheck(root) {
  root.classList.add('app-shots');
  const filled = [3,11,19,24,25,26,27,28,29,30,31,35,43,51,59];
  const frames = [
    ['Две линии почти готовы','В строке и столбце осталась одна общая пустая клетка. Что случится, если её заполнить?'],
    ['Один ход, две линии','Я сначала нахожу все заполненные линии. Если сейчас стереть строку, при проверке столбца в нём обнаружится пустая клетка.'],
    ['15 клеток','В строке восемь клеток, в столбце тоже восемь. Общая клетка всего одна, поэтому я убираю 15 клеток за один проход.'],
  ];
  exhibitSwitch(root, 'Что исчезнет с поля?', ['До хода','Проверка','Итог'], i => {
    const cells = Array.from({length:64},(_,n)=>{
      const state = !filled.includes(n) ? '' : i===2 ? 'cleared' :
        i===1 ? 'matched' : n===27 ? 'vacant' : 'taken';
      return `<i class="${state}"></i>`;
    }).join('');
    return `<div><strong>${frames[i][0]}</strong><p>${frames[i][1]}</p>
      <p class="note">Схема проверки поля 8 × 8. Снимки игры — в начале статьи.</p></div>
      <div class="matrix-check" aria-hidden="true">${cells}</div>`;
  });
}

function eventTime(root) {
  root.classList.add('deadline');
  const stamp = new Date('2026-12-27T20:30:00Z');
  function clock(i) {
    const fmt = style => new Intl.DateTimeFormat('ru-RU', {
      timeZone: i ? 'Europe/Moscow' : 'Asia/Omsk', ...style,
    }).format(stamp);
    return [fmt({hour:'2-digit',minute:'2-digit'}),fmt({day:'numeric',month:'long'})];
  }
  function times(i) {
    const [hour,day] = clock(i), [other,otherDay] = clock(1-i);
    return `<div><strong>${hour}</strong><span>${day}</span></div>
      <div><p>${i?'В Омске':'В Москве'} в этот момент ${other}, ${otherDay}. ${otherDay===day?
        'В обоих городах дата совпадает.':'Участнику из Омска нужно сохранить в календаре уже следующий день.'}</p>
      <p class="note">Пример срока регистрации. Передвиньте ползунок и найдите границу суток.</p></div>`;
  }
  exhibitSwitch(root, 'Когда подать заявку?', ['Омск','Москва'], times);
  root.insertAdjacentHTML('beforeend', `<div class="deadline-scale">
    <label for="deadline-hour">Время по Москве <b>23:30</b></label>
    <input id="deadline-hour" type="range" min="0" max="47" step="1" value="47">
  </div>`);
  const slider = root.querySelector('input');
  slider.oninput = () => {
    // Midnight in Moscow falls on the previous UTC date.
    stamp.setTime(Date.UTC(2026,11,26,21,30*slider.valueAsNumber));
    const local = clock(1)[0];
    slider.setAttribute('aria-valuetext',local);
    root.querySelector('.deadline-scale b').textContent=local;
    const i = root.querySelector('.choices button:first-child').getAttribute('aria-pressed')==='true'?0:1;
    root.querySelector('.exhibit-body').innerHTML=times(i);
  };
  slider.setAttribute('aria-valuetext',clock(1)[0]);
}

function attribution(root) {
  root.classList.add('byline');
  const states = [
    ['Личный архив','Черновик доступен автору и уполномоченному владельцу проекта. В ленте его нет.', ['Текст','Имя автора','Правка']],
    ['На проверке','Автор отправил текст на модерацию. В общей ленте история появится после одобрения.', ['Текст','Проверка']],
    ['Анонимная история','Читателю видна история без имени аккаунта. Если в самом рассказе остались личные детали, их по-прежнему можно прочитать.', ['Текст','Отклики']],
  ];
  exhibitSwitch(root, 'Кто видит историю', ['Личная','На проверке','Публичная'], (i) =>
    `<blockquote><p>«Перед первой защитой я переписал начало выступления пять раз. А на сцене просто показал работающий прототип».</p>
       <span>${states[i][0]}</span></blockquote>
    <div><p>${states[i][1]}</p><ul class="story-fields">${states[i][2].map(label=>`<li>${label}</li>`).join('')}</ul>
    <p class="note">Пример на вымышленном тексте. Данные никуда не отправляются.</p></div>`);
}

function gerund(root) {
  root.classList.add('grammar');
  const words = [
    ['music','Я люблю музыку. На вопрос «что я люблю?» отвечает существительное music. А что получится, если поставить на его место действие?'],
    ['playing','Я люблю играть. В ту же позицию после enjoy я ставлю действие. Беру play, добавляю -ing и получаю playing.'],
    ['writing','Я люблю писать. У write перед -ing исчезает конечная e. Роль слова в предложении остаётся той же.'],
  ];
  exhibitSwitch(root, 'Что именно я люблю?', ['Музыку','Играть','Писать'], i =>
    `<div lang="en">I enjoy <em>${words[i][0]}</em>.</div><p>${words[i][1]}</p>`);
}

function coordinates(root,send) {
  const board = root.querySelector('.coordinates');
  let x = 65,
    y = 39;
  const plane = board.querySelector('.plane');
  function draw() {
    x = Math.max(0, Math.min(100, x));
    y = Math.max(0, Math.min(100, y));
    plane.style.setProperty('--x', x + '%');
    plane.style.setProperty('--y', y + '%');
    board.querySelector('output').textContent =
      'X ' + String(x).padStart(3, '0') + '    Y ' + String(y).padStart(3, '0');
  }
  plane.onclick = (e) => {
    if (!e.detail) {
      x = (x + 15) % 101;
      y = (y + 15) % 101;
    } else {
      const b = plane.getBoundingClientRect();
      x = Math.round(((e.clientX - b.left) * 100) / b.width);
      y = Math.round(((e.clientY - b.top) * 100) / b.height);
    }
    draw();
    send();
  };
  plane.onkeydown = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    x += e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    y += e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    draw();
    send();
  };
  draw();
}

// A walkthrough from the team's Karfogen demo. Never connects to a model or a printer.
function agentTrace(root) {
  const steps = [
    ['Запрос', 'Что нужно человеку', 'Модель выделяет из запроса назначение детали, нагрузку и требования к точности. Числа для принтера на этом шаге ещё не выбраны.', 'Колесо конвейера', 'Запрос для примера', 'Конвейер везёт пачки бумаги. Нагрузка на колесо до 18 кг, допуск отверстия под вал ±0,1 мм.'],
    ['Инструмент', 'Что видит агент', 'Через протокол MCP агент вызывает инструмент анализа модели в слайсере. Тот измеряет деталь. Для следующего шага важны ось вращения и пропорции колеса.', 'analyze_mesh', 'Геометрия', 'Ширина 25 мм, диаметр 59 мм. Отношение 25 / 59 ≈ 0,42. Геометрия симметрична относительно оси.'],
    ['Правила', 'Почему выбран этот режим', 'Программа сопоставляет геометрию с требованиями к точности, нагрузке и свойствам материалов. Она выбирает из того, что доступно на принтере, и возвращает аргументы для каждого решения.', 'recommend_setup', 'Выбор в прототипе', 'Режим 5D для тела вращения. Материал Enduse PA6. Ограничение — чувствительность к влаге.'],
    ['Результат', 'Что проверяет инженер', 'Слайсер рассчитывает время и расход. Человек видит причины выбора и может проверить, соответствует ли он условиям работы. Оценка слайсера ещё не говорит о прочности напечатанной детали.', '6 ч 43 мин · 37 г', 'Прогноз слайсера', 'Проект 3MF и команды G-code. В прототипе их можно сохранить для проверки.'],
  ];
  root.classList.add('agent-trace');
  root.innerHTML = `<h2>Как агент готовит деталь к печати</h2>
    <div class="agent-steps" role="group" aria-label="Шаги работы агента">${steps.map(([name],i)=>
      `<button type="button" data-trace="${i}" aria-controls="trace-result"><span>0${i+1}</span> ${name}</button>`).join('')}</div>
    <div class="trace-inspect"><conveyor-part></conveyor-part>
      <div id="trace-result" aria-live="polite" aria-atomic="true"></div>
    </div>
    <div class="trace-foot"><p>Геометрия по STL из задания. Показаны результаты прототипа без подключения к принтеру.</p>
      <button type="button" class="text-link"></button></div>`;
  const buttons = root.querySelectorAll('[data-trace]'), next = root.querySelector('.trace-foot button');
  function select(index) {
    const [,heading,copy,result,tag,note] = steps[index];
    root.querySelector('conveyor-part').step?.(index);
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    root.querySelector('#trace-result').innerHTML = `<div><h3>${heading}</h3><p>${copy}</p></div>
      <div class="trace-value"><small>${tag}</small><strong>${result}</strong><p>${note}</p></div>`;
    const dest = (index+1)%steps.length;
    next.innerHTML = (dest?'Далее · '+steps[dest][0]:'К первому шагу') + svg('arrow');
    next.onclick=()=>select(dest);
  }
  buttons.forEach((button,i)=>button.onclick=()=>select(i));
  select(0);
}
