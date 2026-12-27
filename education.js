// Один ряд на каждую запись в справке ОмГАУ, в её порядке.
// [Дисциплина, зачётные единицы, оценка]. null в последнем столбце означает зачёт.
// Для последней строки физкультуры в графе единиц стоит «х», числового значения нет.
const transcript = [
  ['Геодезия', 5, 5],
  ['Математика', 5, 5],
  ['Физика', 5, 5],
  ['Геоморфология с основами геологии', 4, 5],
  ['История', 2, null],
  ['Инженерная графика', 4, null],
  ['Иностранный язык 1', 4, null],
  ['Информатика', 2, null],
  ['Введение в специальность', 2, null],
  ['История', 4, 5],
  ['Иностранный язык 1', 3, 5],
  ['Геодезия', 4, 5],
  ['Информатика 1', 2, 5],
  ['Физика', 3, null],
  ['Инженерная графика', 2, null],
  ['Математика', 4, null],
  ['Физика', 4, 5],
  ['Математика', 4, 5],
  ['Философия', 2, null],
  ['Русский язык и культура речи', 3, null],
  ['Геодезическое инструментоведение', 4, null],
  ['Геодезия', 3, null],
  ['Прикладная информатика в геодезии', 4, null],
  ['Теория математической обработки геодезических измерений', 3, null],
  ['Теория математической обработки геодезических измерений', 4, 5],
  ['Геодезия', 4, 5],
  ['Математика', 4, 5],
  ['Философия', 4, 5],
  ['Метрология, стандартизация и сертификация', 3, null],
  ['Высшая геодезия и основы координатно-временных систем', 3, null],
  ['Дистанционное зондирование (топографическое дешифрирование)', 3, null],
  ['Теория вероятностей и математическая статистика', 5, 5],
  ['Астрономия', 4, 5],
  ['Безопасность жизнедеятельности', 4, 5],
  ['Высшая геодезия и основы координатно-временных систем', 4, 5],
  ['Макроэкономика', 3, null],
  ['Спутниковые системы и технологии позиционирования', 4, null],
  ['Теоретическая механика', 5, 5],
  ['Спутниковые системы и технологии позиционирования', 4, 5],
  ['Дистанционное зондирование и фотограмметрия (фотограмметрия)', 8, 5],
  ['Прикладная геодезия', 3, null],
  ['Геодезическая астрономия с основами астрометрии', 4, null],
  ['Математическое моделирование геопространственных данных', 3, null],
  ['Основы 3D моделирования в системе AutoCAD', 3, null],
  ['Экология', 5, 5],
  ['Математическое моделирование геопространственных данных', 4, 5],
  ['Дистанционное зондирование и фотограмметрия (аэрокосмические съёмки)', 5, 5],
  ['Технология строительства', 4, 5],
  ['Микроэкономика', 3, null],
  ['Прикладная геодезия', 3, null],
  ['Общая электротехника и радиоэлектроника', 4, null],
  ['Прикладная геодезия', 5, 5],
  ['Геодезические работы при ведении кадастра', 3, 5],
  ['Основы научных исследований', 3, null],
  ['Автоматизированные методы инженерно-геодезических работ', 3, null],
  ['Физическая культура', 2, null],
  ['Физическая культура', null, null],
];

// First year, 2025/26. Hours and grades are separate from the university's rating points.
// Two assessments of the same subject in different semesters are separate records.
const omgtuYear = [
  {
    exams: [
      ['Физика', 144, 5],
      ['Алгоритмы и структуры данных', 108, 5],
    ],
    graded: [
      ['Основы российской государственности', 72, 5],
      ['Основы командной разработки', 72, 5],
    ],
    passes: [
      ['Основы проектной деятельности', 72],
      ['Документация программного обеспечения', 108],
      ['Иностранный язык', 72],
      ['Введение в разработку программного обеспечения', 108],
      ['Математика', 108],
      ['Физическая культура и спорт', 72],
      ['Профессиональная карьера в области информационных технологий', 108],
    ],
  },
  {
    exams: [
      ['Объектно-ориентированное программирование', 108, 5],
      ['Математика', 144, 5],
    ],
    graded: [
      ['Введение в разработку программного обеспечения', 72, 5],
      ['Основы проектной деятельности', 72, 5],
      ['Учебная практика (ознакомительная практика)', 216, 5],
    ],
    passes: [
      ['Анализ и управление требованиями', 72],
      ['Арифметические и логические основы вычислительных систем', 72],
      ['Инженерия тестирования', 72],
      ['Практика речевой деятельности', 72],
      ['Физическая культура и спорт (элективная дисциплина)', 82],
      ['Дизайн интерфейсов и пользовательского опыта', 72],
      ['Иностранный язык', 72],
    ],
  },
];

function prepareOmgtu() {
  const graded = omgtuYear.flatMap(term => [...term.exams, ...term.graded]);
  const average = graded.reduce((sum, [, , mark]) => sum + mark, 0) / graded.length;
  document.querySelectorAll('[data-omgtu-average]').forEach(node => {
    node.textContent = average.toFixed(1).replace('.', ',');
  });
  const rows = list => list.map(([name, hours, mark]) => `<tr>
    <th scope="row">${name}</th><td>${hours}</td><td>${mark ? '<strong>'+mark+'</strong>' : 'Зачтено'}</td>
  </tr>`).join('');
  const keyCourses = [
    'Алгоритмы и структуры данных',
    'Объектно-ориентированное программирование',
    'Основы командной разработки',
    'Введение в разработку программного обеспечения',
  ];
  document.getElementById('it-subjects').innerHTML = rows(keyCourses.map(name => graded.find(course=>course[0]===name)));
  document.getElementById('it-records').innerHTML = omgtuYear.map(({exams,graded,passes},i) => {
    const title = i ? 'Второй семестр' : 'Первый семестр';
    const group = (name,list) => `<tbody>
      <tr class="assessment-type"><th scope="rowgroup" colspan="3">${name}</th></tr>
      ${rows(list)}
    </tbody>`;
    return `<section class="it-term">
      <h2>${title}</h2>
      <table class="academic-table it-marks">
        <caption class="sr">${title} · Оценки</caption>
        <thead><tr><th scope="col">Дисциплина</th><th scope="col">Часы</th><th scope="col">Оценка</th></tr></thead>
        ${group('Экзамены',exams)}
        ${group('Дифференцированные зачёты',graded)}
      </table>
      <details>
        <summary>Зачёты без оценки (${passes.length}) ${svg('plus')}</summary>
        <table class="academic-table it-passes">
          <caption class="sr">${title} · Зачёты без оценки</caption>
          <thead><tr><th scope="col">Дисциплина</th><th scope="col">Часы</th><th scope="col">Результат</th></tr></thead>
          <tbody>${rows(passes)}</tbody>
        </table>
      </details>
    </section>`;
  }).join('');
}

function prepareEducation() {
  prepareOmgtu();
  const subjects = new Map();
  const marks = [];
  const result = grade => grade === null ? 'Зачтено' : 'Отлично';
  const lines = transcript.map(([course, credits, grade], index) => {
    if (!subjects.has(course)) subjects.set(course, []);
    subjects.get(course).push({credits, grade});
    if (grade !== null) marks.push(grade);
    const row = document.createElement('tr');
    row.innerHTML = `<td>${index + 1}</td><th scope="row">${course}</th>
      <td>${credits ?? '<span aria-label="Не указано">—</span>'}</td>
      <td>${grade === null ? result(grade) : '<strong>'+result(grade)+'</strong>'}</td>`;
    return {row, grade, course:course.toLowerCase().replaceAll('ё', 'е')};
  });
  const average = (marks.reduce((sum, mark) => sum + mark, 0) / marks.length)
    .toFixed(1).replace('.', ',');
  for (const el of document.querySelectorAll('[data-average]')) el.textContent = average;
  for (const el of document.querySelectorAll('[data-transcript-count]')) el.textContent = lines.length;
  for (const el of document.querySelectorAll('[data-mark-count]')) el.textContent = marks.length;
  for (const el of document.querySelectorAll('[data-pass-count]')) el.textContent = lines.length - marks.length;
  for (const el of document.querySelectorAll('[data-subject-count]')) el.textContent = subjects.size;

  // Group the results by assessment type here. The full transcript retains
  // the official course titles, original order and credit units for each entry.
  const core = [
    ['Математика'], ['Физика'], ['Геодезия'],
    ['Теория вероятностей и математическая статистика', 'Теория вероятностей и статистика'],
    ['Теория математической обработки геодезических измерений', 'Обработка геодезических измерений'],
    ['Математическое моделирование геопространственных данных', 'Моделирование геоданных'],
  ];
  const passed = `<span class="sr">Зачтено</span><svg class="pass-mark icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m4.5 12.5 5 5 10-11"/></svg>`;
  const absent = '<span class="sr">Нет записи</span><span class="no-pass" aria-hidden="true">—</span>';
  document.querySelector('#core-subjects').innerHTML = core.map(([course, name=course]) => {
    const records = subjects.get(course);
    const grades = records.filter(record => record.grade !== null);
    const results = grades.map(({grade}) => '<span>'+grade+'</span>').join(' ');
    return `<tr><th scope="row" title="${course}">${name}</th>
      <td><div class="subject-marks">${results}</div></td>
      <td>${records.length > grades.length ? passed : absent}</td></tr>`;
  }).join('');

  const list = document.querySelector('#grade-list');
  const search = document.querySelector('#grade-search');
  const empty = document.querySelector('#no-grades');
  const count = document.querySelector('#grade-count');
  const filters = [...document.querySelectorAll('#grade-filter button')];
  let mode = 'all';
  list.append(...lines.map(item => item.row));
  function update() {
    const terms = search.value.toLowerCase().replaceAll('ё', 'е').trim().split(/\s+/);
    let shown = 0;
    for (const {row, grade, course} of lines) {
      const match = mode === 'all' || (mode === 'pass' ? grade === null : grade === 5);
      row.hidden = !match || !terms.every(word => course.includes(word));
      if (!row.hidden) shown++;
    }
    empty.hidden = shown !== 0;
    count.textContent = 'Показано ' + shown + ' из ' + lines.length;
    filters.forEach(button => button.setAttribute('aria-pressed',String(mode === button.dataset.mark)));
  }
  for (const button of filters) button.onclick = () => {
    mode = button.dataset.mark;
    update();
  };
  search.oninput = update;
  empty.querySelector('button').onclick = () => {
    search.value = '';
    mode = 'all';
    update();
    search.focus();
  };
  update();

  // Page 69. The change in word order is easier to see with the same three words.
  const phrase = document.getElementById('phrase');
  const modes = [...document.querySelectorAll('#phrase-mode button')];
  const forms = ['I <b>am</b> here.', '<b>Am</b> I here?', 'I am <b>not</b> here.'];
  function chooseForm(index) {
    phrase.innerHTML = forms[index];
    modes.forEach((mode,i) => mode.setAttribute('aria-pressed',String(i === index)));
  }
  modes.forEach((mode,i) => mode.onclick = () => chooseForm(i));
  chooseForm(0);
}
