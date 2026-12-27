// The interactive examples run locally and use fictional data.
function submissionExamples() {
  return `<details class="submission-examples">
    <summary>Как система различает обещание, сдачу и приёмку</summary>
    <dl>
      <div><dt>«Завтра сдам сборку»</dt><dd>Обещание исполнителя. Статус остаётся «В работе».</dd></div>
      <div><dt>«Сборка готова, сдаю на проверку»</dt><dd>Сообщение исполнителя. Задача переходит на проверку.</dd></div>
      <div><dt>«Сборку проверил, принимаю»</dt><dd>Решение руководителя. Результат входит в отчёт.</dd></div>
    </dl>
    <small>Примеры сообщений для одной задачи. Данные вымышлены.</small>
  </details>`;
}

function illustratedStory(w) {
  if (w.id === 'aurora') return `<section class="war-blueprint" aria-labelledby="engine-title">
    <div class="engine-copy">
      <h2 id="engine-title">${w.chapter}</h2><p>${w.body[0]}</p>
      <details><summary>Роль ИИ в разработке</summary><p>${w.body[1]}</p></details>
    </div>
    ${caseViewer('warPlans')}
  </section>`;
  return `<section class="prose"><h2>${w.chapter || 'Гипотеза'}</h2><div>
    ${w.body.slice(0,2).map(paragraph => `<p>${paragraph}</p>`).join('')}
    ${w.id === 'hermes' ? submissionExamples() : ''}
  </div></section>`;
}

const labModules = [
  ['Hermes', 'Как меняется статус задачи',
    'Разработчик пишет «Сборка готова». Hermes Agent находит задачу по переписке. Если сообщение отправил исполнитель, задача получает статус «На проверке».'],
  ['Telegram', 'Исходное сообщение',
    'В карточке задачи сохраняется ссылка на источник. Руководитель может открыть исходную переписку и сверить, что именно сдал разработчик.'],
  ['Реестр', 'История задачи в SQLite',
    'У каждой сдачи есть автор, время и ссылка на сообщение. Если агент обработает его повторно, второй записи о сдаче не появится.'],
  ['CRM', 'Обновление карточки клиента',
    'Пока Hermes готовит сведения о компании, менеджер может изменить карточку. Если версия изменилась, сервис отклоняет запись и сохраняет правки менеджера.'],
  ['Сводка', 'Решение руководителя',
    'В мини-приложении Telegram руководитель видит сроки и работы на проверке. Панель на React позволяет принять сборку или вернуть её с замечаниями.'],
];

function labDiagram() {
  return `<figure class="lab-diagram">
    <div class="lab-board" role="group" aria-label="Система на базе Hermes Agent. Выберите модуль">
      <img src="assets/hermes-system.svg" width="1000" height="520" alt="Hermes Agent связывает Telegram с реестром задач, CRM и сводкой руководителя."/>
      <svg viewBox="0 0 1000 520" aria-hidden="true">
        ${['212 116','788 116','212 404','788 404'].map(p =>
          `<path pathLength="100" d="M${p}L500 260"/>`).join('')}
      </svg>
      ${labModules.map(([name],i) =>
        `<button type="button" class="module-key" data-node="${i}" aria-pressed="false"><span>${name}</span></button>`).join('')}
    </div>
    <figcaption aria-live="polite" aria-atomic="true"></figcaption>
  </figure>`;
}

function mountLabDiagram(root) {
  const keys = root.querySelectorAll('button'), wires = root.querySelectorAll('path');
  function select(index) {
    const [,title,note] = labModules[index];
    keys.forEach((key,i) => {
      key.setAttribute('aria-pressed',i===index);
    });
    wires.forEach((wire,i) => wire.classList.toggle('flowing',!index || i===index-1));
    root.querySelector('figcaption').innerHTML = `<strong>${title}</strong><span>${note}</span>`;
  }
  keys.forEach((key,i) => key.onclick=()=>select(i));
  select(0);
}

function labScenarios(root) {
  root.classList.add('lab-scenarios');
  root.innerHTML = `<div class="lab-head">
      <h2>Система в действии</h2>
      <div class="choices" role="group" aria-label="Сценарий работы системы">
        ${['Задача','CRM','Отчёт'].map(name=>`<button type="button">${name}</button>`).join('')}
      </div>
    </div>
    <div class="lab-desk">
      <div class="lab-input"></div>
      <div class="lab-output" role="status" aria-atomic="true"></div>
    </div>
    <div class="lab-foot"><p class="note">Интерактивная модель с вымышленными данными.</p>
      <button class="text-link lab-reset" type="button">Начать заново</button>
    </div>
    <details class="under-hood"><summary>Обмен данными между приложением и реестром</summary>
      <p>Основной реестр хранится локально. Мини-приложение в Telegram получает через FastAPI краткую сводку по задачам со ссылками на исходные сообщения.</p>
      <p>При приёмке сервис проверяет права руководителя и текущий статус задачи. После записи в реестр он возвращает подтверждение. Панель показывает результат при следующем обновлении.</p>
    </details>`;

  const keys = root.querySelectorAll('.choices button');
  const input = root.querySelector('.lab-input'), output = root.querySelector('.lab-output');
  let current = 0;
  function paint(title, steps, active, note) {
    output.innerHTML = `<strong>${title}</strong>
      <ol>${steps.map((step,i)=>`<li ${i===active?'aria-current="step"':''} class="${i<=active?'reached':''}">${step}</li>`).join('')}</ol>
      <p>${note}</p>`;
  }
  function controls(title, note, labels) {
    input.innerHTML = `<h3>${title}</h3><p>${note}</p>
      <div class="lab-commands">${labels.map(name=>`<button type="button">${name}</button>`).join('')}</div>`;
    return input.querySelectorAll('button');
  }
  function submission() {
    const [submit, accept] = controls('Проверка сборки', 'Сдайте сборку от имени разработчика, затем примите её в роли руководителя.', ['Сдать работу','Принять работу']);
    const stages = ['В работе','На проверке','Принято'];
    let at = 0;
    function draw(text) {
      paint(stages[at], stages, at, text);
    }
    submit.onclick = () => {
      if (at === 2) return draw('Задача уже закрыта. Повторно сдавать её не нужно.');
      if (at === 1) return draw('Эта сдача уже есть в истории. Повторное сообщение не изменило статус задачи.');
      at = 1;
      draw('Hermes связал сообщение «Сборка готова» с задачей. Сервис проверил автора и передал работу руководителю.');
    };
    accept.onclick = () => {
      if (!at) return draw('Приёмка остановлена. Сначала разработчик должен сдать сборку.');
      if (at === 2) return draw('В отчёте по-прежнему один результат. Задача уже принята.');
      at = 2;
      draw('Руководитель подтвердил приёмку. В отчёт добавлена одна работа.');
    };
    draw('За сборку отвечает разработчик. Система разрешит приёмку после сдачи.');
  }
  function dossier() {
    const [edit, save, refresh] = controls('Карточка клиента', 'Менеджер и агент одновременно работают с карточкой. Измените досье и проверьте, сможет ли агент перезаписать ваши правки.', ['Изменить досье','Записать ответ','Сверить заново']);
    let stored = 1, read = 1, saved = false;
    function draw(text, at = 0) {
      paint('Версия в CRM · ' + stored, ['Чтение','Сверка','Запись'], at, text);
    }
    edit.onclick = () => {
      stored++;
      draw('Вы обновили досье. У агента осталась версия ' + read + '. Попробуйте сохранить его ответ.', 0);
    };
    save.onclick = () => {
      if (stored !== read) return draw('Версия ' + read + ' устарела. Запись остановлена, ваша правка на месте. Сверьте сведения с текущим досье.', 1);
      if (saved) return draw('Эти сведения уже сохранены. Договор и ответственный остались прежними.', 2);
      read = ++stored;
      saved = true;
      draw('Версии совпали. Новые сведения и источники сохранены, предыдущая запись осталась в истории.', 2);
    };
    refresh.onclick = () => {
      read = stored;
      saved = false;
      draw('Агент получил версию ' + read + '. После сверки с вашими правками обновлённый ответ можно записать.', 1);
    };
    draw('У менеджера и агента открыта одна версия досье. В нём хранятся сведения о компании и ссылки на источники.');
  }
  function summary() {
    const entries = [
      ['Сборка приложения','Разработчик',1],
      ['Сборка приложения','Тестировщик',1],
      ['Макет главной','Дизайнер',2],
    ];
    input.innerHTML = `<h3>Принятые работы</h3>
      <p>Выберите, чей вклад учесть за последние 14 дней.</p>
      <fieldset><legend>Участники и их задачи</legend>
        ${entries.map(([task,role])=>`<label><input type="checkbox" checked><span>${role}<small>${task}</small></span></label>`).join('')}
      </fieldset>`;
    const boxes = [...input.querySelectorAll('input')];
    function count() {
      const selected = entries.filter((_,i)=>boxes[i].checked);
      const n = new Set(selected.map(item=>item[2])).size;
      const result = n+' '+['результатов','результат','результата'][n];
      output.innerHTML = `<strong>${result}</strong>
        <div class="lab-tally">${[['Участников',selected.length],['Принято работ',n]].map(([label,num])=>
          `<div><span>${label}</span><b>${num}</b><i style="--units:${num}"></i></div>`).join('')}</div>
        <p>${selected.length>n?'Сборка засчитана один раз. В отчёте отражён вклад разработчика и тестировщика.':'Отчёт учитывает каждую принятую задачу один раз независимо от числа исполнителей.'}</p>`;
    }
    boxes.forEach(box=>box.onchange=count);
    count();
  }
  function open(i) {
    current=i;
    keys.forEach((key,n)=>key.setAttribute('aria-pressed',n===i));
    [submission,dossier,summary][i]();
  }
  keys.forEach((key,i)=>key.onclick=()=>open(i));
  root.querySelector('.lab-reset').onclick=()=>open(current);
  open(0);
}

// Illustrative timing, not a benchmark. Only the scheduled field refresh and
// match cadence change. The display is held at 60 FPS to isolate those costs.
function optimizationChapter(url) {
  return `<section class="experiment match-clocks" id="match-clocks" tabindex="-1" aria-label="Интерактивная модель оптимизации Warcraft II">
      <div class="clock-title"><h2>Секунда под нагрузкой</h2>
        <button type="button" class="run-clock">Показать в движении</button>
      </div>
      <p class="clock-intro">Измените нагрузку, чтобы сравнить частоту обработки ввода, расчёта матча и отрисовки карты.</p>
      <div class="clock-controls">
        <label for="load-step">Нагрузка <strong id="load-text"></strong></label>
        <input id="load-step" type="range" min="0" max="4" step="1" value="1" aria-describedby="load-explanation">
      </div>
      <div class="sampling" data-plot="movement" aria-hidden="true">
        <div><span>В ядре</span><i><b></b></i></div>
        <div><span>На экране</span><i><b></b></i></div>
      </div>
      <div class="clock-ruler" aria-hidden="true"><span>0</span><span>250</span><span>500</span><span>750</span><span>1000 мс</span></div>
      <div class="tracks">${['Ввод и камера','Игровое ядро','Обновление поля'].map(label=>
        `<div class="clock-row"><span>${label}</span><b></b><div class="clock-pulses" aria-hidden="true"></div></div>`).join('')}
        <div class="clock-needle" aria-hidden="true"></div>
      </div>
      <p id="load-explanation" aria-live="polite"></p>
      <p class="note">Модель при 60 кадрах в секунду. 20 тактов при перегрузке взяты для примера.</p>
      <details class="render-notes"><summary>Устройство отрисовки</summary>
        <p>Юнит хранится в данных матча. Модуль WorldView рисует видимых юнитов за один проход. На слабом устройстве поле, туман войны и миникарту можно обновлять реже, а камеру и касания — в каждом кадре.</p>
      </details>
    </section>
    <a class="habr-study" href="${url}" rel="noopener noreferrer" target="_blank">
      <span class="habr-mark">Хабр</span>
      <div><strong>Warcraft II любой ценой, или Как мы переносили игру на ОС «Аврора»</strong>
        <p>В статье разобраны импорт карт, устройство игрового ядра и применение ИИ при переносе механик.</p>
      </div>${svg('out')}
    </a>`;
}

function mountClockDemo(root) {
  const levels = [
    ['Низкая',60,30,'Два кадра на один такт. Камера уже сдвинулась, а ядро пока не сделало следующий шаг.'],
    ['Средняя',15,30,'На два такта приходится одно обновление поля. Ядро передаёт изменения, и за секунду отряд проходит прежнее расстояние.'],
    ['Высокая',8,30,'Поле обновляется восемь раз. Движение выглядит менее плавным, но ядро успевает выполнить все 30 тактов.'],
    ['Очень высокая',5,30,'Поле обновляется пять раз. Между соседними обновлениями проходит шесть тактов. Камера и ввод по-прежнему работают в каждом кадре.'],
    ['Перегрузка',5,20,'Даже редкой перерисовки мало. Ограничиваем число тактов за кадр и отбрасываем накопившееся отставание. Мир замедляется, порядок событий сохраняется, управление остаётся доступным.'],
  ];
  const slider = root.querySelector('input'), repeat = root.querySelector('.run-clock');
  const needle = root.querySelector('.clock-needle');
  const rows = root.querySelectorAll('.clock-row');
  const samples = [...root.querySelectorAll('.sampling i')];
  let animations = [];
  function stop() {
    animations.forEach(a=>a.cancel());
    animations=[];
  }
  function play() {
    stop();
    if (noMotion.matches) return;
    const [,field,logic] = levels[slider.valueAsNumber];
    // Both strips sample the same trajectory, at their own update frequency.
    // Quantise the screen to the last completed tick at that instant.
    const options = {duration:1000,iterations:3,fill:'forwards'};
    samples.forEach((lane,i)=>{
      const frequency = i ? field : logic;
      const frames=Array.from({length:frequency+1},(_,n)=>{
        const tick=Math.floor(n*logic/frequency);
        return {offset:n/frequency,transform:'translateX('+100*tick/30+'%)',easing:'steps(1,end)'};
      });
      animations.push(lane.animate(frames,options));
    });
    animations.push(needle.animate([{left:'0%'},{left:'100%'}],options));
  }
  function draw() {
    stop();
    const [label,field,logic,reason] = levels[slider.valueAsNumber];
    samples.forEach(lane=>{
      lane.style.setProperty('--position', 100 * logic / 30 + '%');
    });
    slider.setAttribute('aria-valuetext',label);
    root.querySelector('#load-text').textContent=label;
    root.querySelector('#load-explanation').textContent=reason;
    [60,logic,field].forEach((num,i)=>{
      const row = rows[i];
      row.querySelector('b').textContent = num + [' кадров', ' тактов', ' раз'][i];
      const marks = row.querySelector('.clock-pulses');
      marks.style.setProperty('--count',num);
      marks.innerHTML = '<i></i>'.repeat(num);
    });
  }
  repeat.onclick=play;
  slider.oninput=draw;
  slider.onchange=play;
  draw();
  // Start one preview when the plot first scrolls into view. CSS hides it in reduced motion mode.
  if (!noMotion.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries=>{
      if (!root.isConnected || !entries.some(entry=>entry.isIntersecting)) return;
      observer.disconnect();
      if (!animations.length) play();
    });
    observer.observe(root.querySelector('.sampling'));
    root.cleanup = ()=>{observer.disconnect();stop()};
  } else {
    root.cleanup = stop;
  }
}
