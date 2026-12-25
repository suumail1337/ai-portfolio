const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const projects=[
 ['vest','YUZ Models','Изображения','Виртуальная съёмка','Один жилет в трёх сценах. На нейтральном фоне видны крой и полосы у горловины, на улице — посадка в движении, а в рекламном кадре косой свет подчёркивает фактуру ткани. В серии сохранены лицо модели и детали вещи.'],
 ['orbit','Орбита','Видео','3D-анимация','Серия металлических дисков образует подвижное кольцо. Геометрия, отражения и движение заданы кодом. За шесть секунд кольцо возвращается к первому кадру, так что ролик можно зациклить.',true,'0:06'],
 ['drive','Соляная трасса','Изображения','Автоконцепт','Серебристый кузов почти сливается с холодной палитрой пейзажа. Низкая точка съёмки, пыль и следы шин помогают передать скорость в одном кадре.',true],
 ['romanova','Romanova','Сайты','Студия и академия','Концепция сайта для студии колористики. На одной странице собраны услуги для клиентов и обучение мастеров. В мобильной версии можно посмотреть стоимость курса и перейти к заявке.'],
 ['egypt','Wi-Fi в Древнем Египте','Видео','Короткий ролик','Что делать в Древнем Египте с ноутбуком и зарядом 17%? Короткая история для вертикального экрана. Сюжет ведут смена крупных планов, мимика персонажа и английские субтитры.',false,'0:16'],
 ['amber','Янтарь','Изображения','Предметная съёмка','Концепция рекламы парфюма. Контровой свет проходит через стекло флакона и даёт янтарный блик на шероховатой поверхности камня.',true],
 ['ponki','PONKI','Сайты','Танцевальная студия','Веб-концепция для танцевальной студии. Крупная типографика и поза танцора задают ритм. На мобильном экране можно выбрать направление, проверить расписание и открыть форму пробного занятия.'],
 ['peak','Высота','Изображения','AI-фотография','Концепция кампании горной экипировки. Оранжевый капюшон выделяет силуэт на фоне серых скал. В отражении маски видна горная гряда. Слева оставлено место для заголовка.',true],
 ['zori','ZORI','Сайты','Концертная площадка','Концепция сайта концертной площадки. Сценический свет на первом экране сменяется афишей. У каждого события свой плакат и страница с подробностями.']
];
const modal=$('dialog'),content=$('#content');
const lookup=id=>projects.find(p=>p[0]===id);
function mediaVideo(id){return '<video autoplay controls muted playsinline preload="auto" '+(id==='orbit'?'loop':'')+' src="'+id+'.mp4"></video>'}
function show(id){
 const reel=id==='reel';
 const [key,title,type,kind,desc,demo]=reel?['reel','Шоурил','Видео','00:18','Личные проекты и демоработы, созданные для этого портфолио. В подборке — YUZ Models, Romanova, PONKI, ZORI, короткий ролик про Египет, 3D-анимация и рекламные концепции. Видео без звука.']:lookup(id);
 const pic=(name,alt)=>'<img src="'+name+'.webp" alt="'+alt+'">';
 const main=type==='Видео'?mediaVideo(key):key==='vest'?['studio','city','vest'].map((n,i)=>pic(n,['Нейтральный фон','На улице','Рекламная сцена'][i])).join(''):pic(key,title);
 const label=(reel?'':demo?'Демо для портфолио · ':'Личный проект · ')+kind;
 content.innerHTML='<div class="media">'+main+'</div><div class="description"><small>'+label+'</small><h2>'+title+'</h2><p>'+desc+'</p>'+(type==='Сайты'?'<button class="mobileDemo">Смотреть мобильную версию</button>':'')+'</div>';
 if(type==='Сайты')$('.mobileDemo').onclick=e=>{
 let m=$('.media'),mobile=!m.querySelector('video');m.innerHTML=mobile?mediaVideo(key):main;
 e.target.textContent=mobile?'Показать первый экран':'Смотреть мобильную версию';modal.scrollTop=0;
 };
 modal.setAttribute('aria-label',title);modal.showModal();modal.scrollTop=0;
}
$('.close').onclick=()=>modal.close();modal.addEventListener('close',()=>content.replaceChildren());modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
$('#reel').onclick=()=>show('reel');
for(const [key,title,type,kind,desc,demo,time] of projects){
 let card=document.createElement('button');card.className='card';card.dataset.kind=type;
 card.innerHTML='<div class="thumb"><img loading="lazy" class="'+key+'" src="'+key+'.webp" alt="">'+(time?'<span class="badge"><svg aria-hidden="true"><use href="#play"/></svg>'+time+'</span>':'')+'</div><div class="meta"><b>'+title+'</b><span>'+(demo?'Демо · ':'')+kind+'</span></div>';
 card.onclick=()=>show(key);$('.grid').append(card)
}
const bot=$('#bot'),filters=all('.filters button');
function revealBot(){
 if(bot.hidden)filters[0].click();
 bot.focus({preventScroll:true});
 bot.scrollIntoView({block:'start'});
}
$('nav a[href="#bot"]').addEventListener('click',revealBot);
window.addEventListener('hashchange',()=>{if(location.hash==='#bot' && bot.hidden)revealBot()});
all('.botModes button').forEach(button=>button.onclick=()=>{
 for(const option of all('.botModes button')){
  option.setAttribute('aria-pressed',option===button);
  document.getElementById(option.getAttribute('aria-controls')).hidden=option!==button;
 }
});
filters.forEach((btn,i)=>btn.onclick=()=>{
 filters.forEach(n=>n.setAttribute('aria-pressed',n===btn));
 all('[data-kind]').forEach(c=>c.hidden=!!i&&c.dataset.kind!==btn.textContent);
 $('.grid').hidden=!!i&&btn.textContent===bot.dataset.kind;
});
let idx=0;
function move(delta){
 idx=(idx+delta+4)%4;
 all('.scenes img').forEach((el,i)=>{el.classList.toggle('active',idx===i);el.setAttribute('aria-hidden',idx!==i)});
 all('.switch button').forEach((el,i)=>el.setAttribute('aria-pressed',idx===i));
 $('.hero').classList.toggle('alt',!!idx)
}
move(0);all('.switch button').forEach((btn,i)=>btn.onclick=()=>move(i-idx));
$('#time').onclick=()=>show('reel');$('.sample').onclick=()=>show('amber');
$('#search').onclick=()=>{
 content.innerHTML='<div class="searchbox"><h2>Поиск по работам</h2><input type="search" aria-label="Искать в портфолио" placeholder="Название, формат или тема"><div class="results"></div></div>';
 const input=$('.searchbox input'),list=$('.results');
 function find(){
 list.replaceChildren();let q=input.value.trim().toLowerCase();
 const keywords='телеграм бот телеграм-бот тг бот telegram bot ии ai joni ai studio креативная студия идеи промпты нейросеть чат бот трейлер '+bot.textContent;
 if(!q || keywords.toLowerCase().includes(q)){
  const result=document.createElement('button');
  result.innerHTML='<i class="botIcon"><svg aria-hidden="true"><use href="#tg"/></svg></i><span>Telegram-бот с нейросетью<small>Креативная студия и чат</small></span>';
  result.onclick=()=>{modal.close();location.hash='bot';revealBot()};
  list.append(result);
 }
 for(let [key,title,type,kind,desc] of projects){
 if(![title,type,kind,desc].join(' ').toLowerCase().includes(q))continue;
 let btn=document.createElement('button');
 btn.innerHTML='<img alt="" src="'+key+'.webp"><span>'+title+'<small>'+kind+'</small></span>';
 btn.onclick=()=>{show(key);$('.close').focus();modal.scrollTop=0};
 list.append(btn);
 }
 if(!list.childElementCount)list.textContent='Попробуйте другое название или формат.';
 }
 input.oninput=find;input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();list.querySelector('button')?.click()}};
 find();modal.setAttribute('aria-label','Поиск по работам');modal.showModal();input.focus();
};
let touch;$('.hero').addEventListener('touchstart',e=>touch=e.touches[0],{passive:true});
$('.hero').addEventListener('touchend',e=>{if(!touch)return;const end=e.changedTouches[0],dx=end.clientX-touch.clientX;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(end.clientY-touch.clientY)*1.5)move(dx>0?-1:1);touch=null});
function menu(on){$('.menu').setAttribute('aria-expanded',on);$('nav').classList.toggle('open',on)}
$('.menu').onclick=()=>menu(!$('nav').classList.contains('open'));document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);if(modal.open||$('.hero').getBoundingClientRect().bottom<120)return;if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)});
$('#copy').onclick=async e=>{const btn=e.currentTarget,mail='xenonaurum50@gmail.com';try{await navigator.clipboard.writeText(mail);btn.textContent='Почта скопирована'}catch{const s=getSelection();s.selectAllChildren($('.links a:nth-child(2)'));btn.textContent='Почта выделена для копирования'}setTimeout(()=>btn.textContent='Скопировать почту',2600)};




