// Event pages own the PDF files. A text entry alone never publishes a scan.
const archivePages = new Map([
  ['archive', 'События'], ['awards', 'Награды'], ['coverage', 'Публикации'], ['photos', 'Фото'],
]);

function archiveTabs(current) {
  return Array.from(archivePages, ([id, label]) =>
    `<a data-archive href="#${id}"${current === id ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('');
}

const credentials = [
  {
    kind: 'Награды', event: 'hack-in-home', preview: true,
    title: 'Диплом за II место в кейсе Альфа-Банка',
    detail: 'Всероссийский хакатон Hack iN Home · МГТУ «СТАНКИН» · команда FiveDegrees',
  },
  {
    kind: 'Награды', event: 'honour', preview: true,
    title: 'Командная награда «Визуально Вау»',
    detail: 'Открытое демо игр для ОС «Аврора» · «Честь Авроры» · команда Double Win',
  },
  {
    kind: 'Участие', event: 'mos',
    title: 'Диплом участника хакатона «Открой#Моспром»',
    detail: 'Автоматический подбор параметров 3D-печати',
  },
  {
    kind: 'Обучение и практика', date: '1 июля – 31 августа 2026',
    title: 'Справка о стажировке в ООО «КРАСАВЧИК»',
    detail: 'Разработка программного обеспечения и командная работа · 176 часов',
  },
  {
    kind: 'Награды', event: 'uxwin',
    title: 'Диплом победителя в номинации «Лучшее представление и защита проекта»',
    detail: 'I региональный UX-хакатон ОмГТУ · команда Primi gradus',
  },
  {
    kind: 'Награды', event: 'mayhack',
    title: 'Диплом за II место на региональном хакатоне',
    detail: '«Цифровые технологии и автоматизация управления» · ОмГТУ',
  },
  {
    kind: 'Участие', event: 'mayconf',
    title: 'Сертификат участника XVII Всероссийской научно-практической конференции',
    detail: '«Информационные технологии и автоматизация управления» · ОмГТУ · доклад о разработке игр на Godot для ОС «Аврора»',
  },
  {
    kind: 'Награды', event: 'honour',
    title: 'Почётная грамота ассоциации «Омская цифра»',
    detail: 'За разработку проекта и участие в открытом демо игр для ОС «Аврора»',
  },
  {
    kind: 'Награды', event: 'digital-mvp',
    title: 'Диплом победителя в номинации «Лучший MVP»',
    detail: 'Цифровой хакатон · Ассоциация «ИТ-Кластер Сибири» · Омск',
  },
  {
    kind: 'Обучение и практика', date: '2026',
    title: 'Сертификат выпускника ИТ‑Лаборатории «Проектим»',
    detail: 'Омск',
  },
  {
    kind: 'Участие', date: '4 ноября 2025',
    title: 'Сертификат участника соревнования «Город героев»',
    detail: 'Образовательный центр «Махаон» · Омск · команда Primi gradus',
  },
  {
    kind: 'Награды', event: 'infosoft',
    title: 'Диплом победителя в номинации «Глубокая проработка идеи цифрового решения»',
    detail: 'Хакатон «Инфософт» · OM FEST · Омск',
  },
];

function credentialEntry({event, date, title, detail, preview}) {
  const doc = preview && reports[event].document;
  const content = `<span class="credential-date">${date || eventRecord(event).date}</span>
    <span class="credential-copy"><strong>${title}</strong><span>${detail}</span></span>`;
  const caption = event
    ? `<a href="${reportRoute(event)}">${content}${svg('arrow')}</a>`
    : `<div>${content}</div>`;
  if (!doc) return `<li class="credential">${caption}</li>`;
  return `<li class="credential">
    <button class="credential-scan" type="button" data-document="${event}" aria-haspopup="dialog"
      aria-label="Рассмотреть документ. ${title}">
      <img src="assets/events/${doc.file}.jpg" alt="" loading="lazy" decoding="async">
      <span class="round">${svg('plus')}</span>
    </button>
    ${caption}
  </li>`;
}

function renderCredentials(kind) {
  const items = credentials.filter(row => !kind || row.kind === kind);
  const featured = items.filter(row => row.preview);
  const rest = items.filter(row => !row.preview);
  $('#proof-index').innerHTML = (featured.length
    ? `<ul class="credential-gallery">${featured.map(credentialEntry).join('')}</ul>` : '') +
    `<ul class="credential-list">${rest.map(credentialEntry).join('')}</ul>`;
  for (const button of document.querySelectorAll('.credential-scan')) {
    button.onclick = () => showDocument(reports[button.dataset.document].document);
  }
}

// Only link to publications and event pages here. Source code and working materials
// remain in the detailed project pages.
function collectCoverage() {
  const categories = ['Омские СМИ', 'Хабр и отраслевые СМИ', 'Вузы', 'Сообщества и соцсети', 'Площадки и организаторы'];
  const excluded = new Set(['Код и проверка','Итоги и документы','По теме доклада','Пример из проекта','Проект и релизы']);
  const unique = new Map();
  for (const event of awards) {
    const item = reports[event.id];
    const links = event.link ? [[event.link, event.source, item.source, item.published], ...item.links] : item.links;
    for (const link of links) {
      const [url, publisher, title, date, type] = link;
      const host = new URL(url).hostname;
      if (excluded.has(type) || ['github.com','gitverse.ru','ppt-online.org'].includes(host)) continue;
      const group = type === 'Региональные СМИ' ? 0
        : ['habr.com','suvitruf.ru','sudostroenie.info','densus.ru'].includes(host) ? 1
        : /(^|\.)(omgtu\.ru|sibadi\.org)$/.test(host) ? 2
        : ['t.me','vk.ru','vk.com'].includes(host) ? 3 : 4;
      if (unique.has(url) && unique.get(url).group <= group) continue;
      const search = [publisher, title, date, event.title, event.event, host, categories[group]].join(' ').toLowerCase();
      unique.set(url, {group, link, search});
    }
  }
  const sources = [...unique.values()];
  return categories.map((name, i) => ({name, sources: sources.filter(row => row.group === i)}));
}

function renderArchive() {
  filters('#proof-filter', [...new Set(credentials.map(row => row.kind))], renderCredentials);
  const groups = collectCoverage();
  const search = $('#press-search');
  const index = $('#press-index');
  const status = $('#press-status');
  const count = groups.reduce((sum, group) => sum + group.sources.length, 0);
  function update() {
    const query = search.value.toLowerCase().trim();
    let matches = 0;
    index.innerHTML = groups.map(({name, sources}, i) => {
      const links = sources.filter(item => item.search.includes(query)).map(item => item.link);
      if (!links.length) return '';
      matches += links.length;
      return `<details class="press-group"${i === 0 || query ? ' open' : ''}>
        <summary><span>${name}&nbsp;<small>${links.length}</small></span>${svg('plus')}</summary>
        <div class="press-list">${pressLinks(links)}</div>
      </details>`;
    }).join('');
    status.textContent = !query ? `Ссылок в архиве — ${count}`
      : matches ? `Найдено ${matches} из ${count}` : 'Совпадений нет. Измените запрос или очистите поиск.';
    $('#press-clear').hidden = !search.value;
  }
  search.oninput = update;
  $('#press-clear').onclick = () => {
    search.value = '';
    update();
    search.focus();
  };
  update();
}
