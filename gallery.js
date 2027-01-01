import {keys,get,set,del} from 'idb-keyval'
const dialog=document.querySelector('dialog'),list=document.querySelector('#list')
dialog.id='gallery'
list.insertAdjacentHTML('beforebegin','<div class="bar"><input id="query" placeholder="Поиск по имени или площадке"><button id="stars">☆ Избранное</button></div>')
const query=dialog.querySelector('#query'),stars=dialog.querySelector('#stars')
function filter(){
 for(const row of list.children)row.hidden=!row.dataset.title?.includes(query.value.toLowerCase())||stars.classList.contains('on')&&!row.classList.contains('favorite')
}
query.oninput=filter;stars.onclick=()=>{stars.classList.toggle('on');filter()}
function thumb(src,crop,width,height){
 const frame=document.createElement('div'),im=new Image()
 frame.className='thumb';frame.style.aspectRatio=width+'/'+height
 im.onload=()=>{
 const scale=Math.max(width/im.naturalWidth,height/im.naturalHeight)*crop.z
 const a=im.naturalWidth*scale/width,b=im.naturalHeight*scale/height
 Object.assign(im.style,{width:a*100+'%',height:b*100+'%',left:(1-a)*crop.x+'%',top:(1-b)*crop.y+'%'})
 }
 im.src=src;frame.append(im);return frame
}
dialog.onclose=()=>list.replaceChildren()
export async function gallery(sites,open){
 list.replaceChildren();query.value='';stars.classList.remove('on')
 const all=(await keys()).filter(k=>typeof k==='number').reverse()
 dialog.showModal()
 for(const k of all){
 const item=await get(k)
 if(!dialog.open)return
 if(!item)continue
 const row=document.createElement('div')
 row.className='entry';row.classList.toggle('favorite',!!item.star)
 row.dataset.title=(item.name+' '+sites[item.site]).toLowerCase()
 row.innerHTML='<button class="design"><div class="mini"></div><span></span><small></small></button><div class="actions"><button title="Избранное">☆</button><button>Удалить</button></div>'
 const [go,star,remove]=row.querySelectorAll('button')
 const mini=row.querySelector('.mini')
 mini.style.background='linear-gradient(130deg,'+item.color+',#171821)'
 mini.classList.add('sample'+item.site)
 const slot=document.createElement('div')
 slot.append(thumb(item.images[0],item.crop[0],[680,1200,1920,200,2560][item.site],[240,480,1080,100,1440][item.site]))
 mini.append(slot,thumb(item.images[1],item.crop[1],64,64))
 row.querySelector('span').textContent=item.name||'Без имени'
 row.querySelector('small').textContent=sites[item.site]+' · '+new Date(k).toLocaleDateString('ru')+(item.images.some(s=>s.startsWith('data:image/gif'))?' · GIF':'')
 go.onclick=()=>{open(item);dialog.close()}
 star.onclick=async()=>{item.star=!item.star;await set(k,item);row.classList.toggle('favorite',item.star);filter()}
 remove.onclick=async()=>{if(confirm('Удалить копию?')){await del(k);row.remove()}}
 list.append(row)
 }
 filter()
}
