'use strict';
// ============================================================
//  ASCENSIO v4.0 — script.js
// ============================================================

// === CONSTANTS ===
const LEVELS=[{lv:1,title:'Beginner',xp:0},{lv:2,title:'Apprentice',xp:100},{lv:3,title:'Focused',xp:300},{lv:4,title:'Disciplined',xp:600},{lv:5,title:'Stoic',xp:1000},{lv:6,title:'Master',xp:1500},{lv:7,title:'Ascendant',xp:2500}];
const ACHIEVEMENTS=[
  {id:'first_task',name:'Первая задача',icon:'🎯',desc:'Выполни первую задачу'},
  {id:'ten_tasks',name:'10 задач',icon:'🔟',desc:'Выполни 10 задач'},
  {id:'fifty_tasks',name:'50 задач',icon:'💯',desc:'Выполни 50 задач'},
  {id:'first_pomodoro',name:'Pomodoro I',icon:'⏰',desc:'Заверши первую сессию'},
  {id:'ten_pomodoro',name:'Pomodoro X',icon:'🍅',desc:'10 сессий'},
  {id:'streak_3',name:'3 дня подряд',icon:'🔥',desc:'3 дня подряд'},
  {id:'level_3',name:'Уровень 3',icon:'⚡',desc:'Достигни Focused'},
  {id:'level_5',name:'Уровень 5',icon:'👑',desc:'Достигни Stoic'},
  {id:'xp_500',name:'500 XP',icon:'🌟',desc:'Набери 500 XP'},
  {id:'deep_work',name:'Deep Work',icon:'🧠',desc:'Используй Deep Work'},
  {id:'early_bird',name:'Ранняя птица',icon:'🌅',desc:'Зайди до 7 утра'},
  {id:'night_owl',name:'Ночная сова',icon:'🦉',desc:'Зайди после 23:00'},
  {id:'automation',name:'Automator',icon:'🤖',desc:'Создай первый триггер'},
  {id:'mental_model',name:'Философ',icon:'🔮',desc:'Применил ментальную модель'},
  {id:'energy_track',name:'Energy Tracker',icon:'⚡',desc:'Зафиксировал энергию'},
  {id:'week_review',name:'Week Master',icon:'📋',desc:'Завершил недельный обзор'},
  {id:'skill_lvl',name:'Skill Up',icon:'🌱',desc:'Прокачал навык'}
];
const XP={task:15,task_high:10,pomodoro:25,deep_work:20,daily_login:5,lesson:20,mental:10,energy:5,review:30};
const QUOTES=["«Всё могу в укрепляющем меня Иисусе Христе». (Фил 4:13)","«Не сообразуйтесь с веком сим, но преобразуйтесь обновлением ума». (Рим 12:2)","Тишина — самый мощный ответ.","Работай усердно в тишине. Пусть успех делает шум.","Дисциплина — это мост между целями и достижениями.","«Просите, и дано будет вам». (Мф 7:7)","Господь — пастырь мой; я ни в чём не буду нуждаться.","Победа достигается не силой, а правильным действием в нужный момент."];
const BIBLE=[{text:"Всё могу в укрепляющем меня Иисусе Христе.",ref:"Фил 4:13"},{text:"Господь — пастырь мой; я ни в чём не буду нуждаться.",ref:"Пс 22:1"},{text:"Не сообразуйтесь с веком сим, но преобразуйтесь обновлением ума.",ref:"Рим 12:2"},{text:"Всё могущее ждёт тебя — действуй верой.",ref:"Мк 11:24"}];
const AFFIRMATIONS=["Я создан для величия, и каждый день я приближаюсь к нему с Божьей силой.","Моя дисциплина сильнее любого препятствия.","Я управляю своими мыслями, эмоциями и словами.","Каждое утро я начинаю новую главу победы."];

// === COURSES DATA (Academy) ===
const COURSES=[
  {id:'js2025',emoji:'⚡',bg:'linear-gradient(135deg,#1a1a2e,#16213e)',title:'JavaScript Advanced 2025',desc:'ESNext, Async, Modules, Performance',tags:['frontend','javascript'],level:'Продвинутый',modules:[
    {id:'m1',title:'Основы ESNext',lessons:[
      {id:'l1',title:'Let, Const и Scope',type:'text',content:'## Let, Const и Scope\n\nВ ES6 появились `let` и `const`, которые заменяют `var`.\n\n```js\nconst API_URL = "https://api.example.com";\nlet count = 0;\ncount++;\n```\n\n### Почему это важно?\n- `const` защищает от случайного переопределения\n- `let` имеет блочную область видимости\n- Забудь о `var` навсегда'},
      {id:'l2',title:'Arrow Functions',type:'text',content:'## Arrow Functions\n\nСтрелочные функции — компактный синтаксис.\n\n```js\nconst double = n => n * 2;\nconst sum = (a, b) => a + b;\nconst greet = name => {\n  return `Hello, ${name}!`;\n};\n```\n\n**Важно:** Arrow functions не имеют своего `this`.'},
      {id:'l3',title:'Destructuring',type:'text',content:'## Destructuring\n\n```js\nconst { name, age } = user;\nconst [first, ...rest] = array;\n\n// С дефолтными значениями\nconst { theme = "dark" } = settings;\n```\n\nМощный инструмент для чистого кода.'}
    ]},
    {id:'m2',title:'Async JavaScript',lessons:[
      {id:'l4',title:'Promises',type:'text',content:'## Promises\n\nPromise — объект, представляющий будущий результат.\n\n```js\nconst fetchUser = (id) => new Promise((resolve, reject) => {\n  setTimeout(() => resolve({ id, name: "Alex" }), 1000);\n});\n\nfetchUser(1).then(user => console.log(user));\n```'},
      {id:'l5',title:'Async/Await',type:'text',content:'## Async/Await\n\nСинтаксический сахар над Promises.\n\n```js\nasync function loadData() {\n  try {\n    const res = await fetch("/api/data");\n    const data = await res.json();\n    return data;\n  } catch (err) {\n    console.error(err);\n  }\n}\n```\n\nЧище, читабельнее, профессиональнее.'},
      {id:'l6',title:'Fetch API',type:'video',content:'https://www.youtube.com/embed/cuEtnrL9-H0',videoTitle:'Fetch API полный курс'}
    ]}
  ]},
  {id:'css2025',emoji:'🎨',bg:'linear-gradient(135deg,#0f3443,#34e89e20)',title:'CSS + Tailwind Mastery',desc:'Grid, Flexbox, Custom Properties, Animations',tags:['frontend','styling'],level:'Средний',modules:[
    {id:'m1',title:'CSS Grid & Flexbox',lessons:[
      {id:'l1',title:'Flexbox — основы',type:'text',content:'## Flexbox\n\n```css\n.container {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n}\n```\n\n### Основные свойства:\n- `justify-content` — выравнивание по главной оси\n- `align-items` — выравнивание по поперечной оси\n- `flex-wrap` — перенос элементов'},
      {id:'l2',title:'CSS Grid',type:'text',content:'## CSS Grid\n\n```css\n.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));\n  gap: 18px;\n}\n```\n\nGrid — для двумерных макетов, Flex — для одномерных.'},
      {id:'l3',title:'CSS Variables',type:'text',content:'## CSS Custom Properties\n\n```css\n:root {\n  --primary: #d4af37;\n  --bg: #07070a;\n  --radius: 12px;\n}\n\n.card {\n  background: var(--bg);\n  border-radius: var(--radius);\n  border: 1px solid var(--primary);\n}\n```'}
    ]}
  ]},
  {id:'bible101',emoji:'✝️',bg:'linear-gradient(135deg,#1a0a2e,#2e1a0a)',title:'Библия: Основы Веры',desc:'Ключевые тексты, принципы, изучение Слова',tags:['bible','mindset'],level:'Базовый',modules:[
    {id:'m1',title:'Основы Нового Завета',lessons:[
      {id:'l1',title:'Евангелие от Иоанна 1',type:'text',content:'## Евангелие от Иоанна 1:1-14\n\n> В начале было Слово, и Слово было у Бога, и Слово было Бог.\n\n### Ключевые истины:\n1. Иисус — вечный Логос (Слово)\n2. Творец всего сущего\n3. Свет пришёл во тьму\n\n**Применение:** Каждый день начинай со Слова. Это твой фундамент.'},
      {id:'l2',title:'Послание к Филиппийцам 4',type:'text',content:'## Филиппийцам 4:6-13\n\n> Не заботьтесь ни о чём, но всегда в молитве и прошении с благодарением открывайте свои желания пред Богом.\n\n**Стих 13:** Всё могу в укрепляющем меня Иисусе Христе.\n\n### Практика:\n- Утренняя молитва благодарности\n- Замени тревогу на молитву\n- Декларируй Слово ежедневно'}
    ]}
  ]},
  {id:'mindset101',emoji:'🧠',bg:'linear-gradient(135deg,#0d1b2a,#415a77)',title:'Stoic Mindset 2025',desc:'Марк Аврелий, Эпиктет, практики стоиков',tags:['mindset'],level:'Средний',modules:[
    {id:'m1',title:'Основы стоицизма',lessons:[
      {id:'l1',title:'Дихотомия контроля',type:'text',content:'## Дихотомия контроля — Эпиктет\n\nВ твоей власти: **мнения, желания, антипатии** — всё, что ты делаешь.\n\nНе в твоей власти: **тело, репутация, деньги, власть**.\n\n### Практика:\n> «Каждый день спрашивай себя: это в моей власти или нет?»\n\nЕсли нет — прими. Если да — действуй.'},
      {id:'l2',title:'Memento Mori',type:'text',content:'## Memento Mori — «Помни о смерти»\n\n> «Живи каждый день, как если бы он мог быть последним.» — Марк Аврелий\n\n### Это не мрачно — это освобождение:\n- Убирает тривиальное беспокойство\n- Фокусирует на важном\n- Дарит благодарность за настоящий момент\n\n**Практика:** Каждое утро 60 секунд размышляй о конечности жизни.'}
    ]}
  ]}
];

// === MENTAL MODELS DATA ===
const MENTAL_MODELS=[
  {id:'pareto',name:'Принцип Парето',emoji:'📊',cat:'productivity',short:'80% результатов от 20% усилий',desc:'Закон Парето утверждает, что 80% следствий исходят из 20% причин.',detail:'Применяй к задачам: какие 20% задач дают 80% результата? Сфокусируйся на них.',example:'Ты делаешь эту задачу 3 часа. Приносят ли эти детали 80% результата? Если нет — завершай.'},
  {id:'occam',name:"Бритва Оккама",emoji:'🔪',cat:'thinking',short:'Не умножай сущности сверх необходимости',desc:'Из двух объяснений выбирай более простое.',detail:'Когда сталкиваешься с проблемой, ищи самое простое решение прежде, чем усложнять.',example:'Если задача не делается — может, причина проста: ты просто устал. Отдохни 20 минут.'},
  {id:'dunning',name:'Эффект Даннинга-Крюгера',emoji:'👀',cat:'bias',short:'Некомпетентные переоценивают себя',desc:'Люди с низким уровнем знаний переоценивают свои способности. Мастера — недооценивают.',detail:'Это работает в обе стороны: чем больше знаешь — тем острее чувствуешь свои пробелы.',example:'Ты изучил JS неделю и думаешь, что понимаешь всё? Это начало пути, не вершина.'},
  {id:'firstprinciples',name:'Первые принципы',emoji:'⚛️',cat:'thinking',short:'Разбей проблему до основ и строй заново',desc:'Метод Аристотеля и Маска: отбрось допущения, найди истинные основы.',detail:'1. Определи проблему. 2. Разбей на части. 3. Отбрось предположения. 4. Построй заново.',example:'Нет времени на учёбу? Посмотри на реальный график — не на ощущение занятости.'},
  {id:'inversethink',name:'Инверсия',emoji:'🔄',cat:'decision',short:'Думай наоборот: что может привести к провалу?',desc:'Вместо того чтобы думать о цели — думай о том, что мешает её достичь.',detail:'Избегай провала — уже половина успеха. Список «что не делать» часто ценнее плана.',example:'Хочешь сделать отличный проект? Спроси: что сделает его плохим? Избегай этого.'},
  {id:'compounding',name:'Сложный процент',emoji:'📈',cat:'productivity',short:'Маленькие шаги, повторённые — великие результаты',desc:'1% улучшения каждый день = 37x к концу года.',detail:'Не гонись за мгновенным результатом. Система, применяемая ежедневно, изменит жизнь.',example:'10 минут кода ежедневно = 60 часов в год. Это 1.5 полных недели непрерывного обучения.'},
  {id:'confirmation',name:'Предвзятость подтверждения',emoji:'🎭',cat:'bias',short:'Мы ищем то, что подтверждает наши убеждения',desc:'Мозг игнорирует факты, противоречащие нашим убеждениям.',detail:'Активно ищи контраргументы своей позиции. Это делает мышление сильнее.',example:'Ты думаешь, что метод работает? Найди 3 аргумента ПРОТИВ него, прежде чем продолжать.'},
  {id:'circle',name:'Круг влияния',emoji:'⭕',cat:'decision',short:'Фокус на том, что ты можешь контролировать',desc:'Разделяй: что в твоей власти, что нет. Направляй энергию только на первое.',detail:'Из Стивена Кови: энергия, потраченная на зону беспокойства (не контролируемое) — потрачена впустую.',example:'Рынок упал, клиент не ответил? Это вне контроля. Что TЫ можешь сделать прямо сейчас?'}
];

// === SKILL TREE DATA ===
const SKILLS_DATA={
  intellect:{name:'Интеллект',icon:'🧠',color:'#a78bfa',maxLv:10,stats:'INT',xpPer:50},
  strength:{name:'Сила',icon:'💪',color:'#39d98a',maxLv:10,stats:'STR',xpPer:40},
  discipline:{name:'Дисциплина',icon:'⚡',color:'#d4af37',maxLv:10,stats:'DIS',xpPer:60},
  spirit:{name:'Дух',icon:'✝️',color:'#f7931a',maxLv:10,stats:'SPR',xpPer:45},
  focus:{name:'Фокус',icon:'🎯',color:'#4fa3e0',maxLv:10,stats:'FOC',xpPer:35}
};

// === DB / AUTH ===
const DB_KEY='asc_users_v4',SES_KEY='asc_session_v4';
const $=id=>document.getElementById(id),$q=s=>document.querySelector(s),$qa=s=>document.querySelectorAll(s);
const hsh=s=>{let h=0;for(let i=0;i<s.length;i++){h=((h<<5)-h)+s.charCodeAt(i);h|=0}return'h'+Math.abs(h).toString(36)};
const getUsers=()=>{try{return JSON.parse(localStorage.getItem(DB_KEY)||'{}')}catch{return{}}};
const saveUsers=u=>localStorage.setItem(DB_KEY,JSON.stringify(u));
const newUserObj=(u,d)=>({username:u,displayName:d,passwordHash:'',avatar:'',xp:0,level:1,streak:1,tasksDone:0,focusSessions:0,focusSecondsToday:0,tasks:[],achievements:[],courseProgress:{},reflections:[],automations:[],weekReviews:[],energyLog:[],skillPoints:{intellect:0,strength:0,discipline:0,spirit:0,focus:0},mentalApplied:[],settings:{theme:'dark',accentColor:'gold',city:'Yerevan'},lastLogin:'',lastActivity:'',focusHistory:[],createdAt:new Date().toISOString()});
const regUser=(u,d,p)=>{const us=getUsers();if(us[u])return{error:'Никнейм занят'};if(!u.match(/^[a-zA-Z0-9_]{2,20}$/))return{error:'Никнейм: 2–20 символов'};if(!d||d.trim().length<1)return{error:'Введи имя'};if(p.length<4)return{error:'Пароль: мин. 4 символа'};const usr=newUserObj(u,d.trim());usr.passwordHash=hsh(p);us[u]=usr;saveUsers(us);return{ok:true,user:usr}};
const loginUser=(u,p)=>{const us=getUsers(),usr=us[u];if(!usr)return{error:'Не найден'};if(usr.passwordHash!==hsh(p))return{error:'Неверный пароль'};return{ok:true,user:usr}};
const getUser=u=>{const us=getUsers();return us[u]||null};
const saveUser=(u,d)=>{const us=getUsers();us[u]={...us[u],...d};saveUsers(us)};
const delUser=u=>{const us=getUsers();delete us[u];saveUsers(us);clrSes()};
const setSes=u=>localStorage.setItem(SES_KEY,u),getSes=()=>localStorage.getItem(SES_KEY),clrSes=()=>localStorage.removeItem(SES_KEY);

// === STATE ===
const S={user:null,xp:0,tasks:[],focusSessions:0,focusSecondsToday:0,streak:1,achievements:[],courseProgress:{},reflections:[],automations:[],weekReviews:[],energyLog:[],skillPoints:{intellect:0,strength:0,discipline:0,spirit:0,focus:0},mentalApplied:[],settings:{theme:'dark',accentColor:'gold',city:'Yerevan'},timerInterval:null,timerSec:1500,timerRunning:false,timerMode:25,timerLabel:'Фокус',timerTotal:1500,dwInterval:null,dwSec:1500,dwRunning:false,dwTotal:1500,taskFilter:'all',taskTagFilter:'',currentAcadTag:'all',chartsInit:false,pChart:null,sChart:null,xChart:null,eChart:null,lastQIdx:-1,affirmIdx:0,saveTimeout:null,breathInterval:null,dragSrcId:null,currentCourse:null,currentLessonId:null,apInterval:null,apRunning:false,selectedMood:3,selectedMentalModel:null};

// === UTILS ===
const fmt=s=>String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');
const ts=()=>new Date().toISOString();
const log=(m,t='info')=>{const el=$('systemLog');if(!el)return;const c={info:'#7a7a9a',success:'#39d98a',warning:'#d4af37',error:'#ff5e5e',event:'#a78bfa'};const now=new Date(),time=`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}:${String(now.getSeconds()).padStart(2,'0')}`;const line=document.createElement('div');line.className='log-line';line.innerHTML=`<span class="log-time">[${time}]</span> <span style="color:${c[t]||c.info}">${m}</span>`;el.appendChild(line);while(el.children.length>60)el.removeChild(el.firstChild);el.scrollTop=el.scrollHeight};
const toast=(m,t='success')=>{const c=$('toastContainer');if(!c)return;const icons={success:'fa-check-circle',warning:'fa-star',error:'fa-exclamation-circle'};const el=document.createElement('div');el.className=`toast ${t}`;el.innerHTML=`<i class="fas ${icons[t]||'fa-info-circle'}"></i> <span>${m}</span>`;c.appendChild(el);setTimeout(()=>{el.classList.add('hide');setTimeout(()=>el.remove(),350)},3200)};

// === DIRTY / SAVE ===
const dirty=()=>{clearTimeout(S.saveTimeout);S.saveTimeout=setTimeout(saveToDB,800)};
const saveToDB=()=>{if(!S.user)return;const p={xp:S.xp,level:getLvl(S.xp).lv,streak:S.streak,tasksDone:S.tasks.filter(t=>t.completed).length,focusSessions:S.focusSessions,focusSecondsToday:S.focusSecondsToday,tasks:S.tasks,achievements:S.achievements,courseProgress:S.courseProgress,reflections:S.reflections,automations:S.automations,weekReviews:S.weekReviews,energyLog:S.energyLog,skillPoints:S.skillPoints,mentalApplied:S.mentalApplied,settings:S.settings,avatar:S.user.avatar||'',focusHistory:S.user.focusHistory||[],lastActivity:ts(),lastLogin:S.user.lastLogin||''};saveUser(S.user.username,p);S.user={...S.user,...p};log('Сохранено','success')};

// === AUTH UI ===
const updAuthCnt=()=>{const el=$('authUsersCount');if(!el)return;const cnt=Object.keys(getUsers()).length;if(cnt>0){const w=cnt===1?'пользователь':cnt<5?'пользователя':'пользователей';el.textContent=`👥 В системе ${cnt} ${w}`;el.style.opacity='1'}else el.style.opacity='0'};
$qa('.auth-tab').forEach(tab=>tab.addEventListener('click',()=>{$qa('.auth-tab').forEach(t=>t.classList.remove('active'));$qa('.auth-form').forEach(f=>f.classList.remove('active'));tab.classList.add('active');$(tab.dataset.tab+'Form').classList.add('active');['loginError','registerError'].forEach(id=>{const e=$(id);if(e)e.textContent=''});updAuthCnt()}));
const showAuthErr=(f,m)=>{const el=$(f+'Error');if(!el)return;el.textContent=m;el.style.animation='none';void el.offsetHeight;el.style.animation='shake .3s ease'};
const doLogin=()=>{const u=($('loginUsername')?.value||'').trim(),p=$('loginPassword')?.value||'';if(!u||!p){showAuthErr('login','Заполни все поля');return}const r=loginUser(u,p);if(r.error){showAuthErr('login',r.error);return}setSes(u);onLoginOk(r.user)};
const doReg=()=>{const u=($('regUsername')?.value||'').trim(),dn=($('regDisplayName')?.value||'').trim(),p=$('regPassword')?.value||'';if(!u||!dn||!p){showAuthErr('register','Заполни все поля');return}const r=regUser(u,dn,p);if(r.error){showAuthErr('register',r.error);return}setSes(u);onLoginOk(r.user);updAuthCnt()};
$('loginBtn')?.addEventListener('click',doLogin);
$('loginPassword')?.addEventListener('keydown',e=>{if(e.key==='Enter')doLogin()});
$('loginUsername')?.addEventListener('keydown',e=>{if(e.key==='Enter')doLogin()});
$('registerBtn')?.addEventListener('click',doReg);
$('regPassword')?.addEventListener('keydown',e=>{if(e.key==='Enter')doReg()});

// === LOAD STATE ===
const loadState=u=>{S.user=u;S.xp=u.xp||0;S.tasks=u.tasks||[];S.focusSessions=u.focusSessions||0;S.focusSecondsToday=u.focusSecondsToday||0;S.streak=u.streak||1;S.achievements=u.achievements||[];S.courseProgress=u.courseProgress||{};S.reflections=u.reflections||[];S.automations=u.automations||[];S.weekReviews=u.weekReviews||[];S.energyLog=u.energyLog||[];S.skillPoints=u.skillPoints||{intellect:0,strength:0,discipline:0,spirit:0,focus:0};S.mentalApplied=u.mentalApplied||[];S.settings=u.settings||{theme:'dark',accentColor:'gold',city:'Yerevan'}};
const onLoginOk=u=>{loadState(u);showApp()};
const showApp=()=>{$('authScreen').classList.add('hidden');$('appWrapper').classList.remove('hidden');initApp()};
const showAuth=()=>{$('appWrapper').classList.add('hidden');$('authScreen').classList.remove('hidden');['loginUsername','loginPassword','regUsername','regDisplayName','regPassword'].forEach(id=>{const e=$(id);if(e)e.value=''});['loginError','registerError'].forEach(id=>{const e=$(id);if(e)e.textContent=''});updAuthCnt();const lt=$q('.auth-tab[data-tab="login"]'),lf=$('loginForm'),rt=$q('.auth-tab[data-tab="register"]'),rf=$('registerForm');if(lt)lt.classList.add('active');if(lf)lf.classList.add('active');if(rt)rt.classList.remove('active');if(rf)rf.classList.remove('active')};
const tryAuto=()=>{const u=getSes();if(!u)return false;const usr=getUser(u);if(!usr){clrSes();return false}loadState(usr);return true};

// === THEME / ACCENT ===
const applyTheme=()=>{const isL=S.settings.theme==='light';document.body.classList.toggle('light-mode',isL);document.body.classList.toggle('dark-mode',!isL);const ti=$('themeIcon'),tl=$('themeLabel');if(ti)ti.className=isL?'fas fa-sun':'fas fa-moon';if(tl)tl.textContent=isL?'Dark Mode':'Light Mode'};
$('themeToggle')?.addEventListener('click',()=>{S.settings.theme=S.settings.theme==='dark'?'light':'dark';applyTheme();dirty();if(S.chartsInit){setTimeout(()=>{destroyCharts();S.chartsInit=false;initCharts()},400)}});
const ACCENTS={gold:['#d4af37','rgba(212,175,55,.15)','rgba(212,175,55,.35)'],blue:['#4fa3e0','rgba(79,163,224,.15)','rgba(79,163,224,.35)'],green:['#39d98a','rgba(57,217,138,.15)','rgba(57,217,138,.35)'],purple:['#a78bfa','rgba(167,139,250,.15)','rgba(167,139,250,.35)']};
const applyAccent=a=>{S.settings.accentColor=a;const c=ACCENTS[a]||ACCENTS.gold;document.documentElement.style.setProperty('--gold',c[0]);document.documentElement.style.setProperty('--gold-dim',c[1]);document.documentElement.style.setProperty('--gold-glow',c[2]);$qa('.accent-dot').forEach(d=>d.classList.toggle('active',d.dataset.accent===a));dirty()};
$qa('.accent-dot').forEach(d=>d.addEventListener('click',()=>applyAccent(d.dataset.accent)));
applyTheme();

// === NAVIGATION ===
const navItems=$qa('.nav-item[data-page]'),pages=$qa('.page');
const nav=p=>{pages.forEach(x=>x.classList.remove('active'));navItems.forEach(n=>n.classList.remove('active'));const t=$('page-'+p);if(t){t.classList.add('active');t.querySelectorAll('.animate-in').forEach((el,i)=>{el.style.animationDelay=(i*.07)+'s';el.style.animation='none';el.offsetHeight;el.style.animation=''})}navItems.forEach(n=>{if(n.dataset.page===p)n.classList.add('active')});$('sidebar').classList.remove('open');if(p==='stats'){updStats();updActGrid();if(!S.chartsInit)setTimeout(initCharts,120);renderFH()}if(p==='profile'){updProf();renderAch()}if(p==='leaderboard'){renderLB();loadGE()}if(p==='automation')renderAuto();if(p==='wisdom')renderRefl();if(p==='energy'){renderEnergyPage();updEnergyChart()}if(p==='skilltree')renderSkillTree();if(p==='review')renderReviewPage();if(p==='mental')renderMentalPage()};
navItems.forEach(i=>i.addEventListener('click',e=>{e.preventDefault();nav(i.dataset.page)}));
$('topbarAvatar')?.addEventListener('click',()=>nav('profile'));
$('burgerBtn')?.addEventListener('click',()=>$('sidebar').classList.toggle('open'));
document.addEventListener('click',e=>{const s=$('sidebar'),b=$('burgerBtn');if(s&&s.classList.contains('open')&&!s.contains(e.target)&&!b?.contains(e.target))s.classList.remove('open')});

// === CLOCK ===
const updClock=()=>{const now=new Date(),h=String(now.getHours()).padStart(2,'0'),m=String(now.getMinutes()).padStart(2,'0'),s=String(now.getSeconds()).padStart(2,'0');const el=$('clockDisplay');if(el)el.textContent=`${h}:${m}:${s}`;const days=['Воскресенье','Понедельник','Вторник','Среда','Четверг','Пятница','Суббота'],months=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];const ds=`${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;const df=$('clockDateFull');if(df)df.textContent=ds;const cd=$('currentDate');if(cd)cd.textContent=ds;const hr=now.getHours();let g='Добрый вечер ⚡';if(hr>=5&&hr<12)g='Доброе утро ☀️';if(hr>=12&&hr<17)g='Добрый день 🎯';if(hr>=17&&hr<21)g='Добрый вечер 🌆';const cg=$('clockGreeting');if(cg)cg.textContent=g;const nt=$('energyTimeNow');if(nt)nt.textContent=`Сейчас: ${h}:${m}`};
setInterval(updClock,1000);updClock();

// === POMODORO TIMER ===
const updTD=()=>{const el=$('timerDisplay');if(el)el.textContent=fmt(S.timerSec)};
const startT=()=>{if(S.timerRunning)return;S.timerRunning=true;log(`Таймер: ${S.timerLabel} ${S.timerMode}мин`);S.timerInterval=setInterval(()=>{S.timerSec--;S.focusSecondsToday++;updTD();updFTS();const f=$('statFocusTime');if(f)f.textContent=fmt(S.focusSecondsToday);if(S.timerSec<=0){clearInterval(S.timerInterval);S.timerRunning=false;finishSes('pomodoro',S.timerLabel,S.timerMode*60)}},1000)};
const pauseT=()=>{clearInterval(S.timerInterval);S.timerRunning=false};
const resetT=()=>{clearInterval(S.timerInterval);S.timerRunning=false;S.timerSec=S.timerMode*60;S.timerTotal=S.timerMode*60;updTD()};
const finishSes=(t,l,d)=>{S.focusSessions++;addXP(XP.pomodoro,`${l} сессия`);unlockAch('first_pomodoro');if(S.focusSessions>=10)unlockAch('ten_pomodoro');playChime();toast(`⏰ ${l} завершена!`,'success');if('Notification'in window&&Notification.permission==='granted')new Notification(`⏰ ${l} завершена!`,{body:'Отличная работа!'});log(`Сессия: ${l} ${Math.floor(d/60)}мин`,'success');fireAuto('timer_done');if(!S.user.focusHistory)S.user.focusHistory=[];S.user.focusHistory.push({date:ts(),label:l,type:t,duration:d});dirty();updFTS();resetT();updGP();updSkillPoints('focus',1)};
$('setCustomTimer')?.addEventListener('click',()=>{const v=parseInt($('timerCustomMin')?.value||25);if(isNaN(v)||v<1||v>120){toast('Время: 1–120 минут','error');return}S.timerMode=v;S.timerLabel=`Кастом ${v}мин`;$qa('.mode-btn[data-minutes]').forEach(b=>b.classList.remove('active'));resetT()});
$('timerStart')?.addEventListener('click',startT);
$('timerPause')?.addEventListener('click',pauseT);
$('timerReset')?.addEventListener('click',resetT);
$qa('.mode-btn[data-minutes]').forEach(btn=>btn.addEventListener('click',()=>{$qa('.mode-btn[data-minutes]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');S.timerMode=parseInt(btn.dataset.minutes);S.timerLabel=btn.dataset.label;const lbl=$('timerLabel');if(lbl)lbl.textContent=S.timerLabel;resetT()}));
updTD();
const updFTS=()=>{const el=$('focusTodaySummary');if(!el)return;const h=Math.floor(S.focusSecondsToday/3600),m=Math.floor((S.focusSecondsToday%3600)/60);el.textContent=`Сегодня: ${h} ч ${m} мин`};

// === AUDIO ===
const playChime=()=>{try{const ctx=new(window.AudioContext||window.webkitAudioContext)(),notes=[523,659,784,1047];notes.forEach((f,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.connect(gain);gain.connect(ctx.destination);osc.frequency.value=f;osc.type='sine';gain.gain.setValueAtTime(.25,ctx.currentTime+i*.15);gain.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+i*.15+.5);osc.start(ctx.currentTime+i*.15);osc.stop(ctx.currentTime+i*.15+.6)})}catch{}};
let ambNodes=[];
const stopAmb=()=>{ambNodes.forEach(n=>{try{n.stop()}catch{}});ambNodes=[]};
const playAmb=t=>{stopAmb();if(t==='off')return;try{const ctx=new(window.AudioContext||window.webkitAudioContext)(),dur=ctx.sampleRate*4,buff=ctx.createBuffer(2,dur,ctx.sampleRate),L=buff.getChannelData(0),R=buff.getChannelData(1);for(let i=0;i<dur;i++){const r=(Math.random()*2-1);if(t==='rain'){L[i]=r*.35*(0.8+.2*Math.sin(i/80));R[i]=r*.35*(0.8+.2*Math.sin(i/90))}else if(t==='white'){L[i]=R[i]=r*.25}else if(t==='brown'){L[i]=(L[i-1]||0)*.98+r*.06;R[i]=(R[i-1]||0)*.98+r*.06}}const src=ctx.createBufferSource(),flt=ctx.createBiquadFilter(),gain=ctx.createGain();src.buffer=buff;src.loop=true;flt.type=t==='brown'?'lowpass':'bandpass';flt.frequency.value=t==='rain'?1400:2000;gain.gain.value=.45;src.connect(flt);flt.connect(gain);gain.connect(ctx.destination);src.start();ambNodes.push(src)}catch{}};

// === BREATH GUIDE ===
let breathStep=0;
const BREATH=[{label:'Вдох',dur:4000,scale:1.4},{label:'Держи',dur:4000,scale:1.4},{label:'Выдох',dur:6000,scale:1},{label:'Пауза',dur:2000,scale:1}];
const startBreath=()=>{const c=$('breathCircle'),l=$('breathLabel');if(!c||!l)return;function step(){const s=BREATH[breathStep%BREATH.length];l.textContent=s.label;c.style.transform=`scale(${s.scale})`;breathStep++;S.breathInterval=setTimeout(step,s.dur)}step()};
const stopBreath=()=>{clearTimeout(S.breathInterval);const c=$('breathCircle'),l=$('breathLabel');if(c)c.style.transform='scale(1)';if(l)l.textContent='Дыши'};

// === DEEP WORK ===
const DW_CIRC=2*Math.PI*88;
const openDW=()=>{const active=S.tasks.find(t=>!t.completed),el=$('dwTask');if(el)el.textContent=active?active.text:'Нет активной задачи';S.dwSec=1500;S.dwTotal=1500;S.dwRunning=false;clearInterval(S.dwInterval);updDWD();$('deepWorkOverlay').classList.remove('hidden');$('sidebar').classList.remove('open');playAmb('rain');startBreath();unlockAch('deep_work');addXP(XP.deep_work,'Deep Work');log('Deep Work активирован','event')};
const closeDW=()=>{clearInterval(S.dwInterval);S.dwRunning=false;stopAmb();stopBreath();$('deepWorkOverlay').classList.add('hidden')};
const updDWD=()=>{const d=$('dwDisplay'),c=$('dwCircle');if(d)d.textContent=fmt(S.dwSec);if(c)c.style.strokeDashoffset=DW_CIRC*(1-S.dwSec/S.dwTotal)};
$('dwSetTime')?.addEventListener('click',()=>{const v=parseInt($('dwCustomTime')?.value||25);if(isNaN(v)||v<1||v>120){toast('Время: 1–120','error');return}S.dwSec=v*60;S.dwTotal=v*60;clearInterval(S.dwInterval);S.dwRunning=false;updDWD()});
$('deepWorkBtn')?.addEventListener('click',e=>{e.preventDefault();openDW()});
$('dwStart')?.addEventListener('click',()=>{if(S.dwRunning)return;S.dwRunning=true;S.dwInterval=setInterval(()=>{S.dwSec--;S.focusSecondsToday++;updDWD();updFTS();if(S.dwSec<=0){clearInterval(S.dwInterval);S.dwRunning=false;finishSes('deep_work','Deep Work',S.dwTotal)}},1000)});
$('dwPause')?.addEventListener('click',()=>{clearInterval(S.dwInterval);S.dwRunning=false});
$('dwExit')?.addEventListener('click',closeDW);
$qa('.amb-btn').forEach(btn=>btn.addEventListener('click',()=>{$qa('.amb-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');playAmb(btn.dataset.sound)}));

// === XP SYSTEM ===
const getLvl=xp=>{let cur=LEVELS[0];for(const lv of LEVELS){if(xp>=lv.xp)cur=lv}const idx=LEVELS.indexOf(cur),next=LEVELS[idx+1]||null;return{...cur,next,idx}};
const addXP=(a,r)=>{const prev=S.xp;S.xp+=a;updXP();showXPPop(a);const pL=getLvl(prev),nL=getLvl(S.xp);if(nL.lv>pL.lv){setTimeout(()=>showLvlUp(nL),400);if(nL.lv>=3)unlockAch('level_3');if(nL.lv>=5)unlockAch('level_5')}if(S.xp>=500)unlockAch('xp_500');updProf();updDash();dirty();if(r)log(`+${a} XP — ${r}`,'event');if(S.xp>=100&&prev<100)fireAuto('xp_100')};
const updXP=()=>{const xp=S.xp,info=getLvl(xp),next=info.next,pct=next?((xp-info.xp)/(next.xp-info.xp))*100:100;const s=(id,v)=>{const el=$(id);if(el)el.textContent=v};s('xpValue',next?`${xp} / ${next.xp}`:xp+' MAX');s('spLevel',`Level ${info.lv} · ${info.title}`);s('topbarXPValue',`${xp} XP`);s('statXP',xp);const fill=$('xpBarFill');if(fill)fill.style.width=Math.min(100,pct)+'%'};
const showXPPop=a=>{const p=$('xpPopup');if(!p)return;$('xpPopupVal').textContent=a;p.classList.remove('show');void p.offsetHeight;p.classList.add('show');setTimeout(()=>p.classList.remove('show'),1900)};
const showLvlUp=l=>{const b=document.createElement('div');b.className='level-up-banner';b.innerHTML=`<div class="lu-emoji">🏆</div><div class="lu-title">LEVEL UP! — ${l.lv}</div><div class="lu-sub">${l.title} разблокирован!</div>`;document.body.appendChild(b);setTimeout(()=>b.remove(),3200);toast(`Уровень ${l.lv} — ${l.title}!`,'success');playChime()};

// === ACHIEVEMENTS ===
const unlockAch=(id)=>{if(S.achievements.includes(id))return;S.achievements.push(id);const a=ACHIEVEMENTS.find(x=>x.id===id);if(a){toast(`🏅 ${a.name} разблокировано!`,'warning');addXP(20,'Достижение: '+a.name);renderAch();dirty();log(`Достижение: ${a.name}`,'event')}};
const renderAch=()=>{const g=$('achievementsGrid');if(!g)return;g.innerHTML='';ACHIEVEMENTS.forEach(a=>{const el=document.createElement('div');el.className='achievement-item'+(S.achievements.includes(a.id)?'':' locked');el.title=a.desc;el.innerHTML=`<div class="ach-icon">${a.icon}</div><div class="ach-name">${a.name}</div>`;g.appendChild(el)})};

// === GLOBAL PROGRESS ===
const updGP=()=>{const total=S.tasks.length,done=S.tasks.filter(t=>t.completed).length,taskPct=total===0?0:Math.round(done/total*100),focusMin=Math.floor(S.focusSecondsToday/60),focusPct=Math.min(100,Math.round(focusMin/120*100)),overall=Math.round((taskPct+focusPct)/2);
function setC(id,r,pct){const el=$(id);if(!el)return;const c=2*Math.PI*r;el.style.strokeDasharray=c;el.style.strokeDashoffset=c*(1-pct/100)}
setC('gpCircle',24,overall);setC('gpLargeCircle',70,overall);
const s=(id,v)=>{const el=$(id);if(el)el.textContent=v};
s('gpPct',overall+'%');s('gpLargePct',overall+'%');s('gpbTasks',taskPct+'%');s('gpbFocus',focusPct+'%');
const eb=$('globalEnergyBar');if(eb){eb.style.width=(overall*.4)+'%';const r=Math.floor(212*(1-overall/100)+57*overall/100),g=Math.floor(175*(1-overall/100)+217*overall/100),b=Math.floor(55*(1-overall/100)+138*overall/100);eb.style.background=`rgba(${r},${g},${b},.7)`}
// update energy dash
const lastE=S.energyLog.length?S.energyLog[S.energyLog.length-1].level:7;
const ef=$('energyDashFill');if(ef)ef.style.width=(lastE/10*100)+'%';const ev=$('energyDashVal');if(ev)ev.textContent=`${lastE}/10`};

// === TASKS ===
const parseMD=txt=>{if(!txt)return'';if(typeof marked!=='undefined')return marked.parse(txt,{breaks:true,gfm:true});return txt.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/`(.+?)`/g,'<code>$1</code>').replace(/\[(.+?)\]\((.+?)\)/g,'<a href="$2" target="_blank">$1</a>')};
const renderTasks=()=>{const list=$('taskList');if(!list)return;let tasks=S.tasks;if(S.taskFilter==='active')tasks=tasks.filter(t=>!t.completed);if(S.taskFilter==='completed')tasks=tasks.filter(t=>t.completed);if(S.taskTagFilter)tasks=tasks.filter(t=>t.tag===S.taskTagFilter);list.innerHTML='';if(!tasks.length){list.innerHTML=`<li style="text-align:center;color:var(--text-dim);padding:24px;font-size:.9rem">${S.taskFilter==='completed'?'✅ Нет завершённых':'📝 Список пуст'}</li>`}else{tasks.forEach(task=>list.appendChild(createTaskEl(task)))}updProg();updDash();updGP()};
const createTaskEl=task=>{const li=document.createElement('li');li.className='task-item'+(task.completed?' completed':'');li.dataset.id=task.id;li.setAttribute('draggable','true');
const cb=document.createElement('div');cb.className='task-checkbox'+(task.completed?' checked':'');cb.addEventListener('click',()=>toggleTask(task.id));
const txt=document.createElement('div');txt.className='task-text';txt.innerHTML=parseMD(task.text);
const meta=document.createElement('div');meta.className='task-meta';
const badge=document.createElement('span');badge.className=`task-priority-badge ${task.priority}`;badge.textContent=task.priority==='high'?'🔴 High':task.priority==='medium'?'🟡 Mid':'🟢 Low';
if(task.tag){const tb=document.createElement('span');tb.className='task-tag-badge';const lbls={work:'💼 Work',study:'📚 Study',life:'🌱 Life',faith:'✝️ Faith',health:'💪 Health',intellect:'🧠 INT',strength:'💪 STR'};tb.textContent=lbls[task.tag]||task.tag;meta.appendChild(tb)}
const del=document.createElement('button');del.className='task-delete';del.innerHTML='<i class="fas fa-trash"></i>';del.addEventListener('click',()=>delTask(task.id));
meta.appendChild(badge);meta.appendChild(del);
const dh=document.createElement('div');dh.className='drag-handle';dh.innerHTML='<i class="fas fa-grip-vertical"></i>';
li.appendChild(dh);li.appendChild(cb);li.appendChild(txt);li.appendChild(meta);
li.addEventListener('dragstart',e=>{S.dragSrcId=task.id;li.classList.add('dragging');e.dataTransfer.effectAllowed='move'});
li.addEventListener('dragend',()=>li.classList.remove('dragging'));
li.addEventListener('dragover',e=>{e.preventDefault();li.classList.add('drag-over')});
li.addEventListener('dragleave',()=>li.classList.remove('drag-over'));
li.addEventListener('drop',e=>{e.preventDefault();li.classList.remove('drag-over');if(S.dragSrcId&&S.dragSrcId!==task.id){const ts=S.tasks,si=ts.findIndex(t=>t.id===S.dragSrcId),di=ts.findIndex(t=>t.id===task.id);if(si!==-1&&di!==-1){const[moved]=ts.splice(si,1);ts.splice(di,0,moved);renderTasks();dirty()}}});
return li};
const toggleTask=id=>{const task=S.tasks.find(t=>t.id===id);if(!task)return;const was=task.completed;task.completed=!task.completed;if(!was){let xp=XP.task;if(task.priority==='high')xp+=XP.task_high;addXP(xp,'Задача');const done=S.tasks.filter(t=>t.completed).length;if(done>=1)unlockAch('first_task');if(done>=10)unlockAch('ten_tasks');if(done>=50)unlockAch('fifty_tasks');if(done>=5)fireAuto('tasks_5');if(done>=10)fireAuto('tasks_10');log(`Задача: "${task.text.substring(0,40)}"`,'success');// skill points
if(task.tag==='study'||task.tag==='intellect')updSkillPoints('intellect',1);if(task.tag==='health'||task.tag==='strength')updSkillPoints('strength',1);if(task.tag==='faith')updSkillPoints('spirit',1);updSkillPoints('discipline',1)}dirty();renderTasks()};
const delTask=id=>{const el=$q(`.task-item[data-id="${id}"]`);if(el){el.classList.add('removing');setTimeout(()=>{S.tasks=S.tasks.filter(t=>t.id!==id);renderTasks();dirty()},280)}else{S.tasks=S.tasks.filter(t=>t.id!==id);renderTasks();dirty()}};
const addTask=()=>{const input=$('taskInput'),priority=$('taskPriority'),tagSel=$('taskTag'),text=input.value.trim();if(!text){input.focus();return}S.tasks.unshift({id:Date.now(),text,completed:false,priority:priority.value,tag:tagSel.value,createdAt:ts()});input.value='';renderTasks();dirty();log(`Задача: "${text.substring(0,40)}"`,'event')};
$('addTaskBtn')?.addEventListener('click',addTask);
$('taskInput')?.addEventListener('keydown',e=>{if(e.key==='Enter')addTask()});
$qa('.filter-btn:not(.danger):not(.tag-filter)').forEach(btn=>btn.addEventListener('click',()=>{$qa('.filter-btn:not(.danger):not(.tag-filter)').forEach(b=>b.classList.remove('active'));btn.classList.add('active');S.taskFilter=btn.dataset.filter;renderTasks()}));
$qa('.tag-filter').forEach(btn=>btn.addEventListener('click',()=>{$qa('.tag-filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');S.taskTagFilter=btn.dataset.tag||'';renderTasks()}));
$('clearCompleted')?.addEventListener('click',()=>{S.tasks=S.tasks.filter(t=>!t.completed);renderTasks();dirty()});
const updProg=()=>{const total=S.tasks.length,done=S.tasks.filter(t=>t.completed).length,pct=total===0?0:Math.round(done/total*100);const bar=$('progressBar'),txt=$('progressText'),badge=$('taskBadge');if(bar)bar.style.width=pct+'%';if(txt)txt.textContent=pct+'%';if(badge)badge.textContent=total-done};

// === ANTI-PROCRASTINATION ===
let apTimerSec=120;
const openAntiProc=()=>{const pending=S.tasks.filter(t=>!t.completed);if(!pending.length){toast('Нет активных задач!','error');return}const t=pending[Math.floor(Math.random()*pending.length)];const ap=$('antiProcPanel');if(ap)ap.style.display='block';const apTask=$('apTask');if(apTask)apTask.textContent=t.text;apTimerSec=120;updApTimer();log('Anti-Procrastination активирован','warning')};
const updApTimer=()=>{const el=$('apTimer');if(el)el.textContent=fmt(apTimerSec)};
$('panicTaskBtn')?.addEventListener('click',openAntiProc);
$('closeAntiProc')?.addEventListener('click',()=>{const ap=$('antiProcPanel');if(ap)ap.style.display='none';clearInterval(S.apInterval);S.apRunning=false});
$('apStart')?.addEventListener('click',()=>{if(S.apRunning)return;S.apRunning=true;S.apInterval=setInterval(()=>{apTimerSec--;updApTimer();if(apTimerSec<=0){clearInterval(S.apInterval);S.apRunning=false;toast('2 минуты прошли! Продолжай!','success');playChime();addXP(10,'Anti-Proc')}},1000)});
$('apSkip')?.addEventListener('click',()=>{clearInterval(S.apInterval);S.apRunning=false;const pending=S.tasks.filter(t=>!t.completed);if(pending.length){const t=pending[Math.floor(Math.random()*pending.length)];const el=$('apTask');if(el)el.textContent=t.text;apTimerSec=120;updApTimer()}});

// === DASHBOARD ===
const updDash=()=>{const done=S.tasks.filter(t=>t.completed).length;const s=(id,v)=>{const el=$(id);if(el)el.textContent=v};s('statTasksDone',done);s('statStreak',S.streak)};
const updSP=()=>{const u=S.user;if(!u)return;const sp=$('spAvatar'),name=$('spName');if(sp)sp.textContent=u.avatar||(u.displayName||'U').charAt(0).toUpperCase();if(name)name.textContent=u.displayName||'User'};
const updTop=()=>{const u=S.user;if(!u)return;const greet=$('topbarGreeting'),avatar=$('topbarAvatar'),hour=new Date().getHours();let g='Добрый вечер';if(hour>=5&&hour<12)g='Доброе утро';if(hour>=12&&hour<17)g='Добрый день';if(greet)greet.textContent=`${g}, ${u.displayName}`;if(avatar)avatar.textContent=u.avatar||(u.displayName||'U').charAt(0).toUpperCase()};
$('clearLog')?.addEventListener('click',()=>{const el=$('systemLog');if(el)el.innerHTML=''});

// === WEATHER / CRYPTO ===
const fetchW=async city=>{city=city||'Yerevan';const ew=$('widgetWeatherVal'),ec=$('widgetWeatherCity'),et=$('topWeather');try{const r=await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`),data=await r.json(),cur=data.current_condition[0],temp=cur.temp_C,icon=temp>25?'🌡️':temp>15?'🌤️':temp>5?'☁️':'❄️';if(ew)ew.textContent=`${icon} ${temp}°C`;if(ec)ec.textContent=city;if(et)et.textContent=`${icon} ${temp}°C`}catch{try{const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=40.18&longitude=44.51&current_weather=true'),data=await r.json(),temp=Math.round(data.current_weather.temperature);if(ew)ew.textContent=`🌡️ ${temp}°C`;if(et)et.textContent=`🌡️ ${temp}°C`;if(ec)ec.textContent='Ереван'}catch{if(ew)ew.textContent='N/A'}}};
$('saveCityBtn')?.addEventListener('click',()=>{const city=$('cityInput')?.value.trim();if(!city)return;S.settings.city=city;fetchW(city);dirty();toast(`Город: ${city}`)});
const fetchCrypto=async()=>{try{const r=await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,the-open-network&vs_currencies=usd&include_24hr_change=true'),d=await r.json();const fP=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);const fS=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2}).format(n);const setT=(id,sym,price,chg)=>{const el=$(id);if(!el)return;const sign=chg>=0?'+':'';el.innerHTML=`${sym} <strong>${price}</strong> <span style="color:${chg>=0?'var(--green)':'var(--red)'}">${sign}${chg.toFixed(1)}%</span>`};if(d.bitcoin)setT('tickerBTC','<i class="fab fa-bitcoin"></i> BTC:',fP(d.bitcoin.usd),d.bitcoin.usd_24h_change);if(d.ethereum)setT('tickerETH','<i class="fab fa-ethereum"></i> ETH:',fP(d.ethereum.usd),d.ethereum.usd_24h_change);if(d['the-open-network'])setT('tickerTON','TON:',fS(d['the-open-network'].usd),d['the-open-network'].usd_24h_change);const wB=$('widgetBTC'),wC=$('widgetBTCChange');if(d.bitcoin&&wB)wB.textContent=fP(d.bitcoin.usd);if(d.bitcoin&&wC){wC.textContent=(d.bitcoin.usd_24h_change>=0?'+':'')+d.bitcoin.usd_24h_change.toFixed(2)+'%';wC.className='widget-change '+(d.bitcoin.usd_24h_change>=0?'up':'down')}}catch{}setTimeout(fetchCrypto,120000)};

// === QUOTES ===
const getQ=()=>{let idx;do{idx=Math.floor(Math.random()*QUOTES.length)}while(idx===S.lastQIdx&&QUOTES.length>1);S.lastQIdx=idx;return QUOTES[idx]};
const setQuote=id=>{const el=$(id);if(!el)return;el.style.opacity='0';setTimeout(()=>{el.textContent=getQ();el.style.opacity='1'},200)};
const setBible=()=>{const v=BIBLE[new Date().getDate()%BIBLE.length],ve=$('bibleVerse'),re=$('bibleRef');if(ve)ve.textContent=`«${v.text}»`;if(re)re.textContent=v.ref};
const setAffirm=()=>{const el=$('affirmation');if(!el)return;el.style.opacity='0';setTimeout(()=>{S.affirmIdx=(S.affirmIdx+1)%AFFIRMATIONS.length;el.textContent=AFFIRMATIONS[S.affirmIdx];el.style.opacity='1'},200)};
$('generateQuote')?.addEventListener('click',()=>setQuote('wisdomQuote'));
$('refreshDailyQuote')?.addEventListener('click',()=>setQuote('dailyQuote'));
$('newAffirmation')?.addEventListener('click',setAffirm);

// === MOOD / REFLECTION ===
let selectedMood=3;
$qa('.mood-btn').forEach(btn=>btn.addEventListener('click',()=>{$qa('.mood-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');selectedMood=parseInt(btn.dataset.mood)}));
const renderRefl=()=>{const list=$('reflectionsList');if(!list)return;const refs=[...S.reflections].reverse().slice(0,10);if(!refs.length){list.innerHTML='<p style="color:var(--text-dim);text-align:center;padding:16px">Нет записей</p>';return}list.innerHTML='';refs.forEach(r=>{const div=document.createElement('div');div.className='reflection-item';const date=new Date(r.date),moodEmoji=['','😤','😕','😐','😊','🔥'][r.mood]||'😐';div.innerHTML=`<div class="ref-header"><span class="ref-date">${date.toLocaleDateString('ru-RU',{day:'numeric',month:'short'})}</span><span class="ref-mood">${moodEmoji}</span><span class="ref-tasks">${r.tasksCompleted||0} задач</span></div><div class="ref-text">${r.text||'—'}</div>`;list.appendChild(div)})};

// === ACADEMY — FULL PLAYER ===
const renderAcad=(ft,sq)=>{ft=ft||'all';sq=sq||'';const grid=$('academyGrid');if(!grid)return;grid.innerHTML='';let filtered=COURSES;if(ft!=='all')filtered=filtered.filter(c=>c.tags.includes(ft));if(sq){const q=sq.toLowerCase();filtered=filtered.filter(c=>c.title.toLowerCase().includes(q)||c.desc.toLowerCase().includes(q))}if(!filtered.length){grid.innerHTML='<div style="grid-column:1/-1;text-align:center;color:var(--text-dim);padding:40px">🔍 Ничего не найдено</div>';return}
filtered.forEach((course,i)=>{const cp=S.courseProgress[course.id]||{completedLessons:[],lastLesson:null};const totalLessons=course.modules.reduce((s,m)=>s+m.lessons.length,0);const pct=totalLessons?Math.round(cp.completedLessons.length/totalLessons*100):0;const card=document.createElement('div');card.className='course-card';card.style.animationDelay=(i*.06)+'s';const tagHTML=course.tags.map(t=>`<span class="course-tag">#${t}</span>`).join('');card.innerHTML=`<div class="course-banner" style="background:${course.bg}"><span style="position:relative;z-index:1;font-size:2.8rem">${course.emoji}</span></div><div class="course-progress-wrap"><div class="course-progress-label"><span>Прогресс</span><span>${pct}%</span></div><div class="course-progress-bg"><div class="course-progress-fill" style="width:${pct}%"></div></div></div><div class="course-body"><div class="course-tags">${tagHTML}</div><div class="course-title">${course.title}</div><div class="course-desc">${course.desc}</div><div class="course-footer"><span class="course-level">📊 ${course.level}</span><button class="btn-course">Открыть →</button></div></div>`;
card.querySelector('.btn-course').addEventListener('click',e=>{e.stopPropagation();initCourse(course.id)});card.addEventListener('click',()=>initCourse(course.id));grid.appendChild(card)})};

const initCourse=id=>{const course=COURSES.find(c=>c.id===id);if(!course)return;S.currentCourse=course;const cp=S.courseProgress[id]||{completedLessons:[],lastLesson:null};S.courseProgress[id]=cp;
// Hide grid, show player
$('academyGrid-wrap').classList.add('hidden');$('coursePlayer').classList.remove('hidden');
$('playerCourseTitle').textContent=course.title;
// Build sidebar
buildPlayerSidebar(course,cp);
// Open last lesson or first
const firstLesson=course.modules[0]?.lessons[0];const lastId=cp.lastLesson;const startLesson=lastId?findLesson(course,lastId)||firstLesson:firstLesson;if(startLesson)renderLesson(startLesson.id);
log(`Курс открыт: ${course.title}`,'event')};

const findLesson=(course,id)=>{for(const m of course.modules)for(const l of m.lessons)if(l.id===id)return l;return null};

const buildPlayerSidebar=(course,cp)=>{const sb=$('playerSidebar');if(!sb)return;sb.innerHTML='';let totalLessons=0,completedCount=0;course.modules.forEach(mod=>{const modDiv=document.createElement('div');modDiv.className='ps-module';modDiv.innerHTML=`<div class="ps-mod-title"><i class="fas fa-folder-open"></i> ${mod.title}</div>`;mod.lessons.forEach(lesson=>{totalLessons++;const isCompleted=cp.completedLessons.includes(lesson.id);if(isCompleted)completedCount++;const li=document.createElement('div');li.className='ps-lesson'+(S.currentLessonId===lesson.id?' active':'')+(isCompleted?' done':'');li.dataset.id=lesson.id;const typeIcon=lesson.type==='video'?'fa-video':lesson.type==='quiz'?'fa-question-circle':'fa-file-alt';li.innerHTML=`<i class="fas ${isCompleted?'fa-check-circle':typeIcon}" style="color:${isCompleted?'var(--green)':'var(--text-dim)'}"></i><span>${lesson.title}</span>`;li.addEventListener('click',()=>renderLesson(lesson.id));modDiv.appendChild(li)});sb.appendChild(modDiv)});
$('playerProgressInfo').textContent=`${completedCount} / ${totalLessons}`;updPlayerNav()};

const renderLesson=id=>{const course=S.currentCourse;if(!course)return;S.currentLessonId=id;const lesson=findLesson(course,id);if(!lesson)return;
// skeleton
const sk=$('playerSkeleton'),vp=$('lessonViewport');if(sk)sk.classList.remove('hidden');if(vp)vp.style.opacity='0';
setTimeout(()=>{if(sk)sk.classList.add('hidden');if(vp){vp.style.opacity='1';
if(lesson.type==='video'){vp.innerHTML=`<h2 class="lesson-title">${lesson.title}</h2><div class="lesson-video-wrap"><iframe class="lesson-iframe" src="${lesson.content}" frameborder="0" allowfullscreen></iframe></div><p class="lesson-video-note">${lesson.videoTitle||''}</p>`}else{vp.innerHTML=`<h2 class="lesson-title">${lesson.title}</h2><div class="lesson-content markdown-body">${parseMD(lesson.content)}</div>`}}
// update sidebar active
$qa('.ps-lesson').forEach(el=>{el.classList.toggle('active',el.dataset.id===id)});
// save last lesson
const cp=S.courseProgress[course.id];if(cp)cp.lastLesson=id;dirty();updPlayerNav()},350)};

const updPlayerNav=()=>{const course=S.currentCourse;if(!course)return;const allLessons=course.modules.flatMap(m=>m.lessons);const idx=allLessons.findIndex(l=>l.id===S.currentLessonId);const lp=$('lessonPos');if(lp)lp.textContent=`${idx+1} / ${allLessons.length}`;const prev=$('prevLesson'),comp=$('completeLesson');if(prev)prev.disabled=idx<=0;if(comp)comp.textContent=idx>=allLessons.length-1?'✅ Завершить курс':'✓ Завершить и далее'};

$('prevLesson')?.addEventListener('click',()=>{const course=S.currentCourse;if(!course)return;const all=course.modules.flatMap(m=>m.lessons),idx=all.findIndex(l=>l.id===S.currentLessonId);if(idx>0)renderLesson(all[idx-1].id)});
$('completeLesson')?.addEventListener('click',()=>{const course=S.currentCourse;if(!course)return;const cp=S.courseProgress[course.id];if(cp&&S.currentLessonId&&!cp.completedLessons.includes(S.currentLessonId)){cp.completedLessons.push(S.currentLessonId);addXP(XP.lesson,'Урок завершён');unlockAch('skill_lvl');dirty()}
const all=course.modules.flatMap(m=>m.lessons),idx=all.findIndex(l=>l.id===S.currentLessonId);if(idx<all.length-1){renderLesson(all[idx+1].id)}else{toast('🎓 Курс завершён! Отличная работа!','success');addXP(50,'Курс завершён')}
buildPlayerSidebar(course,S.courseProgress[course.id])});
$('backToGrid')?.addEventListener('click',()=>{$('academyGrid-wrap').classList.remove('hidden');$('coursePlayer').classList.add('hidden');S.currentCourse=null;S.currentLessonId=null;renderAcad(S.currentAcadTag,$('academySearch')?.value||'')});
$qa('.tag-btn').forEach(btn=>btn.addEventListener('click',()=>{$qa('.tag-btn').forEach(b=>b.classList.remove('active'));btn.classList.add('active');S.currentAcadTag=btn.dataset.tag;renderAcad(S.currentAcadTag,$('academySearch')?.value||'')}));
$('academySearch')?.addEventListener('input',e=>renderAcad(S.currentAcadTag,e.target.value));

// === ENERGY TRACKER ===
const logEnergy=()=>{const slider=$('mainEnergySlider'),ctx=$('energyContext');if(!slider)return;const level=parseInt(slider.value),context=ctx?.value||'work',hour=new Date().getHours();S.energyLog.push({date:ts(),level,context,hour});unlockAch('energy_track');addXP(XP.energy,'Energy Log');dirty();renderEnergyPage();updEnergyChart();log(`Энергия: ${level}/10 (${context})`,'event');toast(`Энергия ${level}/10 зафиксирована`)};
$('logEnergyBtn')?.addEventListener('click',logEnergy);
const $mainSlider=$('mainEnergySlider');if($mainSlider){$mainSlider.addEventListener('input',()=>{const v=$('mainEnergyVal');if(v)v.textContent=$mainSlider.value})}
const $energySlider=$('energySlider');if($energySlider){$energySlider.addEventListener('input',()=>{const v=$('energySliderVal');if(v)v.textContent=$energySlider.value})}
const renderEnergyPage=()=>{const hist=$('energyHistory');if(!hist)return;const today=new Date().toDateString();const todayLogs=S.energyLog.filter(e=>new Date(e.date).toDateString()===today);if(!todayLogs.length){hist.innerHTML='<p style="color:var(--text-dim);padding:12px">Нет данных</p>'}else{hist.innerHTML=todayLogs.slice(-10).reverse().map(e=>{const t=new Date(e.date).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});const bar=Math.round(e.level/10*100);return`<div class="energy-log-item"><span class="el-time">${t}</span><div class="el-bar-wrap"><div class="el-bar" style="width:${bar}%"></div></div><span class="el-val">${e.level}/10</span><span class="el-ctx">${e.context}</span></div>`}).join('')}
// Insights
const allLogs=S.energyLog.filter(e=>new Date(e.date).toDateString()===today);if(allLogs.length>=2){const byHour={};allLogs.forEach(e=>byHour[e.hour]=(byHour[e.hour]||[]).concat(e.level));let peakH=0,peakV=0;Object.entries(byHour).forEach(([h,vals])=>{const avg=vals.reduce((s,v)=>s+v,0)/vals.length;if(avg>peakV){peakV=avg;peakH=parseInt(h)}});const pi=$('insightPeak'),ib=$('insightBest'),il=$('insightLow');if(pi)pi.textContent=`Пик энергии в ${String(peakH).padStart(2,'0')}:00 — ${peakV.toFixed(1)}/10`;if(ib)ib.textContent=`Планируй сложные задачи на ${String(peakH).padStart(2,'0')}:00–${String(peakH+2).padStart(2,'0')}:00`;const lowH=Object.entries(byHour).reduce((a,b)=>b[1].reduce((s,v)=>s+v,0)/b[1].length < a[1].reduce((s,v)=>s+v,0)/a[1].length?b:a);if(il)il.textContent=`Низкая энергия в ${String(parseInt(lowH[0])).padStart(2,'0')}:00 — планируй рутину`}};
const updEnergyChart=()=>{if(typeof Chart==='undefined')return;const ctx=$('energyChart');if(!ctx)return;const today=new Date().toDateString(),logs=S.energyLog.filter(e=>new Date(e.date).toDateString()===today);if(S.eChart){S.eChart.destroy();S.eChart=null}const light=document.body.classList.contains('light-mode');const textC=light?'#6b6b8a':'#7a7a9a';S.eChart=new Chart(ctx,{type:'line',data:{labels:logs.map(e=>{const t=new Date(e.date);return`${String(t.getHours()).padStart(2,'0')}:${String(t.getMinutes()).padStart(2,'0')}`}),datasets:[{label:'Энергия',data:logs.map(e=>e.level),borderColor:'var(--gold)',backgroundColor:'rgba(212,175,55,.1)',borderWidth:2,tension:.4,fill:true,pointBackgroundColor:'var(--gold)',pointRadius:4}]},options:{responsive:true,plugins:{legend:{display:false}},scales:{y:{min:0,max:10,grid:{color:'rgba(255,255,255,.05)'},ticks:{color:textC}},x:{grid:{color:'rgba(255,255,255,.05)'},ticks:{color:textC}}}}})};

// === SKILL TREE ===
const updSkillPoints=(skill,amount)=>{if(!S.skillPoints[skill]===undefined)return;S.skillPoints[skill]=(S.skillPoints[skill]||0)+amount;if(S.skillPoints[skill]%5===0)toast(`⬆️ ${SKILLS_DATA[skill]?.name} прокачан!`,'warning');dirty()};
const renderSkillTree=()=>{const cs=$('charStats');if(cs){cs.innerHTML=Object.entries(SKILLS_DATA).map(([key,sk])=>{const pts=S.skillPoints[key]||0,lv=Math.floor(pts/sk.xpPer)+1,pct=(pts%sk.xpPer)/sk.xpPer*100;return`<div class="char-stat-item"><div class="csi-header"><span class="csi-icon">${sk.icon}</span><span class="csi-name">${sk.name}</span><span class="csi-lv" style="color:${sk.color}">Lv.${lv}</span></div><div class="csi-bar-bg"><div class="csi-bar-fill" style="width:${pct}%;background:${sk.color}"></div></div><span class="csi-pts">${pts} pts</span></div>`}).join('')}
const st=$('skillTree');if(st){st.innerHTML=`<div class="st-grid">${Object.entries(SKILLS_DATA).map(([key,sk])=>{const pts=S.skillPoints[key]||0,lv=Math.floor(pts/sk.xpPer)+1;const nodes=Array.from({length:Math.min(lv,sk.maxLv)},(_,i)=>`<div class="st-node unlocked" style="border-color:${sk.color};box-shadow:0 0 8px ${sk.color}30">${sk.icon}<span>${sk.name} ${i+1}</span></div>`).join('');return`<div class="st-branch"><div class="st-branch-title" style="color:${sk.color}">${sk.icon} ${sk.name}</div><div class="st-nodes">${nodes}${lv<sk.maxLv?`<div class="st-node locked">🔒<span>Lv.${lv+1} (${(lv)*sk.xpPer} pts)</span></div>`:''}</div></div>`}).join('')}</div>`}
const sl=$('skillLog');if(sl){const top=Object.entries(S.skillPoints).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]);if(!top.length){sl.innerHTML='<p style="color:var(--text-dim);padding:12px">Выполняй задачи и сессии для прокачки</p>'}else{sl.innerHTML=top.map(([k,v])=>{const sk=SKILLS_DATA[k];return`<div class="skill-log-item"><span>${sk?.icon} ${sk?.name}</span><span style="color:${sk?.color}">${v} pts</span></div>`}).join('')}}};

// === WEEKLY REVIEW ===
const renderReviewPage=()=>{const today=new Date(),weekStart=new Date(today);weekStart.setDate(today.getDate()-today.getDay());const tasks=S.tasks,done=tasks.filter(t=>t.completed),focusMin=Math.floor(S.focusSecondsToday/60);
const ws=$('weekSummary');if(ws){const totalDone=done.length,totalCreated=tasks.length,pct=totalCreated?Math.round(totalDone/totalCreated*100):0;ws.innerHTML=`<div class="ws-item"><div class="ws-num" style="color:var(--gold)">${totalDone}</div><div class="ws-lbl">Задач выполнено</div></div><div class="ws-item"><div class="ws-num" style="color:var(--green)">${S.focusSessions}</div><div class="ws-lbl">Pomodoro-сессий</div></div><div class="ws-item"><div class="ws-num" style="color:var(--purple)">${S.xp}</div><div class="ws-lbl">XP набрано</div></div><div class="ws-item"><div class="ws-num" style="color:var(--orange)">${S.streak}</div><div class="ws-lbl">Дней стрика</div></div>`}
const ai=$('aiInsights');if(ai){const msgs=[];if(done.length>=10)msgs.push('<div class="ai-msg positive"><i class="fas fa-star"></i> Отличная неделя! 10+ задач выполнено.</div>');else if(done.length>=5)msgs.push('<div class="ai-msg neutral"><i class="fas fa-chart-line"></i> Хороший прогресс. Ещё немного.</div>');else msgs.push('<div class="ai-msg warn"><i class="fas fa-exclamation-triangle"></i> Неделя слабая. Что мешало?</div>');if(S.focusSessions>=5)msgs.push('<div class="ai-msg positive"><i class="fas fa-brain"></i> Deep Focus освоен! 5+ сессий.</div>');if(S.streak>=3)msgs.push('<div class="ai-msg positive"><i class="fas fa-fire"></i> Стрик 3+ дня — дисциплина растёт!</div>');ai.innerHTML=msgs.join('')||'<p style="color:var(--text-dim)">Накопи данные за неделю</p>'}
const arch=$('reviewArchive');if(arch){if(!S.weekReviews.length){arch.innerHTML='<p style="color:var(--text-dim);padding:12px">Нет сохранённых обзоров</p>'}else{arch.innerHTML=[...S.weekReviews].reverse().slice(0,5).map(r=>`<div class="review-item"><div class="ri-date">${new Date(r.date).toLocaleDateString('ru-RU',{day:'numeric',month:'short'})}</div><div class="ri-q"><strong>Трудное:</strong> ${r.q1||'—'}</div><div class="ri-q"><strong>Отвлекало:</strong> ${r.q2||'—'}</div><div class="ri-q"><strong>Урок:</strong> ${r.q3||'—'}</div></div>`).join('')}}};
$('saveWeekReview')?.addEventListener('click',()=>{const q1=$('rq1')?.value.trim()||'',q2=$('rq2')?.value.trim()||'',q3=$('rq3')?.value.trim()||'';S.weekReviews.push({date:ts(),q1,q2,q3,xp:S.xp,tasks:S.tasks.filter(t=>t.completed).length,sessions:S.focusSessions});addXP(XP.review,'Weekly Review');unlockAch('week_review');dirty();toast('Недельный обзор сохранён!','success');renderReviewPage();['rq1','rq2','rq3'].forEach(id=>{const e=$(id);if(e)e.value=''})});

// === MENTAL MODELS ===
const renderMentalPage=()=>{const grid=$('mentalGrid');if(!grid)return;const search=$('mentalSearch')?.value.toLowerCase()||'',filter=$('mentalFilter')?.value||'all';let models=MENTAL_MODELS;if(filter!=='all')models=models.filter(m=>m.cat===filter);if(search)models=models.filter(m=>m.name.toLowerCase().includes(search)||m.short.toLowerCase().includes(search));
// Context suggestion
const pending=S.tasks.filter(t=>!t.completed).slice(0,1)[0];const suggest=$('mentalContextSuggest');if(suggest&&pending){const models_for_context=MENTAL_MODELS.filter(m=>m.cat==='productivity'||m.cat==='decision');const m=models_for_context[Math.floor(Date.now()/86400000)%models_for_context.length];suggest.classList.remove('hidden');suggest.innerHTML=`<div class="suggest-header"><i class="fas fa-lightbulb" style="color:var(--gold)"></i> <strong>Применить к задаче:</strong> "${pending.text.substring(0,50)}${pending.text.length>50?'...':''}"</div><div class="suggest-body">${m.emoji} <strong>${m.name}</strong> — ${m.example}</div>`}
grid.innerHTML='';models.forEach((m,i)=>{const card=document.createElement('div');card.className='mental-card glass-card animate-in';card.style.animationDelay=(i*.06)+'s';const catColors={decision:'var(--gold)',thinking:'var(--purple)',productivity:'var(--green)',bias:'var(--red)'};card.innerHTML=`<div class="mc-emoji">${m.emoji}</div><div class="mc-name">${m.name}</div><div class="mc-cat" style="color:${catColors[m.cat]}">${m.cat}</div><div class="mc-short">${m.short}</div><button class="btn-mini mc-btn">Изучить →</button>`;card.querySelector('.mc-btn').addEventListener('click',e=>{e.stopPropagation();openMentalModal(m.id)});card.addEventListener('click',()=>openMentalModal(m.id));grid.appendChild(card)})};
const openMentalModal=id=>{const m=MENTAL_MODELS.find(x=>x.id===id);if(!m)return;S.selectedMentalModel=m;const modal=$('mentalModal');if(modal)modal.classList.remove('hidden');const mh=$('mentalModalHeader'),mb=$('mentalModalBody');if(mh)mh.innerHTML=`<div style="font-size:2.5rem;margin-bottom:8px">${m.emoji}</div><h2 style="font-size:1.3rem;color:var(--text)">${m.name}</h2><div style="font-size:.8rem;color:var(--gold);margin-top:4px">${m.short}</div>`;if(mb)mb.innerHTML=`<p style="color:var(--text-muted);line-height:1.6;margin-bottom:14px">${m.desc}</p><div class="mm-detail"><strong>Как применять:</strong><p>${m.detail}</p></div><div class="mm-example"><i class="fas fa-lightbulb" style="color:var(--gold)"></i> <em>${m.example}</em></div>`};
$('closeMentalModal')?.addEventListener('click',()=>{$('mentalModal').classList.add('hidden')});
$('saveMentalApply')?.addEventListener('click',()=>{const text=$('mentalApplyText')?.value.trim();if(!text||!S.selectedMentalModel)return;S.mentalApplied.push({model:S.selectedMentalModel.id,text,date:ts()});addXP(XP.mental,'Mental Model');unlockAch('mental_model');dirty();toast(`Применена: ${S.selectedMentalModel.name}!`,'success');$('mentalModal').classList.add('hidden');const ta=$('mentalApplyText');if(ta)ta.value=''});
$('mentalSearch')?.addEventListener('input',renderMentalPage);
$('mentalFilter')?.addEventListener('change',renderMentalPage);

// === LEADERBOARD ===
const renderLB=()=>{const list=$('leaderboardList');if(!list)return;const users=getUsers(),board=Object.values(users).map(u=>({username:u.username,displayName:u.displayName,avatar:u.avatar||'',xp:u.xp||0,level:u.level||1,streak:u.streak||1,tasksDone:u.tasksDone||0})).sort((a,b)=>b.xp-a.xp).slice(0,20);if(!board.length){list.innerHTML='<p style="color:var(--text-dim);text-align:center;padding:16px">Нет данных</p>';return}list.innerHTML='';board.forEach((u,i)=>{const isMe=u.username===S.user?.username,medals=['🥇','🥈','🥉'];const div=document.createElement('div');div.className='lb-item'+(isMe?' me':'');div.innerHTML=`<div class="lb-rank">${medals[i]||'#'+(i+1)}</div><div class="lb-avatar">${u.avatar||u.displayName.charAt(0).toUpperCase()}</div><div class="lb-info"><div class="lb-name">${u.displayName}${isMe?'<span class="lb-you">ты</span>':''}</div><div class="lb-sub">Lv.${u.level} · ${u.streak}🔥 · ${u.tasksDone} задач</div></div><div class="lb-xp">${u.xp} XP</div>`;list.appendChild(div)})};
const loadGE=()=>{const users=Object.values(getUsers()),totalTasks=users.reduce((s,u)=>s+(u.tasksDone||0),0);const s=(id,v)=>{const el=$(id);if(el)el.textContent=v};s('energyValue',totalTasks);s('energySub','Зарегистрированных: '+users.length);const eb=$('energyBar');if(eb)eb.style.width=Math.min(100,(totalTasks/100)*100)+'%'};
$('refreshLeaderboard')?.addEventListener('click',()=>{renderLB();loadGE()});

// === AUTOMATION ===
const renderAuto=()=>{const list=$('automationList');if(!list)return;if(!S.automations?.length){list.innerHTML='<p style="color:var(--text-dim);text-align:center;padding:16px">Нет триггеров</p>';return}list.innerHTML='';S.automations.forEach((a,i)=>{const div=document.createElement('div');div.className='automation-item';div.innerHTML=`<div class="auto-item-info"><div class="auto-item-cond"><i class="fas fa-bolt"></i> ЕСЛИ: <strong>${a.condition}</strong></div><div class="auto-item-act"><i class="fas fa-arrow-right"></i> ТО: <strong>${a.action}</strong>${a.param?` — "${a.param}"`:''}</div></div><div class="auto-item-btns"><span class="auto-status ${a.enabled?'on':'off'}" data-i="${i}">${a.enabled?'✓':'✗'}</span><button class="danger-mini" data-i="${i}"><i class="fas fa-trash"></i></button></div>`;div.querySelector('.auto-status').addEventListener('click',()=>{S.automations[i].enabled=!S.automations[i].enabled;renderAuto();dirty()});div.querySelector('.danger-mini').addEventListener('click',()=>{S.automations.splice(i,1);renderAuto();dirty()});list.appendChild(div)})};
$('addAutomation')?.addEventListener('click',()=>{const condition=$('autoCondition')?.value,action=$('autoAction')?.value,param=$('autoParam')?.value.trim()||'';if(!condition||!action)return;S.automations.push({condition,action,param,enabled:true,createdAt:Date.now()});renderAuto();dirty();unlockAch('automation');toast('Триггер добавлен!')});
const fireAuto=event=>{if(!S.automations)return;S.automations.filter(a=>a.enabled&&a.condition===event).forEach(a=>{log(`Триггер: ${a.condition} → ${a.action}`,'event');switch(a.action){case 'add_task':if(a.param){S.tasks.unshift({id:Date.now(),text:a.param,completed:false,priority:'medium',createdAt:ts()});renderTasks();dirty()}break;case 'show_toast':toast(a.param||'⚡ Автоматизация!','warning');break;case 'play_chime':playChime();break;case 'add_xp':addXP(10,'Automation');break}})};

// === STATS / CHARTS ===
const getCC=()=>{const l=document.body.classList.contains('light-mode');return{text:l?'#1a1a2e':'#e8e8f0',muted:l?'#6b6b8a':'#7a7a9a',grid:l?'rgba(0,0,0,.05)':'rgba(255,255,255,.05)'}};
const destroyCharts=()=>['pChart','sChart','xChart'].forEach(id=>{if(S[id]){try{S[id].destroy()}catch{}S[id]=null}});
const initCharts=()=>{if(S.chartsInit||typeof Chart==='undefined')return;const c=getCC();Chart.defaults.font.family="'Space Grotesk',sans-serif";Chart.defaults.color=c.text;
const tasks=S.tasks,ctx1=$('priorityChart');if(ctx1&&!S.pChart){S.pChart=new Chart(ctx1,{type:'bar',data:{labels:['🔴 High','🟡 Mid','🟢 Low'],datasets:[{label:'Задач',data:[tasks.filter(t=>t.priority==='high').length,tasks.filter(t=>t.priority==='medium').length,tasks.filter(t=>t.priority==='low').length],backgroundColor:['rgba(255,94,94,.7)','rgba(212,175,55,.7)','rgba(57,217,138,.7)'],borderColor:['#ff5e5e','#d4af37','#39d98a'],borderWidth:2,borderRadius:8}]},options:{responsive:true,plugins:{legend:{display:false}},scales:{x:{grid:{color:c.grid},ticks:{color:c.muted}},y:{grid:{color:c.grid},ticks:{color:c.muted,stepSize:1},beginAtZero:true}}}})}
const ctx2=$('statusChart');if(ctx2&&!S.sChart){S.sChart=new Chart(ctx2,{type:'doughnut',data:{labels:['✅ Выполнено','⏳ В работе'],datasets:[{data:[tasks.filter(t=>t.completed).length||0,tasks.filter(t=>!t.completed).length||0],backgroundColor:['rgba(57,217,138,.8)','rgba(212,175,55,.8)'],borderColor:['#39d98a','#d4af37'],borderWidth:2,hoverOffset:8}]},options:{responsive:true,cutout:'65%',plugins:{legend:{position:'bottom',labels:{color:c.muted,padding:16,font:{size:11}}}}}})}
const ctx3=$('xpChart');if(ctx3&&!S.xChart){const hist=buildXPHist();S.xChart=new Chart(ctx3,{type:'line',data:{labels:hist.labels,datasets:[{label:'XP',data:hist.data,borderColor:'#d4af37',backgroundColor:'rgba(212,175,55,.1)',borderWidth:2,tension:.4,fill:true,pointBackgroundColor:'#d4af37',pointRadius:4}]},options:{responsive:true,plugins:{legend:{display:false}},scores:{x:{grid:{color:c.grid},ticks:{color:c.muted}},y:{grid:{color:c.grid},ticks:{color:c.muted},beginAtZero:true}}}})}
S.chartsInit=true};
const buildXPHist=()=>{const labels=[],data=[],days=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);labels.push(days[d.getDay()]);data.push(S.tasks.filter(t=>t.completed&&t.createdAt&&new Date(t.createdAt).toDateString()===d.toDateString()).length*15||0)}return{labels,data}};
const updStats=()=>{const total=S.tasks.length,done=S.tasks.filter(t=>t.completed).length;const s=(id,v)=>{const el=$(id);if(el)el.textContent=v};s('totalTasks',total);s('completedPercent',total===0?'0%':Math.round(done/total*100)+'%');s('focusSessions',S.focusSessions);s('totalXPStat',S.xp)};
const updActGrid=()=>{const grid=$('activityGrid');if(!grid)return;grid.innerHTML='';for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const count=i===0?S.tasks.filter(t=>t.completed).length:Math.floor(Math.random()*6),height=Math.max(6,Math.min(80,count*14)),day=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'][d.getDay()];const wrap=document.createElement('div');wrap.className='activity-day';const bar=document.createElement('div');bar.className='activity-bar';bar.style.height=height+'px';bar.title=count+' задач';if(i===0)bar.style.background='var(--gold)';const lbl=document.createElement('div');lbl.className='activity-label';lbl.textContent=day;wrap.appendChild(bar);wrap.appendChild(lbl);grid.appendChild(wrap)}};
const renderFH=()=>{const list=$('focusHistoryList');if(!list)return;const today=new Date().toDateString(),sessions=(S.user?.focusHistory||[]).filter(s=>new Date(s.date).toDateString()===today).reverse();if(!sessions.length){list.innerHTML='<p style="color:var(--text-dim);text-align:center;padding:16px">Нет сессий</p>';return}let total=0;list.innerHTML=sessions.map(s=>{total+=s.duration;const m=Math.floor(s.duration/60),t=new Date(s.date).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});return`<div class="focus-session-item"><span class="fs-time">${t}</span><span class="fs-label">${s.label}</span><span class="fs-dur">${m} мин</span></div>`}).join('')+`<div class="fs-total">Итого: ${Math.floor(total/3600)} ч ${Math.floor((total%3600)/60)} мин</div>`};

// === PROFILE ===
const updProf=()=>{const user=S.user;if(!user)return;const xp=S.xp,info=getLvl(xp),next=info.next,pct=next?((xp-info.xp)/(next.xp-info.xp))*100:100;const s=(id,v)=>{const el=$(id);if(el)el.textContent=v};const avatar=user.avatar||(user.displayName||'U').charAt(0).toUpperCase();s('profileAvatar',avatar);s('profileName',user.displayName||'User');s('profileUsername','@'+(user.username||''));s('profileTitleBadge',info.title);s('profileWelcome',`Welcome back, ${user.displayName}. System online.`);const done=S.tasks.filter(t=>t.completed).length;s('psTasksDone',done);s('psSessions',S.focusSessions);s('psStreak',S.streak);s('psXP',xp);s('levelNumber',info.lv);s('levelTitle',info.title);s('levelXPCurrent',xp+' XP');s('levelXPNext',next?'/ '+next.xp+' XP':'/ MAX');const fill=$('levelBarFill');if(fill)fill.style.width=Math.min(100,pct)+'%';$qa('.level-item').forEach(item=>item.classList.toggle('current',parseInt(item.dataset.lv)===info.lv));s('epName',user.displayName);s('epTasks',done+' задач');s('epXP',xp+' XP');s('epDate',new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'}))};

// === AVATAR ===
$('changeAvatarBtn')?.addEventListener('click',()=>$('avatarModal').classList.remove('hidden'));
$('closeAvatarModal')?.addEventListener('click',()=>$('avatarModal').classList.add('hidden'));
$qa('.av-opt').forEach(opt=>opt.addEventListener('click',()=>{S.user.avatar=opt.dataset.av;updSP();updTop();updProf();$('avatarModal').classList.add('hidden');toast('Аватар обновлён!');dirty()}));

// === EXPORT ===
$('exportMDBtn')?.addEventListener('click',()=>{const user=S.user;if(!user)return;const date=new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'}),done=S.tasks.filter(t=>t.completed),info=getLvl(S.xp);let md=`# Ascensio Report — ${user.displayName}\n\n**Дата:** ${date}\n**Уровень:** ${info.lv} — ${info.title}\n**XP:** ${S.xp}\n**Сессий:** ${S.focusSessions}\n**Стрик:** ${S.streak} дней\n\n## ✅ Выполненные задачи\n\n`;done.forEach(t=>{md+=`- [x] **[${t.priority.toUpperCase()}]** ${t.text}\n`});md+=`\n---\n*Generated by Ascensio v4.0*\n`;const blob=new Blob([md],{type:'text/markdown'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`Ascensio_${user.username}_${new Date().toISOString().split('T')[0]}.md`;a.click();URL.revokeObjectURL(url);toast('MD скачан!');addXP(5,'Export')});
$('exportPDFBtn')?.addEventListener('click',()=>{const user=S.user;if(!user)return;const{jsPDF}=window.jspdf;if(!jsPDF){toast('Ошибка jsPDF','error');return}const doc=new jsPDF({orientation:'portrait',unit:'mm',format:'a4'}),xp=S.xp,info=getLvl(xp),done=S.tasks.filter(t=>t.completed).length,dateStr=new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric'}),W=doc.internal.pageSize.getWidth();doc.setFillColor(13,13,18);doc.rect(0,0,W,60,'F');doc.setTextColor(212,175,55);doc.setFontSize(22);doc.setFont('helvetica','bold');doc.text('ASCENSIO v4.0',W/2,22,{align:'center'});doc.setFontSize(10);doc.setTextColor(122,122,154);doc.text(dateStr,W/2,34,{align:'center'});doc.setTextColor(232,232,240);doc.setFontSize(16);doc.text(user.displayName,W/2,50,{align:'center'});let y=76;const block=(title,items)=>{doc.setFillColor(20,20,28);doc.roundedRect(14,y-6,W-28,10+items.length*9,3,3,'F');doc.setTextColor(212,175,55);doc.setFontSize(11);doc.setFont('helvetica','bold');doc.text(title,20,y);y+=8;items.forEach(([l,v,c])=>{doc.setFont('helvetica','normal');doc.setFontSize(10);doc.setTextColor(122,122,154);doc.text(l,22,y);doc.setTextColor(...(c||[232,232,240]));doc.text(String(v),W-20,y,{align:'right'});y+=9});y+=8};block('📊 Статистика',[['Задач',done,[57,217,138]],['Сессий',S.focusSessions,[167,139,250]],['Стрик',S.streak,[255,123,58]]]);block('⚡ XP & Уровень',[['XP',xp,[212,175,55]],['Уровень',info.lv+' — '+info.title,[232,232,240]],['Достижений',S.achievements.length,[167,139,250]]]);doc.save(`Ascensio_v4_${user.username}_${new Date().toISOString().split('T')[0]}.pdf`);toast('PDF скачан!');addXP(10,'Export')});

// === LOGOUT / PANIC ===
$('logoutBtn')?.addEventListener('click',()=>$('reflectionModal').classList.remove('hidden'));
$('saveReflection')?.addEventListener('click',()=>{const text=$('reflectionText')?.value.trim()||'',done=S.tasks.filter(t=>t.completed).length;S.reflections.push({date:ts(),text,mood:selectedMood,tasksCompleted:done});saveToDB();doLogout()});
$('skipReflection')?.addEventListener('click',()=>{$('reflectionModal').classList.add('hidden');saveToDB();doLogout()});
const doLogout=()=>{$('reflectionModal').classList.add('hidden');destroyCharts();S.chartsInit=false;clearInterval(S.timerInterval);clearInterval(S.dwInterval);clearInterval(S.apInterval);stopAmb();clrSes();Object.assign(S,{user:null,xp:0,tasks:[],focusSessions:0,focusSecondsToday:0,streak:1,achievements:[],courseProgress:{},reflections:[],automations:[],weekReviews:[],energyLog:[],skillPoints:{intellect:0,strength:0,discipline:0,spirit:0,focus:0},mentalApplied:[],settings:{theme:'dark',accentColor:'gold',city:'Yerevan'},timerRunning:false,dwRunning:false,chartsInit:false,pChart:null,sChart:null,xChart:null,eChart:null,currentCourse:null,currentLessonId:null});showAuth()};

const showPanic=()=>$('panicModal').classList.remove('hidden');
$('panicBtn')?.addEventListener('click',showPanic);
$('panicBtnProfile')?.addEventListener('click',showPanic);
$('cancelPanic')?.addEventListener('click',()=>$('panicModal').classList.add('hidden'));
$('confirmPanic')?.addEventListener('click',()=>{$('panicModal').classList.add('hidden');saveToDB();clrSes();window.location.href='https://www.google.com'});
$('destructBtn')?.addEventListener('click',()=>$('destructModal').classList.remove('hidden'));
$('cancelDestruct')?.addEventListener('click',()=>$('destructModal').classList.add('hidden'));
$('confirmDestruct')?.addEventListener('click',()=>{const code=$('destructInput')?.value.trim();if(code!=='DELETE_MY_ACCOUNT'){toast('Неверный код','error');return}if(!S.user)return;delUser(S.user.username);$('destructModal').classList.add('hidden');toast('Аккаунт удалён','error');setTimeout(()=>{destroyCharts();S.chartsInit=false;S.user=null;showAuth()},1200)});

// === DAILY CHECK ===
const chkDaily=()=>{const today=new Date().toDateString(),last=S.user.lastLogin||'';if(last!==today){setTimeout(()=>{addXP(XP.daily_login,'Daily Login');log('Daily +5 XP','success')},1000);const yday=new Date();yday.setDate(yday.getDate()-1);if(last===yday.toDateString()){S.streak++;if(S.streak>=3)unlockAch('streak_3')}else if(last!=='')S.streak=1;const h=new Date().getHours();if(h<7)unlockAch('early_bird');if(h>=23)unlockAch('night_owl');S.user.lastLogin=today;// Check energy
const em=$('energyModal');if(em&&!S.energyLog.some(e=>new Date(e.date).toDateString()===today)){setTimeout(()=>em.classList.remove('hidden'),2000)}dirty()}fireAuto('login')};
$('saveEnergyCheck')?.addEventListener('click',()=>{const slider=$('energySlider');if(slider){const level=parseInt(slider.value);S.energyLog.push({date:ts(),level,context:'general',hour:new Date().getHours()});dirty();renderEnergyPage()}$('energyModal').classList.add('hidden');toast('Энергия зафиксирована!')});

// === KEYBOARD SHORTCUTS ===
document.addEventListener('keydown',e=>{const active=document.activeElement,isInput=active.tagName==='INPUT'||active.tagName==='TEXTAREA'||active.tagName==='SELECT';if(e.key==='Escape'){['deepWorkOverlay','avatarModal','reflectionModal','panicModal','destructModal','mentalModal','energyModal'].forEach(id=>{const el=$(id);if(el&&!el.classList.contains('hidden')){if(id==='deepWorkOverlay')closeDW();else el.classList.add('hidden')}});const cp=$('coursePlayer');if(cp&&!cp.classList.contains('hidden')){$('academyGrid-wrap').classList.remove('hidden');cp.classList.add('hidden')}}if(isInput)return;if(e.ctrlKey&&e.key==='d'){e.preventDefault();openDW()}if(e.key==='n'||e.key==='N'){nav('tasks');setTimeout(()=>$('taskInput')?.focus(),100)}if(e.key===' '){e.preventDefault();if(S.timerRunning)pauseT();else startT()}if(e.key==='1')nav('dashboard');if(e.key==='2')nav('tasks');if(e.key==='3')nav('academy');if(e.key==='4')nav('stats');if(e.key==='5')nav('profile')});

// === INIT APP ===
const initApp=()=>{if(!S.user)return;const today=new Date().toDateString();if((S.user.lastLogin||'')!==today)S.focusSecondsToday=0;applyTheme();applyAccent(S.settings.accentColor||'gold');updSP();updTop();updXP();renderTasks();renderAcad();setQuote('dailyQuote');setQuote('wisdomQuote');setBible();setAffirm();fetchW(S.settings.city||'Yerevan');fetchCrypto();updDash();updProf();renderAch();renderAuto();renderRefl();renderLB();loadGE();chkDaily();updGP();nav('dashboard');updFTS();const ci=$('cityInput');if(ci)ci.value=S.settings.city||'Yerevan';log('ASCENSIO v4.0 OK','success');log(`User: ${S.user.displayName} | Lv ${getLvl(S.xp).lv}`,'event');if('Notification'in window)Notification.requestPermission()};

// === BOOT ===
(function boot(){updAuthCnt();const ok=tryAuto();if(ok){showApp()}else{$('authScreen').classList.remove('hidden');$('appWrapper').classList.add('hidden')}})();
console.log('%c ASCENSIO v4.0 ','background:#d4af37;color:#000;font-weight:700;padding:4px 12px;border-radius:4px;font-size:13px');
