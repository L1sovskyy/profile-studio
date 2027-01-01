import {createStore,get,set,del} from 'idb-keyval'
const db=createStore('profile-studio-local-glyphs','icons')
const box=document.createElement('div')
box.id='localIcons'
box.innerHTML='<label>Значок с диска<select id="iconType"></select></label><small>Для выбранной площадки и устройства. PNG или SVG до 2 МБ с прозрачным фоном.</small><input type="file" id="iconFile" accept=".png,.svg"><button id="iconReset">Вернуть стандартный</button><small id="iconInfo"></small>'
const type=box.querySelector('select'),file=box.querySelector('input'),reset=box.querySelector('button'),info=box.querySelector('#iconInfo')
const names={'gamepad-2':'Игра',pencil:'Карандаш',smile:'Смайлик',users:'Участники',star:'Звезда',camera:'Камера',search:'Поиск',settings:'Настройки',phone:'Телефон','phone-call':'Звонок','arrow-left':'Назад',ellipsis:'Ещё','ellipsis-vertical':'Меню',heart:'Сердце',play:'Воспроизведение',bell:'Уведомления',shield:'Щит',video:'Видео',clapperboard:'Shorts',plus:'Добавить',home:'Главная','qr-code':'QR-код','message-circle':'Чат','user-plus':'Добавить в друзья'}
let context
function key(){return context.prefix+type.value}
function paint(){
 const selected=context.files[type.value]
 reset.hidden=!selected
 info.textContent=selected?'Файл · '+selected.name:''
 for(const svg of context.nodes){
 const image=context.files[svg.dataset.lucide]
 svg.classList.toggle('localGlyph',!!image)
 if(image)svg.style.setProperty('--local-glyph','url("'+image.data+'")')
 else svg.style.removeProperty('--local-glyph')
 }
}
type.onchange=paint
file.onchange=async()=>{
 const src=file.files[0],slot=key(),id=type.value,ctx=context
 file.value=''
 if(!src)return
 const url=URL.createObjectURL(src)
 try{
 if(src.size>2*1024*1024||!['image/png','image/svg+xml'].includes(src.type))throw Error()
 const im=new Image()
 im.src=url
 await im.decode()
 if(!im.naturalWidth||!im.naturalHeight)throw Error()
 const c=document.createElement('canvas');c.width=c.height=160
 const scale=160/Math.max(im.naturalWidth,im.naturalHeight)
 const w=im.naturalWidth*scale,h=im.naturalHeight*scale
 c.getContext('2d').drawImage(im,(160-w)/2,(160-h)/2,w,h)
 const image={name:src.name,data:c.toDataURL()}
 await set(slot,image,db)
 if(ctx===context){ctx.files[id]=image;paint()}
 }catch{info.textContent='Не удалось загрузить значок'}
 finally{URL.revokeObjectURL(url)}
}
reset.onclick=async()=>{
 const id=type.value,ctx=context
 await del(key(),db)
 if(ctx===context){delete ctx.files[id];paint()}
}
export async function localIcons(site,m,nodes){
 if(!box.isConnected)document.querySelector('#brandError').after(box)
 const prefix=site+'-'+Number(m)+'-'
 const ctx=context={prefix,nodes,files:{}}
 const old=type.value
 const keys=[...new Set(nodes.filter(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden').map(el=>el.dataset.lucide))]
 box.hidden=!keys.length
 type.replaceChildren(...keys.map(k=>new Option(names[k]||k,k)))
 if(keys.includes(old))type.value=old
 file.disabled=true;reset.hidden=true;info.textContent=''
 await Promise.all(keys.map(async k=>ctx.files[k]=await get(prefix+k,db).catch(()=>null)))
 if(context===ctx){file.disabled=false;paint()}
}
