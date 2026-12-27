// These diagrams are local, interactive explanations. They never connect to the lab.
// Local artwork from the laboratory's own Telegram sticker set.
// Messages illustrate a situation. They are never sourced from a real conversation.
const labStickers = [
  ['hello', 'Приветствие', 'Привет! Я Лабчик. Сегодня у нас на проверке новая сборка.'],
  ['task', 'Задача', 'Нужно проверить форму заявки на телефоне. Возьмёшь?'],
  ['working', 'В работе', 'Записал, что ты взял задачу. Следующий шаг — собрать версию для проверки.'],
  ['question', 'Уточнение', 'Вижу «готово». Это про сборку или про макет?'],
  ['reminder', 'Напоминание', 'До встречи час. Получится показать форму заказчику?'],
  ['review', 'Проверка', 'Сборка у Анатолия. Теперь ждём его решения.'],
  ['accepted', 'Приёмка', 'Сборку приняли. Добавил результат в отчёт.'],
  ['coins', 'Лабкоины', 'Лабкоины за эту задачу появились в твоей истории.'],
  ['thanks', 'Благодарность', 'Спасибо, что заметил ошибку до встречи с заказчиком!'],
  ['rest', 'Отдых', 'На сегодня всё. Хорошего вечера!'],
];

function stickerImage(key, style, eager = false) {
  return `<img class="${style}" src="assets/labchik/${key}.webp" width="512" height="512"
    alt="" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
}

function stickerSection(w) {
  return `<section class="sticker-story" aria-labelledby="sticker-title">
    <div><h2 id="sticker-title">${w.chapter}</h2><p>${w.body[0]}</p>
      <div class="sticker-pack" role="group" aria-label="Примеры сообщений Лабчика">
        ${labStickers.map(([key,title])=>`<button type="button" aria-label="${title}" aria-controls="sticker-reply">
          ${stickerImage(key,'sticker-mini')}</button>`).join('')}
      </div>
      <p class="sticker-hint">${w.body[1]}</p>
    </div>
    <figure class="sticker-stage" id="sticker-reply" aria-live="polite" aria-atomic="true"></figure>
  </section>`;
}

function mountStickers(root) {
  const keys = [...root.querySelectorAll('button')], reply = root.querySelector('.sticker-stage');
  function choose(i) {
    keys.forEach((key,n)=>key.setAttribute('aria-pressed',i===n));
    const [image,title,text] = labStickers[i];
    reply.innerHTML = `${stickerImage(image,'sticker-large')}
      <figcaption><strong>Лабчик <span>· ${title}</span></strong>${text}</figcaption>`;
  }
  keys.forEach((key,i)=>{
    key.onclick=()=>choose(i);
    key.onkeydown=e=>{
      const delta = {ArrowLeft:-1, ArrowRight:1, ArrowUp:-5, ArrowDown:5}[e.key];
      if (!delta) return;
      e.preventDefault();
      const next = (i+delta+keys.length)%keys.length;
      keys[next].focus({preventScroll:true});
      choose(next);
    };
  });
  choose(3);
}

function illustratedStory(w) {
  if (w.id === 'labchik') return stickerSection(w);
  if (w.id === 'aurora') return `<section class="war-blueprint" aria-labelledby="engine-title">
    <div class="engine-copy">
      <h2 id="engine-title">${w.chapter}</h2><p>${w.body[0]}</p>
      <details><summary>Как мы работали с ИИ</summary><p>${w.body[1]}</p></details>
    </div>
    ${caseViewer('warPlans')}
  </section>`;
  return `<section class="prose"><h2>${w.chapter || 'Гипотеза'}</h2><div>
    ${w.body.slice(0,2).map(paragraph => `<p>${paragraph}</p>`).join('')}
  </div></section>`;
}

const labModules = [
  ['Hermes', 'Как работает агент',
    'Hermes Agent выбирает инструмент под запрос. Нажмите на модуль, чтобы увидеть его задачу.'],
  ['Telegram', 'Из сообщения в событие',
    'Лабчик связывает сообщение с задачей и сохраняет ссылку на источник.'],
  ['Реестр', 'Что записывает код в базу',
    'В SQLite у задачи есть история. Повторный разбор сообщения не создаст вторую сдачу.'],
  ['CRM', 'Кто ведёт компанию',
    'Лабчик обновляет досье, сверяя версию. Договор и ответственный остаются прежними.'],
  ['Сводка', 'Что попадает на телефон',
    'В панели на React я вижу, кто ждёт решения и где подходит срок.'],
];

function labDiagram() {
  return `<figure class="lab-diagram">
    <div class="lab-board" role="group" aria-label="Архитектура Лабчика. Выберите модуль">
      <img src="assets/labchik.svg" width="1000" height="520" alt="В центре системы агент Hermes. С ним связаны четыре модуля."/>
      <svg viewBox="0 0 1000 520" aria-hidden="true">
        ${['212 116','788 116','212 404','788 404'].map(p =>
          `<path pathLength="100" d="M${p}L500 260"/>`).join('')}
      </svg>
      <div class="lab-avatar" aria-hidden="true"></div>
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
    const pose = ['working','hello','review','task','reminder'][index];
    root.querySelector('.lab-avatar').innerHTML = stickerImage(pose,'board-sticker',true);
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
      <h2>Ход работы</h2>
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
  function heading(title, pose) {
    return `<div class="state-heading"><strong>${title}</strong>${stickerImage(pose,'state-sticker',true)}</div>`;
  }
  function paint(title, steps, active, note, pose) {
    output.innerHTML = `${heading(title,pose)}
      <ol>${steps.map((step,i)=>`<li ${i===active?'aria-current="step"':''} class="${i<=active?'reached':''}">${step}</li>`).join('')}</ol>
      <p>${note}</p>`;
  }
  function controls(title, note, labels) {
    input.innerHTML = `<h3>${title}</h3><p>${note}</p>
      <div class="lab-commands">${labels.map(name=>`<button type="button">${name}</button>`).join('')}</div>`;
    return input.querySelectorAll('button');
  }
  function submission() {
    const [submit, accept] = controls('Готова новая сборка', 'Что будет, если принять сборку до её сдачи?', ['Сдать работу','Принять работу']);
    const stages = ['В работе','На проверке','Принято'];
    let at = 0;
    function draw(text, pose = ['working','review','accepted'][at]) {
      paint(stages[at], stages, at, text, pose);
    }
    submit.onclick = () => {
      if (at === 2) return draw('Задача уже закрыта. Повторно сдавать её не нужно.');
      if (at === 1) return draw('Эта сдача уже есть в истории. Повтор того же сообщения не изменил задачу.');
      at = 1;
      draw('Разработчик сдал сборку. Код проверил автора. Теперь решение за мной.');
    };
    accept.onclick = () => {
      if (!at) return draw('Приёмка остановлена. Сначала разработчик должен сдать сборку.', 'question');
      if (at === 2) return draw('В отчёте по-прежнему один результат. Задача уже принята.');
      at = 2;
      draw('Я подтвердил приёмку. Два события, один результат в отчёте.');
    };
    draw('За сборку отвечает разработчик. Закрыть задачу после проверки могу я.');
  }
  function dossier() {
    const [edit, save, refresh] = controls('Двое открыли одно досье', 'Лабчик уточняет сведения о компании. Сохраните свою правку раньше него и попробуйте записать его ответ.', ['Изменить досье','Записать ответ','Сверить заново']);
    let stored = 1, read = 1, saved = false;
    function draw(text, at = 0) {
      const pose = stored !== read && at === 1 ? 'question' : ['task','review','accepted'][at];
      paint('Версия в CRM · ' + stored, ['Чтение','Сверка','Запись'], at, text, pose);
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
      const result = n+' '+['результатов','результат','результата'][n];
      output.innerHTML = `${heading(result, n ? 'thanks' : 'rest')}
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
  return `<section class="experiment match-clocks" id="match-clocks" tabindex="-1" aria-label="Интерактивная модель оптимизации Warcraft II">
      <div class="clock-title"><h2>Секунда под нагрузкой</h2>
        <button type="button" class="run-clock">Показать в движении</button>
      </div>
      <p class="clock-intro">Я разделил расчёт матча и отрисовку. Прибавьте нагрузку и посмотрите, что обновляется реже.</p>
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
      <details class="render-notes"><summary>Зачем я отделил отрисовку</summary>
        <p>Юнит хранится в данных матча. Модуль WorldView рисует видимых юнитов за один проход. На слабом устройстве поле, туман войны и миникарту можно обновлять реже, а камеру и касания — в каждом кадре.</p>
      </details>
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
