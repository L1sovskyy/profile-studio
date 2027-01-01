import {version as localVersion} from './package.json'
import {createIcons,Monitor,Smartphone,Download,FolderOpen,Save,Upload,Undo2,ImagePlus,Palette,SlidersHorizontal,Copy,MessageCircle,Phone,Video,MoreHorizontal,Heart,UserPlus,Bell,ChevronDown,Check,Plus,Eye,ArrowLeft,Search,Settings} from 'lucide'
import {siDiscord,siTwitch,siSteam,siTelegram,siYoutube} from 'simple-icons'
const brands=[siDiscord,siTwitch,siSteam,siTelegram,siYoutube]
const icon=name=>'<i data-lucide="'+name+'"></i>'
const $=s=>document.querySelector(s)
export function init(){
 $('strong').innerHTML='<img src="'+new URL('./logo.svg',import.meta.url).href+'">Profile Studio'
 $('header strong').insertAdjacentHTML('afterend','<button id="import">Импорт</button><input id="archive" type="file" accept=".zip" hidden>')
 $('#zip').textContent='Экспорт ZIP'
 for(const [s,n] of Object.entries({'#library':'folder-open','#save':'save','#zip':'download','#import':'upload','#devices button':'monitor','#devices button:last-child':'smartphone','#reset':'undo-2','aside h3':'sliders-horizontal','aside h4':'palette'}))$(s).insertAdjacentHTML('afterbegin',icon(n))
 $('.upload').firstChild.textContent='Загрузить фото или GIF'
 $('.upload').insertAdjacentHTML('afterbegin',icon('image-plus'))
 $('nav').insertAdjacentHTML('beforebegin','<div class="caption">Площадка</div>')
 document.querySelectorAll('nav button').forEach((b,i)=>b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="currentColor"><path d="'+brands[i].path+'"/></svg>'))
 $('#devices').insertAdjacentHTML('beforebegin','<div class="viewlabel">'+icon('eye')+'Предпросмотр</div>')



 $('.row').insertAdjacentHTML('beforeend','<button id="copy" title="Копировать HEX">'+icon('copy')+'</button>')
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#hex').value);$('#copy').classList.add('on');setTimeout(()=>$('#copy').classList.remove('on'),900)}catch{$('#hex').select()}}
 createIcons({icons:{Monitor,Smartphone,Download,FolderOpen,Save,Upload,Undo2,ImagePlus,Palette,SlidersHorizontal,Copy,Eye}})
 $('.stage').insertAdjacentHTML('afterend','<div class="status"><span>● &nbsp; Локальный проект</span><span>Profile Studio &nbsp; '+(import.meta.env.VITE_STUDIO_VERSION || localVersion)+'</span></div>')
}
