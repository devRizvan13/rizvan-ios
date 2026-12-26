const icon = name => '<svg class="icon" aria-hidden="true"><use href="#'+name+'"/></svg>';
const projects = [
  {
    key:'drive', name:'Drive+', year:2026, company:'Т-Банк', caption:'Подписка для автовладельцев',
    text:[
      'Вёл разработку Drive+ на iOS. На экране подписки водитель видит, сколько может сэкономить за год и какие категории кешбэка получит.',
      'Спроектировал архитектуру, оценил сроки и согласовал дизайн. Координировал работу с командами Android, бэкенда и аналитики. Выпустили подписку в срок.'
    ]
  },
  {
    key:'premium', name:'Premium', year:2025, company:'Т-Банк', caption:'Уровни подписки Premium',
    text:[
      'Реализовал на iOS четыре уровня подписки — Bronze, Silver, Gold и Diamond. На экране можно посмотреть привилегии и условия перехода на каждый уровень.',
      'Как Feature Lead отвечал за архитектуру, сроки и согласование дизайна. Вместе с аналитиками и разработчиками Android и бэкенда проработал логику уровней и довёл проект до релиза.'
    ]
  },
  {
    key:'pro', name:'Pro', year:2024, company:'Т-Банк', caption:'Редизайн экрана подписки',
    text:[
      'Участвовал в обновлении главного экрана Pro. Сделал новые виджеты и вспомогательные экраны, переработал код главного экрана.',
      'По метрикам в Grafana нашёл причины задержек и сократил время от открытия экрана до момента, когда с ним можно взаимодействовать.'
    ]
  },
  {
    key:'next', name:'Next Mobile', year:2018, company:'AGIMA × DIIT', caption:'Роуминг и управление счётом',
    text:[
      'В команде AGIMA разрабатывал приложение мобильного оператора Next Mobile. Отвечал за экраны роуминга, зон покрытия и счёта на iOS.',
      'В поездке абонент может проверить тариф для своей страны, посмотреть остаток трафика и подключить дополнительный пакет интернета.'
    ],
    link:'https://www.agima.ru/projects/next_mobile/', label:'Кейс AGIMA'
  },
  {
    key:'ellco', name:'Мой Эллко', year:2018, company:'DIIT', caption:'Личный кабинет абонента',
    text:[
      'Разработал iOS-приложение для клиентов интернет-провайдера «Эллко».',
      'На главном экране собраны баланс, статус подключения и параметры тарифа. Абонент может пополнить счёт и открыть сервисы провайдера, включая IP-телевидение и камеры.'
    ],
    link:'https://apps.apple.com/kz/app/%D0%BC%D0%BE%D0%B9-%D1%8D%D0%BB%D0%BB%D0%BA%D0%BE/id1506587687?l=ru', label:'Открыть в App Store'
  },
  {
    key:'hoff', name:'Hoff', year:2017, company:'DIIT', caption:'Сканер штрихкодов и QR-кодов',
    text:[
      'Добавил сканер в iOS-приложение Hoff. Покупатель наводит камеру на штрихкод или QR-код на ценнике в магазине.',
      'Приложение распознаёт код и сразу открывает карточку товара. Вводить название или артикул вручную не нужно.'
    ],
    link:'https://hoff.ru/blog/skaner-mobilnogo-prilozheniya-03112017/', label:'Статья Hoff'
  }
];

const portfolio = document.querySelector('#portfolio');
portfolio.innerHTML = projects.map(item => `
  <button type="button" class="project ${item.key}" data-key="${item.key}" aria-haspopup="dialog">
    <span class="cover" aria-hidden="true"></span>
    <span class="company">${item.company==='Т-Банк'?icon('tbank'):''}${item.company}<small>${item.year}</small></span>
    <span class="project-name">${item.name}</span>
    <span class="project-desc">${item.caption}</span>
    <span class="plus" aria-hidden="true"></span>
  </button>`).join('');

const views = document.querySelectorAll('[data-view]');
views.forEach(b => b.addEventListener('click', () => {
  portfolio.classList.toggle('list',b.dataset.view === 'list');
  views.forEach(other => other.setAttribute('aria-pressed',String(other===b)));
}));

const modal = document.querySelector('dialog');
const caseBody = modal.querySelector('.case-body');
function openCase(item){
  caseBody.innerHTML = `
    <div class="case-info">
      <div class="case-meta">${item.company} / ${item.year}</div>
      <h2 id="case-name">${item.name}</h2>
      <h3>${item.caption}</h3>
      ${item.text.map(p=>'<p>'+p+'</p>').join('')}
      ${item.link?`<a class="button" href="${item.link}" target="_blank" rel="noopener noreferrer">${item.label}</a>`:''}
    </div>
    <figure class="showcase">
      <div class="phone" aria-hidden="true"><div class="screen ${item.key}">${screens[item.key]}</div></div>
      <figcaption>Макет экрана · iOS</figcaption>
    </figure>`;
  modal.showModal();
  modal.scrollTop = 0;
}
portfolio.addEventListener('click', e=>{
  const button = e.target.closest('.project');
  if(button)openCase(projects.find(item=>item.key===button.dataset.key));
});
modal.querySelector('.close-case').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{
  if(e.target!==modal) return;
  const r = modal.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)modal.close();
});

const nav = document.querySelector('#nav');
const menu = document.querySelector('.burger');
function setNav(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
}
menu.addEventListener('click',()=>setNav(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))setNav(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')) {setNav(false);menu.focus();}});
document.querySelector('.header').addEventListener('focusout',e=>{if(!e.currentTarget.contains(e.relatedTarget))setNav(false)});

let copyTimer;
const copyButtons = document.querySelectorAll('[data-copy]');
const statusNode = document.querySelector('.status');
copyButtons.forEach(b=>{
  b.innerHTML=icon('copy');
  b.addEventListener('click',async ()=>{
    clearTimeout(copyTimer);
    copyButtons.forEach(other=>other.innerHTML=icon('copy'));
    const value=b.dataset.copy;
    let copied=false;
    try{await navigator.clipboard.writeText(value);copied=true}catch{
      const input=document.createElement('textarea');
      input.value=value;
      input.style.cssText='position:fixed;left:0;top:0;opacity:0';
      document.body.append(input);
      input.select();
      try{copied=document.execCommand('copy')}catch{}
      input.remove();
      b.focus({preventScroll:true});
    }
    if(copied) b.innerHTML=icon('check');
    statusNode.textContent=copied?'Скопировано':value;
    copyTimer=setTimeout(()=>{b.innerHTML=icon('copy'); statusNode.textContent=''},2300);
  });
});

// The wave sits behind the opaque device, with a transparent falloff at its ends.
const canvas = document.getElementById('wave');
const ctx = canvas.getContext('2d');
const phone = document.querySelector('.device');
const hero = document.querySelector('.hero');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
function drawWave(){
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const dpr = Math.min(window.devicePixelRatio || 1,2);
  canvas.width = Math.round(w*dpr);
  canvas.height = Math.round(h*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  ctx.fillStyle='#fff';
  const count = Math.round(w / (w<700?6.6:8.2));
  for (let row=0; row<43; row++) {
    const z=row/42;
    for (let i=0; i<count; i++){
      const x=i/count;
      const t=x + .16*z-.08;
      const crest1=Math.exp(-Math.pow((t-.335)/.132,2));
      const crest2=Math.exp(-Math.pow((t-.87)/.16,2));
      const y=.70 - .24*crest1 - .53*crest2 + z*(.31-.23*x) + .060*Math.sin(x*13+z*3+.4);
      const alpha=Math.pow(Math.sin(Math.PI*z),1.25)*(.30+.35*Math.pow(Math.sin(x*7.7+z*1.7),2));
      const fade=Math.min(1,Math.max(0,(x-.15)*4.8))*Math.min(1,Math.max(0,(1-y)*6));
      ctx.globalAlpha=alpha*fade;
      ctx.beginPath();
      ctx.arc(x*w+Math.sin(z*2.7+x*4)*w*.024,y*h,.6+.47*z,0,2*Math.PI);
      ctx.fill();
    }
  }
}
new ResizeObserver(drawWave).observe(canvas);
hero.addEventListener('pointermove',e=>{
  if(reduceMotion.matches || e.pointerType!=='mouse')return;
  const bounds=hero.getBoundingClientRect();
  phone.style.translate=(e.clientX/bounds.width-.5)*16+'px '+((e.clientY-bounds.top)/bounds.height-.5)*16+'px';
});
hero.addEventListener('pointerleave',()=>phone.style.translate='0 0');


// Illustrative UI recreations, based on the provided project references.
const statusBar = (time, bank = false) => `<div class="statusbar"><b>${time}</b>${bank?'<b>Т-БАНК</b>':'<i></i>'}<svg viewBox="0 0 52 11"><path fill="currentColor" d="M1 7h3v3H1zM5 5h3v5H5zM9 3h3v7H9zM13 1h3v9h-3zM19 4q6-6 13 0l-1.6 1.5q-5-4-10 0zm2.4 2.4q4.1-3.6 8.2 0L28 8q-2.5-2-5 0zM24 9q1.5-2 3 0l-1.5 1.5z"/><rect x="36" y="2" width="14" height="7" stroke="currentColor" fill="none" rx="1.8"/><rect x="37.5" y="3.5" width="10" height="4" fill="currentColor" rx=".7"/></svg></div>`;
const screens={
  drive:`${statusBar('03:15',true)}
    <div class="light"></div><div class="back">‹</div><div class="drive-title">
      <b class="badge">DRIVE+</b><strong>Бонусы<br>для автовладельцев</strong>
      <span>Экономьте <em>~27 900 ₽ в год ›</em></span>
    </div>
    <div class="panel dark">
      <b>Ещё 4 постоянных категории кешбэка на каждый месяц</b>
      <small>Добавим их к обычным категориям Black</small>
      <div class="benefit"><i>▣</i><div>7% Топливо в <span>Городе</span><small>Оплата через Т-Банк, 0 ₽ за работу сервиса</small></div></div>
      <div class="benefit"><i>▤</i><div>5% Траты на авто</div></div>
    </div>
    <div class="mock-cta">Подключить за 399 ₽ в месяц</div>`,
  premium:`${statusBar('03:17',true)}
    <div class="sheet"><div class="sheet-top"><span>Закрыть</span><span>⬢　♜</span></div>
      <b class="badge">PREMIUM</b><strong>Новый уровень<br>комфорта</strong>
      <div class="grades"><em>Bronze</em><em>Silver</em><em>Gold</em><em>Diamond</em></div>
      <div class="panel dark level"><div class="silver"><i></i><b>Silver ✓</b><p>Активен, пока выполняется<br>одно из условий ›</p></div><small>Бесплатно</small></div>
      <b>Привилегии с Silver</b>
      <div class="perks"><div class="panel dark"><i>✈</i>4 визита<br>в бизнес-залы<br>или рестораны</div>
      <div class="panel dark"><i>⛍</i>1 поездка на каршеринге</div></div>
      <div class="panel dark"><b>Страховка</b><p>В путешествиях</p></div>
    </div>`,
  pro:`${statusBar('15:30',true)}
    <div class="sheet"><div class="sheet-top"><span>Закрыть</span><span>⬢</span></div>
      <b class="badge">PRO</b><strong>Больше выгоды<br>с подпиской</strong>
      <p>Действует до 25 марта. Потом 299 ₽ в месяц,<br>если возобновите подписку</p>
      <div class="mock-cta">Возобновить</div>
      <div class="panel"><b>Преимущества с подпиской</b>
        <p><b>5 000 ₽/мес</b> <s>3 000 ₽/мес</s></p><small>Увеличенный лимит кешбэка</small>
        <p><b>50 000 ₽/мес</b> <s>20 000 ₽/мес</s></p><small>Переводы на карты бесплатно</small>
        <div class="all">Посмотреть все</div>
      </div>
      <div class="panel"><b>Подписки партнеров</b><div class="partners"><div>Магнит Плюс<br>Премиум<br><small>Месяц бесплатно</small></div><div>Сервис<br>«Пакет»<br><small>Месяц бесплатно</small></div></div></div>
    </div>`,
  next:`${statusBar('17:40')}
    <div class="map"><svg viewBox="0 0 260 155" fill="#b9de80">
      <path d="m52 26 9-5 2 3 6-2 2 7-8 7-9-3zm33 48 9-7 5 6-6 8-6 1zm13-21 7-8 4 9-3 8 8 7 3 10-17 4 4-9-4-7zM131 58l-9-8 5-12 15-15 12-17 8-3 4 9-9 12-5 12-4 3 2 11-9 17-6-4 1-14zm31-16-6-5 6-12 9-12 8 23-5 6zm-4 6 16-2 3 17 10 5 2 11 13 6 8 11-8 15-9-6-14 3-4 5-6-6-6 6 5 8-1 13-9-3-7-15-9-6-4-11-7-1 2 11 16 15-6 5-10-11-11-6-13 2-2 12-12 11-19-2 4-26 20-1 2-10-8-7 12-2 14-13 4-6-1-8 9-7 3 14 15 1 4-7 12-2z"/>
    </svg></div>
    <div class="zones"><span>Зона 1</span> Зона 2 Зона 3</div>
    <div class="roam">Австрия, Бельгия и еще 29 стран
      <div class="usage">Пакет интернета <span>1,46 из 1,5 ГБ</span></div>
      <p>Действует еще 23 часа</p>
      <div class="usage">Помегабайтно <i></i><span>3 ₽ / МБ</span></div>
      <p>Тариф начнет действовать после<br>израсходования пакета</p>
      <div class="mock-cta">Добавить пакет интернета</div>
      Стоимость услуг ›<br><b>от 12,9 ₽ / мин.　от 3 ₽ / СМС</b>
    </div><div class="tabs"><span>Обзор</span><span>Пополнение</span><span>Роуминг</span><span>Поддержка</span><span>Еще</span></div>`,
  ellco:`${statusBar('12:04')}
    <div class="account">№ 109 000 298 ⌄ <span>♧</span></div>
    <div class="stories"><div>Обратная<br>связь</div><div>Телефония</div><div>Тарифы</div><div>ellco</div></div>
    <div class="service"><div><p>Договор<br><b>Активен</b></p><p>Статус сети<br><b>Работает</b></p></div>
      <div>Домашний интернет<br>750–1000 ₽ в месяц<strong>100</strong>Мбит/с</div></div>
    <div class="balance"><span>Баланс на 12:03<br><b>1 020,00 ₽</b></span><i>350</i><em>Пополнить</em><em>Тариф</em></div>
    <div class="services"><div><i>◎</i>Камеры</div><div><i>▢</i>IP TV</div><div><i>◉</i>Радио</div><div><i>◔</i>Speedtest</div></div>
    <div class="tabs"><span>Главная</span><span>Бонусы</span><span>Контакты</span><span>Еще</span></div>`,
  hoff:`<div class="back">‹</div><div class="scan-title">Поиск товара<br>по штрих-коду</div>
    <p>Чтобы узнать подробную информацию о товаре, отсканируйте штрих-код или QR-код, указанный на ценнике в магазине</p>
    <div class="scanner"><div><i></i></div></div>
    <div class="scan-footer"><svg viewBox="0 0 130 90" fill="none" stroke="#fff"><path d="M6 17 53 6l41 11v34L53 64 6 45zM6 17l47 13 41-13M53 30v34m42-56 14-4 17 27-14 5Z"/><path d="m75 30 12-5v7l-12 5zM99 10l9-3 10 16-9 3z" fill="#fff"/><path d="m25 74 40-15v18L25 90zM30 78l25-10M30 83l14-6m41-16 13-5 16 24-13 6z"/></svg><div><div class="barcode"></div>0 123456 789012<div class="qr"></div></div></div>`
};

