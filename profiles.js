import {createIcons,ArrowLeft,ChevronRight,ChevronDown,Ellipsis,EllipsisVertical,Phone,Video,MessageCircle,UserPlus,Heart,Send,Search,Cast,Bell,Play,Share2,Volume2,Maximize,Settings,Menu,Smile,X,Images,FileText,Link,Music,Headphones,Star,Shield,Gamepad2,Crown,Trophy,Diamond,UserRound,Users,Home,SquarePlay,Plus,Clapperboard,Camera,Pencil,QrCode,Tag,Newspaper,Info,SquarePen,ChevronLeft,PhoneCall} from 'lucide'
import {siSteam,siYoutube} from 'simple-icons'
import '@fontsource-variable/roboto/index.css'
import '@fontsource-variable/inter/index.css'
import './profiles.css'
const icons={ArrowLeft,ChevronRight,ChevronDown,Ellipsis,EllipsisVertical,Phone,Video,MessageCircle,UserPlus,Heart,Send,Search,Cast,Bell,Play,Share2,Volume2,Maximize,Settings,Menu,Smile,X,Images,FileText,Link,Music,Headphones,Star,Shield,Gamepad2,Crown,Trophy,Diamond,UserRound,Users,Home,SquarePlay,Plus,Clapperboard,Camera,Pencil,QrCode,Tag,Newspaper,Info,SquarePen,ChevronLeft,PhoneCall}
const ic=n=>'<i data-lucide="'+n+'"></i>'
const logo=i=>'<svg viewBox="0 0 24 24" fill="currentColor"><path d="'+i.path+'"/></svg>'
const art='<div class="art"><slot></slot></div>',face='<div class="face"><slot name="face"></slot></div>'
const title='<h2></h2>',handle='<small></small>',bio='<p></p>',more=ic('ellipsis'),back=ic('arrow-left'),next=ic('chevron-right')
const row=(...items)=>'<div class="flex">'+items.join('')+'</div>'
const tabs=(...items)=>'<div class="tabs">'+items.map(t=>'<span>'+t+'</span>').join('')+'</div>'
const actions=items=>'<div class="actionsBar">'+items.map(([i,t])=>'<span>'+ic(i)+t+'</span>').join('')+'</div>'
const bars=(...items)=>items.map(([i,label,count])=>'<div class="line">'+ic(i)+label+'<time>'+count+'</time>'+next+'</div>').join('')
const videos=['12:45','8:02','18:30','6:41'].map((t,i)=>'<div class="clip"><div class="still"><time>'+t+'</time></div><div class="label">'+['Ночной город','Рисуем вместе','Цвет и свет','За кадром'][i]+'<div>12 тыс. просмотров · 3 дня назад</div></div></div>').join('')
let own=false
function discord(m){
 const common='<div class="shared">'+ic('users')+'3 общих друга · 2 общих сервера</div>'
 const info='<div class="sheet"><h5>Обо мне</h5>'+bio+'<h5>В Discord с</h5><div class="date">12 окт. 2022 г.</div></div>'
 return art+'<div class="floatbar"><span>'+(m?'':ic('user-plus'))+more+'</span></div><div class="inner">'+face+title+handle+common+
 (m?actions([['message-circle','Сообщение'],['phone-call','Позвонить'],['video','Видео'],['user-plus','Добавить']])+info+'<div class="sheet">'+bars(['users','Общие друзья',3],['gamepad-2','Общие серверы',2])+'</div>':
 '<div class="summary">'+bio+'</div><div class="activity">Играет в<div class="flex">'+ic('gamepad-2')+'Moon Trials</div></div><div class="roles"><span>Blood Moon</span><span>Игрок</span></div><div class="write"><span></span>'+ic('smile')+'</div><div class="editSelf">'+ic('pencil')+'Редактировать профиль</div>')+'</div>'
}
function twitch(m){
 const follow=own?'<div class="follow">'+(m?'Панель управления':'Настроить канал')+'</div>':'<div class="follow">'+ic('heart')+'Отслеживать</div>'
 const followers='2,4 тыс. фолловеров'
 const heading=face+'<div class="identity">'+title+'<div class="muted">'+(m?'Не в сети':followers)+'</div></div>'
 const player='<div class="player"><div class="playerbar">'+ic('play')+ic('volume-2')+'<span></span>'+ic('settings')+ic('maximize')+'</div></div>'
 return (m?'<div class="overlay">'+ic('chevron-left')+(own?'<div>Изменить</div>':more)+'</div>':'')+art+(m?'':'<div class="offline"><div><div class="tag">НЕ В СЕТИ</div><strong>Посмотрите последнюю трансляцию</strong><div>3 дня назад</div></div>'+player+'</div>')+
 '<div class="channel">'+row(heading,m?'':follow+more)+(m?'<div class="followers">'+followers+'</div>'+row(follow+ic('share-2')):'')+
 tabs('Главная','Описание','Расписание','Видео',m?'Клипы':'Чат')+
 '<div class="sectionName">Последние трансляции</div><div class="clips">'+videos+'</div><div class="about"><strong>О канале</strong>'+bio+'</div></div>'+
 (m?actions([['home','Главная'],['search','Обзор'],['plus',''],['bell','События'],['user-round','Профиль']]):'')
}
function steam(m){
 const level='<div class="rank">Уровень <span>12</span></div><div class="badge">'+ic('shield')+'<div>Выслуга лет<br><time>300 ед. опыта</time></div></div>'
 const details='<div class="steamname">'+title+ic('chevron-down')+'</div>'
 const badges='<div class="badges">'+['shield','crown','diamond'].map(ic).join('')+'</div>'
 const panel='<div class="stats"><div class="onlineNow">В сети</div><div>Значки　16'+badges+'</div><div>Группы　2<div class="badges">'+ic('gamepad-2')+ic('star')+'</div></div><div>Друзья　32<div class="buddies"><span></span><span></span><span></span></div></div><div>Игры　42</div><div>Инвентарь</div><div>Скриншоты　18</div><div>Видео　1</div><div>Мастерская</div><div>Обзоры　4</div></div>'
 const showcase='<div class="showcase"><div>Витрина достижений</div><div class="awards">'+['trophy','diamond','gamepad-2','star','shield','crown','headphones'].map(ic).join('')+'</div><div class="metrics">284 <time>достижения</time>　5 <time>идеальных игр</time></div></div>'
 const add=own?row('<div class="add">Редактировать профиль</div>'):row('<div class="add">'+ic('user-plus')+'Добавить в друзья</div>',more)
 return art+(m?'<div class="community">СООБЩЕСТВО'+ic('ellipsis-vertical')+'<span></span></div>':'')+'<div class="steamwrap"><div class="topsteam">'+face+'<div class="desc">'+details+(m?'':bio)+'</div>'+(m?'':'<div class="levelbox">'+level+add+'</div>')+'</div>'+(m?bio+add+'<div class="levelbox">'+level+'</div>':'')+'<div class="columns">'+(m?panel:showcase+panel)+'</div></div>'+(m?row(ic('tag'),ic('newspaper'),ic('shield'),ic('bell'),ic('menu')):'')
}
function telegram(m){
 const data='<div class="tgdata">'+(m?'':ic('info')+'<div>+• ••• ••• •• ••<time>Мобильный</time></div>')+'<div>'+bio+'<time>О себе</time></div><div>'+handle+'<time>Имя пользователя</time></div></div>'
 const status=title+'<div class="presence">в сети</div>'
 return art+(m?'<div class="tghero">'+row(own?ic('qr-code'):back,ic('ellipsis-vertical'))+face+status+actions(own?[['camera','Выбрать фото'],['pencil','Изменить'],['settings','Настройки']]:[['message-circle','Чат'],['phone','Звонок'],['ellipsis','Ещё']])+'</div>'+data+tabs('Медиа','Файлы','Ссылки','Музыка')+'<div class="photos"><div></div><div></div><div></div></div>':
 row('Информация',ic('phone')+ic('ellipsis-vertical')+ic('x'))+row(face,'<div class="tgname">'+status+'</div>')+data+'<div class="notifications">'+ic('bell')+'Уведомления<span></span></div><div class="send">НАПИСАТЬ СООБЩЕНИЕ</div><div class="tgfiles">'+bars(['images','Фотографии',24],['file-text','Файлы',5],['link','Ссылки',12],['users','Общие группы',4])+'</div>')
}
function youtube(m){
 const subscribe=own?row('<div class="sub">Настроить канал</div>','<div class="sub">Мои видео</div>'):'<div class="sub">Подписаться</div>'
 const heading=face+'<div class="identity">'+title+'<div class="meta">'+handle+'<span>12 тыс. подписчиков · 48 видео</span></div></div>'
 return (m?row(back,ic('cast'),ic('search'),ic('ellipsis-vertical')):'')+art+'<div class="ytidentity">'+row(heading)+bio+'<div class="links">Ссылки канала и ещё 4</div>'+subscribe+(m?'<div class="store">Перейти в магазин</div>':'')+'</div>'+
 tabs('Главная','Видео','Shorts','Трансляции',...(m?[]:['Плейлисты','Записи','Спонсорство','Магазин',ic('search'),next]))+
 '<div class="filters"><span>Новые</span><span>Популярные</span><span>Старые</span></div><div class="clips">'+videos+'</div>'+
 (m?actions([['home','Главная'],['clapperboard','Shorts'],['plus',''],['square-play','Подписки'],['user-round','Вы']]):'')
}
const card=document.querySelector('article'),cover=card.querySelector('.cover'),avatar=card.querySelector('.avatar')
const wrap=document.createElement('div')
wrap.id='mockArea';card.before(wrap);wrap.append(card);card.id='mock'
const scale=document.createElement('button')
scale.id='scale';wrap.before(scale)
let full=false,width=400
function fit(){
 const z=full?1:Math.min(1,wrap.clientWidth/width)
 card.style.zoom=z
 scale.textContent=full?'Вписать':Math.round(z*100)+'%  ·  1:1'
 scale.hidden=z===1&&!full
}
scale.onclick=()=>{full=!full;fit()}
new ResizeObserver(fit).observe(wrap)
export function profile(site,m,owner,sample){
 own=owner
 card.classList.toggle('owner',own)
 card.classList.toggle('sampleTheme',sample)
 width=m?390:[320,1200,1120,390,1120][site]
 card.style.width=width+'px'
 card.innerHTML=[discord,twitch,steam,telegram,youtube][site](m)
 card.querySelector('slot').replaceWith(cover)
 card.querySelector('slot').replaceWith(avatar)
 createIcons({icons,root:card})
 full=false;fit()
}
export function updateText(d){
 card.querySelector('h2').textContent=d.name
 const el=card.querySelector('small')
 if(el)el.textContent=(d.site===0?'':'@')+(d.username||d.name.trim().toLowerCase().replace(/\s+/g,'_'))
 card.querySelector('p').textContent=d.bio
 const dm=card.querySelector('.write span');if(dm)dm.textContent='Написать @'+el.textContent
 card.style.setProperty('--image','url("'+d.images[0]+'")')
 card.style.setProperty('--photo','url("'+d.images[1]+'")')
}
