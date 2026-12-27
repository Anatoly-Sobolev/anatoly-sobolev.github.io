// Short headings for the site's index. Keep the VK article slugs with their original URLs.
const fluencyIndex = [
  ['Предлоги места', 'znacheniya-predlogov-v-kontekste-mesta'],
  ['Предлоги в английском языке', 'predlogi-v-angliiskom-yazyke'],
  ['Будущее время · Future tenses', 'prostaya-buduschaya-forma-glagola-future-simple-tense'],
  ['Фразовые глаголы с up', 'frazovye-glagoly-chto-nuzhno-znat-pro-up'],
  ['The Shape of Ideas', 'the-shape-of-ideas'],
  ['The Letters from No One', 'the-letters-from-no-one'],
  ['Present Simple и простой вид глагола', 'koncepciya-prostogo-vida-glagola-present-simple'],
  ['Вид глагола в английском языке', 'pro-vid-glagola-v-angliiskom-yazyke'],
  ['Правописание неправильных глаголов', 'pravopisanie-nepravilnyh-glagolov'],
  ['Вторая и третья формы неправильных глаголов', '2-i-3-formy-nepravilnyh-glagolov'],
  ['80 неправильных глаголов', '80-nepravilnyh-glagolov'],
  ['Как запомнить длинный список глаголов', 'kak-vyuchit-etot-ogromnyi-spisok-glagolov'],
  ['Три формы глагола', 'tri-formy-glagola'],
  ['Группа времён Simple', 'vse-vremena-angliiskogo-yazyka'],
  ['Двойное отрицание и усиление отрицания', 'dvoinoe-otricanie-vs-usilenie-otricaniya'],
  ['Почему после if часто обходятся без will', 'pochemu-posle-if-nelzya-stavit-will'],
  ['Зачем нужен герундий', 'zachem-na-samom-dele-nuzhen-gerundii'],
  ['Зачем нужны артикли', 'zachem-nuzhny-artikli-ili-komu-skazat-spasibo-za-to-chto-v-a'],
  ['Linkin Park · Breaking the Habit', 'linking-park-breaking-the-habit'],
  ['Прошедшее время в английском', 'proshedshee-vremya-v-angliiskom'],
  ['Как поблагодарить по-английски', 'kak-poblagodarit-na-angliiskom'],
  ['Модальные глаголы', 'modalnye-glagoly-zdorovogo-cheloveka'],
  ['Десять звуков, которых нет в русском языке', '95-zvukov-kotoryh-net-v-russkom'],
  ['Транскрипция и согласные звуки', 'transkripciya-soglasnye-zvuki'],
  ['Материалы для самостоятельных занятий', 'vse-chto-nuzhno-dlya-izucheniya-angliiskogo'],
  ['Как развить разговорные навыки', 'razgovornye-navyki-kak-pokorenie-vershin'],
  ['Речевой тренажёр', 'rechevoi-ternazher'],
  ['Конструкция I can’t help', 'i-cant-help-ili-kak-nachat-myslit-po-angliiski'],
  ['Twenty One Pilots · Level of Concern', 'twenty-one-pilots-level-of-concern'],
  ['81 неправильный глагол за неделю', '81-nepravilnyi-glagol-za-nedelu'],
  ['Billie Eilish · No Time to Die', 'billie-eilish-no-time-to-die'],
  ['Twenty One Pilots · Stressed Out', 'twenty-one-pilots-stressed-out'],
  ['A Great Goal', 'a-great-goal'],
  ['Сослагательное наклонение в английском', 'soslagatelnoe-naklonenie-v-angliiskom'],
  ['Герундий и формы being и having', 'gerundii-ili-chto-takoe-being'],
  ['Английское правописание', 'angliiskoe-pravopisanie-chto-nuzhno-znat-vsem'],
  ['Как устроены фразовые глаголы', 'frazovye-glagoly-i-s-chem-ih-edyat'],
  ['The Subjunctive Mood', 'the-subjunctive-mood-soslagatelnoe-naklonenie'],
  ['Глагол have', 'have-v-angliiskom-yazyke'],
  ['Нюансы Present Simple', 'present-simple-i-nuzhnye-k-nemu-nuansy'],
  ['Конструкция there + be', 'vse-chto-nuzhno-znat-pro-there-be'],
  ['Как запоминать иностранные слова', 'chto-znachit-zapominat-na-primere-inostrannyh-slov'],
  ['Понимание речи на слух · There is', 'ponimanie-rechi-na-sluh-na-primere-there-is'],
  ['Порядок слов и предлоги', 'o-poryadke-slov-v-angliiskom-ili-chto-ne-tak-s-predlogami'],
  ['Present Simple с глаголом to be', 'present-simple-with-verb-to-be'],
  ['Пассивный залог', 'moe-lichnoe-ponimanie-passivnogo-zaloga'],
  ['Present Perfect человеческим языком', 'present-perfect-chelovecheskim-yazicom'],
  ['Confidence, confident, confidently', 'sonfidence-sonfident-sonfidently'],
  ['Разница между be used to и get used to', 'chem-otlichautsya-be-used-to-i-get-used-to-ili-kak-skazat-ch'],
  ['Как пользоваться used to', 'kak-bystro-nachat-ispolzovat-used-to'],
  ['Конструкция It’d be…', 'itd-be-fun-ili-kak-esche-skazat-bylo-by-zdorovo-luchshe-nepl'],
  ['Что значит vibe', 'vibe-odno-iz-slov-kotoryh-ne-hvataet-v-russkom-yazyke'],
];

const fluencyLessons = [
  { title: 'Произношение', pages: '6–7', article: 24, video: '5FbYd4J-VjE', lesson: 'Урок 1 · 25:53',
    text: 'В русском слове «кит» мы смягчаем первый звук. В английском kit согласный остаётся твёрдым. В видео можно услышать разницу.' },
  { title: 'Артикли', pages: '32–33', article: 18, video: 'aLND27e07QE', lesson: 'Урок 5 · 7:17',
    text: 'A drink — напиток, to drink — пить. На одном слове показываю, как меняется его роль в предложении.' },
  { title: 'Глагол to be', pages: '42–43', article: 45, video: '-e22ViwDCXE', lesson: 'Урок 6 · 14:16',
    text: 'В русском «я дома» глагол не нужен. По-английски мы говорим I am at home. На развороте рядом стоят вопрос, утверждение и отрицание.' },
  { title: 'Практика', pages: '68–69', article: 27,
    text: 'Проговариваю I am here с разными местоимениями, засекаю время и отмечаю результат в дневнике. В книге на отработку каждой конструкции отвёл пять дней.' },
];
const fluencyArticle = n => 'https://vk.ru/@myenglishfluency-' + fluencyIndex[n-1][1];

function fluencyCaption(index) {
  const part = fluencyLessons[index];
  const watch = part.video ? ['https://www.youtube.com/watch?v='+part.video,part.lesson] : [fluencySources.course,'Видеокурс'];
  return `<strong>${part.title} · стр. ${part.pages}</strong><span>${part.text}</span>
    <div class="mef-links">${external(watch)}${external([fluencyArticle(part.article),'Статья по теме'])}</div>`;
}

function fluencyBook() {
  return `<section class="mef-section mef-book" id="mef-book" tabindex="-1" aria-labelledby="mef-heading">
    <h2 id="mef-heading">Первые шаги в английском</h2>
    <figure class="viewer mef-reader" data-product="english" aria-labelledby="mef-heading">
      <div class="mef-index">
        <p>На 72 страницах я собрал объяснения и упражнения для самостоятельных занятий. По QR-кодам из книги можно перейти к видео, чтобы услышать произношение.</p>
        <div class="mef-pages" role="group" aria-label="Развороты книги">
          ${fluencyLessons.map((s,i)=>`<button type="button" data-frame="${2*i}">${s.title}<span>${s.pages}</span></button>`).join('')}
        </div>
      </div>
      <div class="mef-preview">
        <div class="projection"></div>
        <div class="viewer-bar">
          ${external([fluencySources.book,'Вся книга в PDF'])}
          <button type="button" class="round" data-skip="-1" aria-label="Предыдущий разворот">${svg('back')}</button>
          <button type="button" class="round" data-skip="1" aria-label="Следующий разворот">${svg('arrow')}</button>
        </div>
      </div>
      <figcaption aria-live="polite" aria-atomic="true"></figcaption>
    </figure>
  </section>`;
}

function fluencyReach() {
  const {channels,videos} = fluencySources;
  const posts = channels.reduce((n,[,,,count])=>n+(count ?? 0),0);
  const numbers = new Intl.NumberFormat('ru-RU',{useGrouping:'always'});
  const current = Math.round(channels.reduce((n,[,,count])=>n+count,0)/100)*100;
  const rows = channels.map(([name,url,followers,count])=>`<tr>
    <th scope="row">${external([url,name])}</th>
    <td>${count === null ? '≈ ' : ''}${numbers.format(followers)}</td>
    <td>${count ?? videos+' видео'}</td></tr>`).join('');
  return `<dl class="facts mef-stats">
      <div><dt>подписок на пике</dt><dd>≈ 15 000</dd></div>
      <div><dt>постов в соцсетях</dt><dd>${posts}</dd></div>
      <div><dt>статьи во ВКонтакте</dt><dd>${fluencyIndex.length}</dd></div>
      <div><dt>видео на YouTube</dt><dd>${videos}</dd></div>
    </dl>
    <details class="mef-reach">
      <summary>Аудитория и публикации по площадкам ${svg('plus')}</summary>
      <div class="mef-split">
        <div>
          <p>По моей оценке, суммарная аудитория проекта составляла около 10 тысяч подписок и на пике доходила до 15 тысяч. Один человек мог читать меня на нескольких площадках.</p>
          <p>На 27 декабря 2026 года на пяти площадках было около ${numbers.format(current)} подписок.</p>
        </div>
        <div><table><caption class="sr">Открытые счётчики на 27 декабря 2026 года</caption>
          <thead><tr><th scope="col">Площадка</th><th scope="col">Подписки</th><th scope="col">Материалы</th></tr></thead>
          <tbody>${rows}</tbody></table>
          <p class="mef-note">В ${posts} постов входят публикации четырёх площадок, включая повторы. В Telegram я исключил служебные сообщения. Видео и статьи считаю отдельно. В канале есть 47 разных ссылок на Telegraph, часть этих текстов выходила и во ВКонтакте.</p>
        </div>
      </div>
    </details>`;
}

function fluencyLibrary() {
  return `<section class="mef-section mef-writing" id="mef-articles" tabindex="-1" aria-labelledby="mef-writing-title">
    <div class="mef-split">
      <div class="mef-article">
        <h2 id="mef-writing-title">Разборы грамматики</h2>
        <p>В статье о герундии я показываю, как действие занимает место существительного. В примере <i lang="en">I enjoy music</i> замените «музыку» на «играть» и проследите, как изменится фраза.</p>
        <div class="mef-links">
          ${external([fluencySources.gerund,'Статья на Пикабу'])}
          ${external(['https://t.me/myEnglishfluency/163','Пост в Telegram'])}
        </div>
      </div>
      <section id="try" class="experiment" aria-label="Интерактивный пример" tabindex="-1"></section>
    </div>
    <details class="mef-library">
      <summary>Все ${fluencyIndex.length} статьи во ВКонтакте ${svg('plus')}</summary>
      <div class="mef-search">
        <label><span class="sr">Поиск по темам статей</span><input type="search" placeholder="Найти тему, например Present Perfect" autocomplete="off"></label>
        <output aria-live="polite"></output>
      </div>
      <div class="mef-list">${fluencyIndex.map(([title],i)=> external([fluencyArticle(i+1),title])).join('')}</div>
      <p class="mef-empty" hidden>По этой теме ничего не нашлось. Попробуйте другое слово.</p>
      ${external([fluencySources.articles,'Открыть архив во ВКонтакте'])}
    </details>
  </section>`;
}

function fluencyVoices() {
  const voices = [
    ['И наконец то, спустя n-количество лет, я поняла для чего нужен артикль!', 'Екатерина Касьянова','ВКонтакте · Книга',fluencySources.reviews],
    ['Неожиданно для себя открыл гортанную смычку) и понял, наконец-то как произносить Mountain))', '@MegaGalver','YouTube · Урок о согласных','https://www.youtube.com/watch?v=5FbYd4J-VjE&lc=Ugxp6Qt197aAj3kqwoR4AaABAg'],
    ['Метод ассоциации действительно помог запомнить такую кучу слов.', 'Надежда Холодова','ВКонтакте · Словарные карточки',fluencySources.reviews],
    ['Очень крутая книга и видео. Редко можно найти инструкции по самостоятельному изучению', '@Софья-з3д7х','YouTube · Вводный урок','https://www.youtube.com/watch?v=HcMxVA1FccI&lc=UgzkqO2ma-ei2-jGwD54AaABAg'],
  ];
  return `<section class="mef-section mef-voices" id="mef-reviews" tabindex="-1" aria-labelledby="mef-voices-title">
    <h2 id="mef-voices-title">Отзывы читателей и зрителей</h2>
    <div>${voices.map(([quote,name,label,url])=>`<figure>
      <blockquote cite="${url}">«${quote}»</blockquote>
      <figcaption>${name}${external([url,label])}</figcaption>
    </figure>`).join('')}</div>
  </section>`;
}

const fluencySections = [['','Обзор'],['book','Книга'],['articles','Статьи'],['reviews','Отзывы']];
const fluencyRoute = id => '#project/english' + (id ? '/'+id : '');

function jumpFluency(id, update = true) {
  // Section changes share a history entry. Back still returns to the catalogue or education.
  if (update) history.replaceState(history.state,'',fluencyRoute(id));
  const destination = id ? document.getElementById('mef-'+id) : story.querySelector('h1');
  const top = id ? scrollY + destination.getBoundingClientRect().top - reader.offsetHeight : 0;
  destination.focus({preventScroll:true});
  window.scrollTo({top, behavior:update && !noMotion.matches ? 'smooth' : 'instant'});
  trackFluency();
}

function trackFluency() {
  const cutoff = reader.offsetHeight + Math.min(innerHeight * .25, 180);
  let current = '';
  for (const [id] of fluencySections) {
    if (id && document.getElementById('mef-'+id)?.getBoundingClientRect().top <= cutoff) current = id;
  }
  for (const link of tabs.children) {
    if (link.dataset.mef === current) {
      if (!link.hasAttribute('aria-current')) link.setAttribute('aria-current','location');
    } else link.removeAttribute('aria-current');
  }
}

function showFluency(w) {
  const anchors = fluencySections.map(([id,text])=>`<a data-mef="${id}" href="${fluencyRoute(id)}">${text}</a>`).join('');
  renderReader(w.name, anchors, 'Разделы My English Fluency');
  for (const link of tabs.children) link.onclick = e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    jumpFluency(link.dataset.mef);
  };
  const {book,course} = fluencySources;
  // Include new references that Hermes may add after the editorial selection.
  const more = w.links.slice(fluencyLinks.length);
  story.innerHTML = `<article class="project-story mef wrap" data-work="english">
    <div class="mef-intro">
      <div class="headline">
        <h1 tabindex="-1" lang="en">My English<br>Fluency</h1>
        <p>${w.lead}</p>
        <p class="mef-status">Проект завершён. Книга и уроки доступны бесплатно.</p>
        <div class="mef-links">
          <a class="cta" href="${book}" target="_blank" rel="noopener noreferrer">Читать книгу ${svg('out')}</a>
          ${external([course,'Видеокурс'])}
        </div>
      </div>
      <button class="mef-cover" type="button" aria-label="Листать фрагменты книги">
        <span class="mef-volume"><span class="mef-front">
          <img src="assets/cases/book-cover.jpg" width="810" height="1440" alt="My English Fluency. Первые шаги в английском">
        </span></span>
        <span class="mef-peek">Листать книгу ${svg('down')}</span>
      </button>
    </div>
    ${fluencyReach()}
    ${fluencyBook()}
    ${fluencyLibrary()}
    ${fluencyVoices()}
    <section class="prose result mef-end"><h2>Открытый архив</h2>
      <div><p>Книгу можно прочитать целиком без регистрации. В видеокурсе я начинаю с произношения и заканчиваю тем, как говорить о прошлом и будущем с помощью глагола <i lang="en">to be</i>.</p>
      <div class="mef-links">${external([book,'Книга · 72 страницы'])}${external([course,'8 уроков на YouTube'])}${more.map(external).join('')}</div></div>
    </section>
  </article><div class="wrap onward">${nextProject(w)}</div>`;
  showReferences(story.querySelector('.result'), w.id);
  mountViewer(w.id);
  gerund($('#try'));
  $('.mef-cover').onclick = () => jumpFluency('book');
  const filter = $('.mef-search input');
  const results = [...story.querySelectorAll('.mef-list a')];
  const simplify = value => value.toLowerCase().replaceAll('ё','е').replaceAll('’',"'");
  filter.oninput = () => {
    const terms = simplify(filter.value.trim()).split(/\s+/);
    let count = 0;
    for (const link of results) {
      const title = simplify(link.textContent);
      link.hidden = !terms.every(term=>title.includes(term));
      if (!link.hidden) count++;
    }
    $('.mef-search output').textContent = count + ' из ' + results.length;
    $('.mef-empty').hidden = count>0;
  };
  filter.oninput();
}
