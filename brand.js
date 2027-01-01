import {androidIcon} from './android-icons.js'
import {siYoutubeshorts} from 'simple-icons'
import {get,set,del,createStore} from 'idb-keyval'
import '@fontsource-variable/open-sans/index.css'
import search from '@material-design-icons/svg/outlined/search.svg?raw'
import cast from '@material-design-icons/svg/outlined/cast.svg?raw'
import home from '@material-design-icons/svg/filled/home.svg?raw'
import subscriptions from '@material-design-icons/svg/outlined/subscriptions.svg?raw'
import more from '@material-design-icons/svg/filled/more_vert.svg?raw'
import back from '@material-design-icons/svg/outlined/arrow_back.svg?raw'
import add from '@material-design-icons/svg/outlined/add.svg?raw'
import next from '@material-design-icons/svg/outlined/chevron_right.svg?raw'
import './brand.css'
const google={clapperboard:siYoutubeshorts.svg,search,cast,home,'square-play':subscriptions,'ellipsis-vertical':more,'arrow-left':back,plus:add,'chevron-right':next}
const tg={phone:'top_bar_call',x:'info/info_close',info:'info/info_information',bell:'info/info_notifications',images:'info/info_media_photo','file-text':'info/info_media_file',link:'info/info_media_link',users:'info/info_common_groups','ellipsis-vertical':'profile/profile_more',pencil:'info/info_edit',settings:'settings/settings','qr-code':'menu/qr_code'}
const root='https://raw.githubusercontent.com/telegramdesktop/tdesktop/14326b8001b151a25c039e74d2c7459047642f12/Telegram/Resources/icons/'
const yt='https://fonts.gstatic.com/s/youtubesans/v32/Qw3hZQNGEDjaO2m6tqIqX5E-AVS5_rSejo46_PCTRspJ0OosolrBEJL3HMXfxQASluL2m_dA4F'
const steam='https://community.fastly.steamstatic.com/public/shared/fonts/MotivaSans-'
const fonts=['gg sans','Roobert','Motiva Sans','Open Sans Variable','YouTube Sans']
const substitutes=['Nunito Sans','Onest','Roboto','Open Sans','Roboto']
const remotes={2:['Thin','Light','Regular','Medium','Bold'].map((name,i)=>[steam+name+'.ttf?v=4.015',[200,300,400,500,700][i]]),4:[[yt+'GwBpSD.woff2',700,'U+0000-00FF,U+2000-206F'],[yt+'GwApSDgGc.woff2',700,'U+0400-052F']]}
const panel=document.createElement('details')
panel.id='brand'
panel.innerHTML=`<summary>Шрифты и значки</summary><div id="brandStatus"></div><label class="online"><input type="checkbox" id="webFonts"> Ресурсы из сети</label><small>Шрифты с серверов Steam и Google, иконки Telegram с GitHub. Изображения профиля никуда не отправляются.</small><label id="localLabel">Шрифты с диска<input type="file" accept=".ttf,.woff2,.otf,.woff" id="customFont" multiple></label><label id="weightLabel">Насыщенность<select id="weight"><option value="400">400 · Regular</option><option value="500">500 · Medium</option><option value="600">600 · Semibold</option><option value="700">700 · Bold</option><option value="100 900">Переменная</option></select></label><button id="forgetFont">Сбросить файлы шрифта</button><small id="brandError"></small>`
document.querySelector('aside').append(panel)
const $=s=>panel.querySelector(s)
const db=createStore('profile-studio-fonts','fonts')
const card=document.querySelector('article')
const network=$('#webFonts')
try{network.checked=localStorage.getItem('brand-network')==='on'}catch{}
let token=0,current=0,phone=false,active=[]
const pool=new Map()
function loadFace(family,src,weight,range){
 const face=new FontFace(family,src,{weight:String(weight),...(range?{unicodeRange:range}:{})})
 return face.load()
}
async function icons(site,version){
 let n=0
 const svgs=[...card.querySelectorAll('svg[data-lucide]')]
 const local=localIcons(site,phone,svgs)
 await Promise.all(svgs.map(async svg=>{
 const k=svg.dataset.lucide
 if(drawGlyph(svg,site,k)){n++;return}
 if(site===3&&network.checked&&phone){
 const src=await androidIcon(k)
 if(src&&version===token){
 svg.style.setProperty('--glyph','url("'+src+'")')
 svg.classList.add('tgAsset','androidAsset')
 n++
 }
 return
 }
 if(site===4&&google[k]){
 const node=new DOMParser().parseFromString(google[k],'image/svg+xml').documentElement
 svg.replaceChildren(...node.children);svg.classList.add('googleAsset');n++
 }else if(site===3&&network.checked&&tg[k]){
 const url=root+tg[k]+'@2x.png'
 const im=new Image();im.crossOrigin='anonymous';im.referrerPolicy='no-referrer';im.src=url
 try{await im.decode()}catch{return}
 if(version!==token)return
 const c=document.createElement('canvas');c.width=im.width;c.height=im.height
 const ctx=c.getContext('2d');ctx.drawImage(im,0,0)
 const pixels=ctx.getImageData(0,0,c.width,c.height)
 const rgba=pixels.data
 let opaque=true
 for(let j=3;j<rgba.length;j+=4)if(rgba[j]!==255){opaque=false;break}
 if(opaque){
 const background=rgba[0]
 for(let j=0;j<rgba.length;j+=4)rgba[j+3]=Math.abs(rgba[j]-background)
 ctx.putImageData(pixels,0,0)
 }
 svg.style.setProperty('--glyph','url("'+c.toDataURL()+'")')
 svg.classList.add('tgAsset');n++
 }
 }))
 await local
 return n
}
export function brand(site,m){
 current=site;phone=m
 const version=++token
 for(const f of active)document.fonts.delete(f)
 active=[]
 const family=fonts[site],remote=network.checked&&remotes[site]
 const target=site===3&&m?'Roboto Variable':family
 $('#brandStatus').textContent='Проверяю '+target+'…'
 $('#brandError').textContent=''
 $('#localLabel').hidden=$('#weightLabel').hidden=site===3
 card.style.removeProperty('--custom')
 card.classList.remove('hasBrand')
 card.dataset.ready='loading'
 const pending=icons(site,version)
 window.brandReady=(async()=>{
 const stored=await get(site,db).catch(()=>null)||{}
 let loaded=[],description=''
 const alias='StudioFamily'+site
 if(Object.keys(stored).length){
 loaded=await Promise.all(Object.entries(stored).map(([weight,s])=>loadFace(alias,s.bytes,weight)))
 description='Локально · '+Object.values(stored).map(s=>s.name).join(', ')
 }else if(site===3){
 description=m?'Roboto · встроен':'Open Sans · встроен'
 }else{
 const system=await loadFace(alias,'local("'+target+'")',400).catch(()=>null)
 if(system){loaded=[system];description=target+' · в системе'}
 else if(remote){
 if(!pool.has(site))pool.set(site,Promise.all(remote.map(([url,w,r])=>loadFace(alias,'url("'+url+'")',w,r))).catch(()=>{pool.delete(site);return []}))
 loaded=await pool.get(site)
 if(loaded.length)description=target+' · из сети'
 }
 }
 if(version!==token)return
 if(loaded.length){
 active=loaded
 for(const f of loaded)document.fonts.add(f)
 card.style.setProperty('--custom',alias)
 card.classList.add('hasBrand')
 }
 $('#forgetFont').hidden=!Object.keys(stored).length
 const n=await pending
 if(version!==token)return
 const text=description||target+' недоступен · '+substitutes[site]
 $('#brandStatus').textContent=text+(site===2&&loaded.length?' · запасной Arial':site===1?' · основной текст Inter':site===4?' · основной текст Roboto':'')+'\n'+(site<3?'Векторные значки Profile Studio · '+n:n?(site===3?(m?'Telegram Android':'Telegram Desktop'):(m?'Google Material и Shorts (Simple Icons)':'Google Material'))+' · '+n+' значков. Остальные — Lucide.':'Значки интерфейса · Lucide')
 card.dataset.font=text
 await document.fonts.ready
 })().catch(e=>{$('#brandError').textContent=e.message}).finally(()=>{if(version===token)card.dataset.ready='done'})
}
network.onchange=()=>{
 try{localStorage.setItem('brand-network',network.checked?'on':'off')}catch{}
 for(const svg of card.querySelectorAll('.tgAsset'))svg.classList.remove('tgAsset','androidAsset')
 brand(current,phone)
}
$('#customFont').onchange=async e=>{
 const chosen=Array.from(e.target.files),site=current
 e.target.value=''
 if(!chosen.length)return
 try{
 const files=await get(site,db)||{}
 const added=new Set()
 for(const file of chosen){
 if(file.size>20000000)throw Error()
 const weights={thin:100,extralight:200,light:300,regular:400,normal:400,medium:500,semibold:600,demibold:600,bold:700,extrabold:800,black:900,variable:'100 900',wght:'100 900'}
 const name=file.name.toLowerCase().replace(/[-_ ]/g,'')
 const tag=name.match(/extralight|extrabold|semibold|demibold|variable|wght|thin|light|regular|normal|medium|bold|black|[1-9]00/)?.[0]
 const weight=chosen.length===1?$('#weight').value:String(weights[tag]||tag||'')
 if(!weight||added.has(weight)||/italic|oblique/.test(name)||chosen.length>1&&weight==='100 900')throw Error('weights')
 added.add(weight)
 const bytes=await file.arrayBuffer()
 await loadFace('TestFamily',bytes,weight)
 if(weight==='100 900')for(const k of Object.keys(files))delete files[k]
 else delete files['100 900']
 files[weight]={bytes,name:file.name}
 }
 await set(site,files,db)
 brand(current,phone)
 }catch(e){$('#brandError').textContent=e.message==='weights'?'Выбери прямые начертания с разной насыщенностью в названиях. Переменный шрифт добавляй отдельно.':'Не удалось добавить шрифт. Проверь формат и размер до 20 МБ.'}
}
$('#forgetFont').onclick=async()=>{await del(current,db);brand(current,phone)}

import notices from './font-notices.txt?raw'
const legal=document.createElement('details')
legal.innerHTML='<summary>Лицензии шрифтов и значков</summary><pre style="white-space:pre-wrap;max-height:200px;overflow:auto"></pre>'
legal.querySelector('pre').textContent=notices
panel.append(legal)
import {localIcons} from './local-icons.js'

import '@fontsource-variable/nunito-sans/index.css'
import '@fontsource-variable/onest/index.css'
import './type.css'
import {drawGlyph} from './drawn-icons.js'
