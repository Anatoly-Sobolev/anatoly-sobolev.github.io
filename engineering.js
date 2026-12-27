// These diagrams are local, interactive explanations. They never connect to the lab.
const labModules = [
  ['Hermes', 'Как работает агент',
    'Лабчик работает на базе Hermes Agent. Он разбирает запрос и выбирает инструмент для работы с задачами или CRM. Выберите модуль на схеме, чтобы увидеть его роль.'],
  ['Telegram', 'Из сообщения в событие',
    'Лабчик находит в переписке сдачу работы или причину задержки. У события остаётся ссылка на источник. Если задача не определена, статус менять рано.'],
  ['Реестр', 'Что записывает код в базу',
    'В SQLite хранятся задачи, роли, источники и история. Перед записью код сверяет автора и этап работы. Повторный разбор того же сообщения не создаст вторую сдачу.'],
  ['CRM', 'Кто ведёт компанию',
    'Лабчик собирает сведения о компании и указывает источники. Черновик досье имеет свою версию. Обновление досье сохраняет договор и ответственного менеджера.'],
  ['Сводка', 'Что попадает на телефон',
    'Панель на React получает снимок реестра через API. Каждый видит свои задачи. У меня есть ещё сводка по отделам, сроки и вопросы, по которым ждут решения.'],
];

function labDiagram() {
  return `<figure class="lab-diagram">
    <div class="lab-board" role="group" aria-label="Архитектура Лабчика. Выберите модуль">
      <img src="assets/labchik.svg" width="1000" height="520" alt="В центре системы агент Hermes. С ним связаны четыре модуля."/>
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
      <h2>Проверим на примере</h2>
      <div class="choices" role="group" aria-label="Сценарий Лабчика">
        ${['Задача','CRM','Отчёт'].map(name=>`<button type="button">${name}</button>`).join('')}
      </div>
    </div>
    <div class="lab-desk">
      <div class="lab-input"></div>
      <div class="lab-output" role="status" aria-atomic="true"></div>
    </div>
    <div class="lab-foot"><p class="note">Здесь вымышленные данные. Пример работает в браузере.</p>
      <button class="text-link lab-reset" type="button">Начать заново</button>
    </div>
    <details class="under-hood"><summary>Как панель обменивается данными с базой</summary>
      <p>Основной реестр хранится локально. На телефоне я открываю мини-приложение в Telegram. Оно получает через FastAPI снимок нужных записей. В него попадают короткие факты и ссылки на сообщения. Вся переписка для этого не нужна.</p>
      <p>Если я принимаю работу, команда уходит обратно через связующий сервис. Локальный код проверяет права и состояние задачи, записывает действие в историю и возвращает подтверждение. При следующем обновлении в панели виден результат.</p>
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
    const [submit, accept] = controls('Готова новая сборка', 'Попробуйте принять работу до того, как разработчик её сдаст. Затем проведите задачу по всем этапам.', ['Сдать работу','Принять работу']);
    const stages = ['В работе','На проверке','Принято'];
    let at = 0;
    function draw(text) {
      paint(stages[at], stages, at, text);
    }
    submit.onclick = () => {
      if (at === 2) return draw('Задача уже закрыта. Повторно сдавать её не нужно.');
      if (at === 1) return draw('Эта сдача уже есть в истории. Повтор того же сообщения не изменил задачу.');
      at = 1;
      draw('Исполнитель сдал сборку. Лабчик связал сообщение с задачей, код проверил автора. Теперь я могу посмотреть результат.');
    };
    accept.onclick = () => {
      if (!at) return draw('Приёмка остановлена. В истории пока нет сдачи. Сначала исполнитель должен передать сборку на проверку.');
      if (at === 2) return draw('В отчёте по-прежнему один результат. Задача уже принята.');
      at = 2;
      draw('Я подтвердил приёмку. В истории остались два события, а в отчёт пойдёт один результат.');
    };
    draw('За сборку отвечает разработчик. Закрыть задачу после проверки могу я.');
  }
  function dossier() {
    const [edit, save, refresh] = controls('Двое открыли одно досье', 'Лабчик уточняет сведения о компании. Сохраните свою правку раньше него и попробуйте записать его ответ.', ['Изменить досье','Записать ответ','Сверить заново']);
    let stored = 1, read = 1, saved = false;
    function draw(text, at = 0) {
      paint('Версия в CRM · ' + stored, ['Чтение','Сверка','Запись'], at, text);
    }
    edit.onclick = () => {
      stored++;
      draw('Вы обновили досье. У Лабчика осталась версия ' + read + '. Попробуйте сохранить его ответ.', 0);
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
      draw('Лабчик получил версию ' + read + '. После сверки с вашими правками обновлённый ответ можно записать.', 1);
    };
    draw('Оба начали с версии 1. В досье есть сведения о компании и ссылки на источники.');
  }
  function summary() {
    const entries = [
      ['Сборка приложения','Разработчик',1],
      ['Сборка приложения','Тестировщик',1],
      ['Макет главной','Дизайнер',2],
    ];
    input.innerHTML = `<h3>Сколько работ принято?</h3>
      <p>Выберите, чей вклад учесть за последние 14 дней.</p>
      <fieldset><legend>Участники и их задачи</legend>
        ${entries.map(([task,role])=>`<label><input type="checkbox" checked><span>${role}<small>${task}</small></span></label>`).join('')}
      </fieldset>`;
    const boxes = [...input.querySelectorAll('input')];
    function count() {
      const selected = entries.filter((_,i)=>boxes[i].checked);
      const n = new Set(selected.map(item=>item[2])).size;
      output.innerHTML = `<strong>${n} ${['результатов','результат','результата'][n]}</strong>
        <div class="lab-tally">${[['Участников',selected.length],['Принято работ',n]].map(([label,num])=>
          `<div><span>${label}</span><b>${num}</b><i style="--units:${num}"></i></div>`).join('')}</div>
        <p>${selected.length>n?'Над сборкой работали двое. Я вижу вклад каждого, но в отчёте сборка учитывается один раз.':'Отчёт считает уникальные задачи. Выберите разработчика и тестировщика вместе, чтобы проверить подсчёт.'}</p>`;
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
  return `<section class="prose clock-story">
      <h2>Сколько раз рисовать поле?</h2>
      <div>
        <p>Допустим, на карте сотни юнитов. Если каждый получит собственный узел Godot, придётся обходить их ещё и в дереве сцены. У нас юнит живёт в данных матча. Общий модуль WorldView за один проход рисует тех, кто попал на экран.</p>
        <p>И тут интереснее всего. Можно реже перерисовывать поле, туман войны и миникарту, а касание обрабатывать в каждом кадре. Я могу двигать камеру, даже если за это время на поле не успело измениться ни одной клетки.</p>
      </div>
    </section>
    <section class="experiment match-clocks" id="match-clocks" tabindex="-1" aria-label="Интерактивная модель оптимизации Warcraft II">
      <div class="clock-title"><h2>Секунда под нагрузкой</h2>
        <button type="button" class="run-clock">Показать в движении</button>
      </div>
      <div class="clock-controls">
        <label for="load-step">Нагрузка <strong id="load-text"></strong></label>
        <input id="load-step" type="range" min="0" max="4" step="1" value="1" aria-describedby="load-explanation">
      </div>
      <div class="clock-ruler" aria-hidden="true"><span>0</span><span>250</span><span>500</span><span>750</span><span>1000 мс</span></div>
      <div class="tracks">${['Ввод и камера','Игровое ядро','Обновление поля'].map(label=>
        `<div class="clock-row"><span>${label}</span><b></b><div class="clock-pulses" aria-hidden="true"></div></div>`).join('')}
        <div class="clock-needle" aria-hidden="true"></div>
      </div>
      <p id="load-explanation" aria-live="polite"></p>
      <p class="note">Модель при 60 кадрах в секунду. Частоты обновления поля взяты из игры. Для иллюстрации перегрузки я выбрал 20 тактов. Реальная частота зависит от устройства и карты.</p>
    </section>
    <a class="habr-study" href="${url}" rel="noopener noreferrer" target="_blank">
      <span class="habr-mark">Хабр</span>
      <div><strong>Warcraft II любой ценой, или Как мы переносили игру на ОС «Аврора»</strong>
        <p>В статье я подробнее разобрал импорт карт, устройство ядра и работу с ИИ при переносе механик.</p>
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
  let sweep;
  function play() {
    sweep?.cancel();
    if (noMotion.matches) return;
    sweep = needle.animate([{left: '0%'},{left:'100%'}], {duration:1000, easing:'linear'});
  }
  function draw() {
    const [label,field,logic,reason] = levels[slider.valueAsNumber];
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
}
