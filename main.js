import {gallery} from './gallery.js'
import {edit} from './editor.js'
import {encode,decode} from './motion.js'

import './style.css'
import './desktop.css'
import './studio.css'
import {profile,updateText} from './profiles.js'
import './channels.css'
import {init} from './ui.js'
import JSZip from 'jszip'
import {set} from 'idb-keyval'
const $=s=>document.querySelector(s), id=k=>$('#'+k), card=$('article'), frames=[$('.cover'),$('.avatar')]
const sites=['Discord','Twitch','Steam','Telegram','YouTube']
function art(a){
 const c=document.createElement('canvas'),g=c.getContext('2d')
 c.width=a?600:1800;c.height=600
 const grad=g.createLinearGradient(0,0,0,600)
 ;['#161232','#674ca5','#ffaca6'].forEach((v,i)=>grad.addColorStop(i/2,v))
 g.fillStyle=grad;g.fillRect(0,0,c.width,600)
 g.fillStyle='#ffedda'
 for(let i=0;i<500;i++)g.fillRect(Math.random()*c.width,Math.random()*450,2,2)
 g.shadowColor='#ffc3ee';g.shadowBlur=50;g.beginPath();g.arc(a?300:1160,258,a?168:114,0,7);g.fill();g.shadowBlur=0
 for(let j=0;j<4;j++){
 g.fillStyle=['#9464a7','#603f86','#35295c','#181632'][j]
 for(let x=0;x<c.width;x++){
 let y=340+59*j+55*Math.sin(x/145+j*4)+19*Math.sin(x/53+j)+Math.random()*8
 g.fillRect(x,y,1,600)
 }}
 if(a){
 g.fillStyle='#171329'
 g.beginPath();g.moveTo(163,340);g.lineTo(170,165);g.lineTo(246,227);g.quadraticCurveTo(300,215,354,227);g.lineTo(430,165);g.lineTo(437,340);g.bezierCurveTo(437,500,163,500,163,340);g.fill()
 for(const x of [234,366]){
 g.fillStyle='#ffe2a1';g.beginPath();g.ellipse(x,335,28,21,0,0,7);g.fill()
 g.fillStyle='#171329';g.beginPath();g.ellipse(x,335,8,22,0,0,7);g.fill()
 }
 g.fillStyle='#ffaece';g.beginPath();g.moveTo(286,368);g.lineTo(314,368);g.lineTo(300,382);g.fill()
 }
 return c.toDataURL()
}
const center=()=>({z:1,x:50,y:50})
let d={name:'Luna',bio:'Рисую ночные города и собираю звёзды.',color:'#c6a5ff',site:0,phone:0,bw:1500,aw:512,images:[art(false),art(true)],crop:[center(),center()]}, part=0,timer
function toast(t){$('output').hidden=false;$('output').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('output').hidden=true,3500)}
function tabs(k,n){[...id(k).children].forEach((b,i)=>b.classList.toggle('on',i===n))}
function geometry(i,w,h){
 const im=frames[i].firstChild,{x,y,z}=d.crop[i],s=Math.max(w/im.naturalWidth,h/im.naturalHeight)*z,W=s*im.naturalWidth,H=s*im.naturalHeight
 return [(w-W)*x/100,(h-H)*y/100,W,H]
}
function layout(){
 frames.forEach((f,i)=>{
 if(!f.firstChild.naturalWidth)return
 const [x,y,w,h]=geometry(i,f.clientWidth,f.clientHeight)
 Object.assign(f.firstChild.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})
 })
}
new ResizeObserver(layout).observe(card)
function palette(){
 const im=frames[part].firstChild
 if(!im.naturalWidth)return
 const g=document.createElement('canvas').getContext('2d')
 g.drawImage(im,0,0,48,48)
 const data=g.getImageData(0,0,48,48).data,m=new Map()
 for(let i=0;i<data.length;i+=4){
 if(data[i+3]<120)continue
 const rgb=data.slice(i,i+3),key=Array.from(rgb,v=>v>>5).join()
 const entry=m.get(key)||{n:0,c:'#'+Array.from(rgb,v=>v.toString(16).padStart(2,'0')).join('')}
 entry.n++;m.set(key,entry)
 }
 id('colors').replaceChildren()
 for(const {c} of [...m.values()].sort((a,b)=>b.n-a.n).slice(0,6)){
 const b=document.createElement('button');b.style.background=c;b.title=c;b.onclick=()=>color(c);id('colors').append(b)
 }
}
function color(c){
 if(c!==d.color&&id('sampleTheme').checked){id('sampleTheme').checked=false;card.classList.remove('sampleTheme');d.views??={};d.views['sampleTheme'+(d.site*2+Number(d.phone))]=false}
 d.color=id('hex').value=id('color').value=c
 card.style.setProperty('--c',c)
 const [r,g,b]=c.slice(1).match(/../g).map(v=>parseInt(v,16))
 card.style.setProperty('--ink',r*.299+g*.587+b*.114>150?'#111':'white')
}
function content(){updateText(d)}
const isGif=s=>s?.startsWith('data:image/gif')
id('controls').insertAdjacentHTML('beforebegin','<div id="giftools"><button id="editgif">Редактор GIF</button><button id="single">↓ GIF</button><button id="restore">Исходник</button></div>')
id('editgif').onclick=()=>{
 const i=part
 if(!isGif(d.images[i])){id('file').click();return}
 try{edit(d.images[i],url=>{
 d.original??=[null,null];d.original[i]??=d.images[i]
 d.images[i]=frames[i].firstChild.src=url;select(i)
 })}catch(e){toast(e.message)}
}
id('restore').onclick=()=>{d.images[part]=frames[part].firstChild.src=d.original[part];d.original[part]=null;select(part)}
function select(i){
 id('giftools').hidden=!isGif(d.images[i])
 id('restore').hidden=!d.original?.[i]
 part=i;tabs('parts',i)
 for(const k of ['x','y','z'])id(k).value=d.crop[i][k]
 palette()
}
const ownerDefaults=[true,false,true,true,false,true,false,true,true,false]
for(const key of ['owner','sampleTheme'])id(key).onchange=()=>{
 d.views??={}
 d.views[key+(d.site*2+d.phone)]=id(key).checked
 render()
}
function render(){
 tabs('sites',d.site);tabs('devices',d.phone)
 card.className=sites[d.site]+(d.phone?' phone':'')
 frames[0].style.aspectRatio=[680/240,2.5,16/9,2,16/9][d.site]
 const presets=[[680,240],[1200,480],[1920,1080],null,[2560,1440]]
 const size=presets[d.site]
 id('preset').hidden=!size
 if(size){
 id('preset').textContent='Баннер '+size.join(' × ')+'   ·   '+(d.bw===size[0]?'Выбрано':'Применить размер')
 id('preset').onclick=()=>{d.bw=size[0];render()}
 }
 id('parts').children[0].disabled=d.site===3
 if(d.site===3)part=1
 $('footer').textContent=['Discord · Баннер профиля Nitro · до 10 МБ','Twitch · Шапка канала вне эфира','Steam · Имитация фона из инвентаря','Telegram · Цвет профиля вместо отдельного баннера','YouTube · Центральная часть баннера 16:9 · Для загрузки используй PNG'][d.site]


 for(const k of ['name','bio','bw','aw','username'])id(k).value=d[k]??''
 id('username').parentElement.hidden=[1,2].includes(d.site)
 const view=d.site*2+Number(d.phone)
 id('owner').parentElement.hidden=![0,2,3,4,5,7,8].includes(view)
 id('sampleTheme').parentElement.hidden=![4,5,7].includes(view)
 id('owner').checked=!id('owner').parentElement.hidden&&(d.views?.['owner'+view]??ownerDefaults[view])
 id('sampleTheme').checked=!id('sampleTheme').parentElement.hidden&&(d.views?.['sampleTheme'+view]??false)
 id('viewOptions').hidden=id('owner').parentElement.hidden&&id('sampleTheme').parentElement.hidden
 profile(d.site,d.phone,id('owner').checked,id('sampleTheme').checked);brand(d.site,d.phone);content();color(d.color);layout();select(part)
}
for(const [k,title] of [['z','Масштаб'],['x','По горизонтали'],['y','По вертикали']]){
 const l=document.createElement('label');l.textContent=title
 const input=document.createElement('input')
 Object.assign(input,{id:k,type:'range',min:k==='z'?1:0,max:k==='z'?5:100,step:0.01})
 input.oninput=()=>{d.crop[part][k]=+input.value;layout()}
 l.append(input);id('controls').append(l)
}
sites.forEach((s,i)=>{const b=document.createElement('button');b.textContent=b.title=s;b.onclick=()=>{if(d.site===3)part=0;d.site=i;render()};id('sites').append(b)})
;[...id('devices').children].forEach((b,i)=>b.onclick=()=>{d.phone=i;render()})
frames.forEach((f,i)=>{
 id('parts').children[i].onclick=()=>select(i)
 f.firstChild.onload=()=>{content();layout();if(part===i)palette()}
 let drag
 f.onpointerdown=e=>{select(i);f.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,{...d.crop[i]}]}
 f.onpointermove=e=>{
 if(!drag||!f.hasPointerCapture(e.pointerId))return
 const [x,y,c]=drag
 for(const [k,delta,size] of [['x',e.clientX-x,'clientWidth'],['y',e.clientY-y,'clientHeight']]){
 const diff=f.firstChild[size]-f[size]
 if(diff>0)id(k).value=d.crop[i][k]=Math.min(100,Math.max(0,c[k]-100*delta/(diff*parseFloat(card.style.zoom||1))))
 }layout()
 }
})
function load(){frames.forEach((f,i)=>f.firstChild.src=d.images[i]);render()}
init()
load()
id('reset').onclick=()=>{d.crop[part]=center();select(part);layout()}
for(const k of ['name','bio','username'])id(k).oninput=e=>{d[k]=e.target.value;content()}
for(const k of ['aw','bw'])id(k).onchange=e=>e.target.value=d[k]=Math.max(64,Math.min(4096,Math.round(+e.target.value)))
id('color').oninput=e=>color(e.target.value)
id('hex').onchange=e=>color(/^#[a-f0-9]{6}$/i.test(e.target.value)?e.target.value:d.color)
id('file').onchange=e=>{
 const file=e.target.files[0],i=part;e.target.value=''
 if(!file)return
 if(!/^image\/(gif|png|jpeg|webp)$/.test(file.type))return toast('Выбери PNG, JPEG, GIF или WebP')
 const reader=new FileReader()
 reader.onload=async()=>{
 const im=new Image();im.src=reader.result
 try{await im.decode()}catch{return toast('Не удалось открыть файл')}
 if(d.original)d.original[i]=null;d.images[i]=frames[i].firstChild.src=reader.result;d.crop[i]=center();select(i);layout()
 }
 reader.readAsDataURL(file)
}
id('save').onclick=async()=>{
 try{await set(Date.now(),d);toast('Копия сохранена в галерее')}catch{toast('Библиотека недоступна или заполнена')}
}
id('close').onclick=()=>$('dialog').close()
id('library').onclick=()=>gallery(sites,item=>{d=item;load()}).catch(()=>toast('Галерея недоступна'))
const zipIcon=id('zip').innerHTML;function dimensions(i){
 const width=i?d.aw:d.bw
 return [width,i?width:Math.round(width/[680/240,2.5,16/9,2,16/9][d.site])]
}
function download(blob,name){
 const link=document.createElement('a');link.download=name;link.href=URL.createObjectURL(blob);link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
id('single').onclick=async()=>{
 const i=part,[w,h]=dimensions(i)
 try{
 document.querySelector('main').inert=document.querySelector('header').inert=true
 const bytes=await encode(decode(d.images[i]),w,h,geometry(i,w,h),n=>id('single').textContent=n+'%')
 download(new Blob([bytes],{type:'image/gif'}),i?'avatar.gif':'banner.gif')
 }catch(e){toast(e.message)}
 finally{document.querySelector('main').inert=document.querySelector('header').inert=false;id('single').textContent='↓ GIF'}
}
id('zip').onclick=async()=>{
 try{
 document.querySelector('main').inert=true;document.querySelector('header').inert=true
 const zip=new JSZip(),{images,original,...settings}=d
 zip.file('profile.json',JSON.stringify({...settings,platform:sites[d.site]},null,2))
 for(const [i,f] of frames.entries()){
 const name=i?'avatar':'banner',c=document.createElement('canvas')
 ;[c.width,c.height]=dimensions(i)
 c.getContext('2d').drawImage(f.firstChild,...geometry(i,c.width,c.height))
 zip.file(name+'.png',c.toDataURL().split(',')[1],{base64:true})
 if(isGif(images[i])){
 const film=decode(images[i])
 const gif=await encode(film,c.width,c.height,geometry(i,c.width,c.height),n=>id('zip').textContent='GIF · '+n+'%')
 zip.file(name+'.gif',gif)
 if(original?.[i])zip.file('source/'+name+'.gif',original[i].split(',')[1],{base64:true})
 }
 zip.file('originals/'+name+'.'+images[i].split(';')[0].split('/')[1],images[i].split(',')[1],{base64:true})
 }
 download(await zip.generateAsync({type:'blob'}),'Profile-Studio.zip')
 }catch(e){toast(e.message)}finally{document.querySelector('main').inert=false;document.querySelector('header').inert=false;id('zip').innerHTML=zipIcon}
}
import {readKit} from './archive.js'
id('import').onclick=()=>id('archive').click()
id('archive').onchange=async e=>{
 const file=e.target.files[0];e.target.value=''
 if(!file)return
 try{d=await readKit(file);load();toast('Комплект открыт. Сохрани его в библиотеку.')}
 catch{toast('Нужен ZIP Profile Studio до 100 МБ с исходниками')}
}

import './reference.css'
import './alignment.css'

import './polish.css'
import {brand} from './brand.js'
