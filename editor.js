import {decode,encode,asURL} from './motion.js'
const modal=document.createElement('dialog')
modal.id='motion'
document.body.append(modal)
const $=s=>modal.querySelector(s)
export function edit(src,apply){
 let film=decode(src),pos=0,timer,history=[],redo=[],busy=false
 let {frames,repeat,w,h}=film
 modal.innerHTML=`<div class="bar"><h3>Редактор GIF</h3><span id="summary"></span><button id="cancel">Закрыть</button></div>
 <div class="screen"><canvas></canvas></div>
 <div class="bar"><button id="play">▶ Пуск</button><button id="prev">‹</button><span id="counter"></span><button id="next">›</button>
 <input id="seek" type="range" min="0"><button id="undo">Отменить</button><button id="redo">Вернуть</button></div>
 <div id="strip"></div>
 <div class="bar">Кадр, мс <input id="delay" type="number" step="10" min="10" max="655350">
 <button id="all">Для всех</button><button id="left">←</button><button id="right">→</button><button id="dup">Дублировать</button><button id="drop">Удалить</button><button id="insert">＋ Кадры</button><input id="still" hidden type="file" multiple accept="image/png,image/jpeg,image/webp"></div>
 <div class="bar"><button id="start">Начать здесь</button><button id="end">Закончить здесь</button><button id="reverse">Реверс</button><button id="bounce">Бумеранг</button>
 <button id="slow">×0,5</button><button id="fast">×2</button></div>
 <div class="bar">Повторы <input id="repeat" type="number" min="-1" max="65535"> <small>0 — бесконечно, −1 — один показ</small><button id="apply" class="primary">Применить</button></div><div id="notice"></div>`
 const c=$('canvas');c.width=w;c.height=h
 const stop=()=>{clearTimeout(timer);timer=null;$('#play').textContent='▶ Пуск'}
 const snapshot=()=>({frames:frames.map(f=>({...f})),pos,repeat})
 const clamp=v=>Math.max(10,Math.min(655350,Math.round(v/10)*10))
 function show(){
 c.getContext('2d').putImageData(frames[pos].image,0,0)
 $('#seek').value=pos;$('#delay').value=frames[pos].delay
 $('#counter').textContent=(pos+1)+' / '+frames.length
 $('#strip .on')?.classList.remove('on')
 const btn=$('#strip').children[pos];btn.classList.add('on')
 if(btn.offsetLeft<$('#strip').scrollLeft||btn.offsetLeft+btn.offsetWidth>$('#strip').scrollLeft+$('#strip').clientWidth)$('#strip').scrollLeft=btn.offsetLeft-100
 }
 function refresh(){
 stop();$('#strip').replaceChildren()
 $('#summary').textContent=w+' × '+h+'  ·  '+(frames.reduce((a,f)=>a+f.delay,0)/1000).toFixed(2)+' с'
 $('#repeat').value=repeat;$('#seek').max=frames.length-1
 $('#undo').disabled=!history.length;$('#redo').disabled=!redo.length
 $('#drop').disabled=frames.length===1
 frames.forEach((f,i)=>{
 const b=document.createElement('button'),t=document.createElement('canvas')
 t.width=70;t.height=46
 c.getContext('2d').putImageData(f.image,0,0)
 const scale=Math.min(70/w,46/h)
 t.getContext('2d').drawImage(c,(70-w*scale)/2,(46-h*scale)/2,w*scale,h*scale)
 b.append(t,(i+1)+' · '+f.delay+' мс');b.onclick=()=>jump(i);$('#strip').append(b)
 })
 show()
 }
 const jump=n=>{stop();pos=(n+frames.length)%frames.length;show()}
 const action=(key,fn,event='onclick')=>$('#'+key)[event]=()=>{
 const old=snapshot();fn()
 if(frames.length>600||frames.length*w*h>42000000){
 ;({frames,pos,repeat}=old);$('#notice').textContent='Превышен лимит кадров или пикселей';return
 }
 history.push(old);if(history.length>60)history.shift();redo=[];refresh()
 }
 $('#undo').onclick=()=>{redo.push(snapshot());({frames,pos,repeat}=history.pop());refresh()}
 $('#redo').onclick=()=>{history.push(snapshot());({frames,pos,repeat}=redo.pop());refresh()}
 $('#prev').onclick=()=>jump(pos-1);$('#next').onclick=()=>jump(pos+1)
 $('#seek').oninput=e=>jump(+e.target.value)
 $('#play').onclick=()=>{
 if(timer)return stop()
 let loops=0
 $('#play').textContent='Ⅱ Пауза'
 function tick(){timer=setTimeout(()=>{
 if(pos===frames.length-1&&repeat!==0&&++loops>Math.max(0,repeat))return stop()
 pos=(pos+1)%frames.length;show();tick()
 },frames[pos].delay)}
 tick()
 }
 $('#delay').onfocus=stop
 action('delay',()=>frames[pos].delay=clamp(+$('#delay').value),'onchange')
 action('repeat',()=>repeat=Math.min(65535,Math.max(-1,Math.round(+$('#repeat').value))),'onchange')
 action('all',()=>frames.forEach(f=>f.delay=frames[pos].delay))
 action('dup',()=>{frames.splice(pos+1,0,{...frames[pos]});pos++})
 action('drop',()=>{frames.splice(pos,1);pos=Math.min(pos,frames.length-1)})
 action('start',()=>{frames=frames.slice(pos);pos=0})
 action('end',()=>frames=frames.slice(0,pos+1))
 action('reverse',()=>{frames.reverse();pos=frames.length-1-pos})
 action('bounce',()=>frames.push(...frames.slice(1,-1).reverse().map(f=>({...f}))))
 for(const [k,v] of [['fast',0.5],['slow',2]])action(k,()=>frames.forEach(f=>f.delay=clamp(f.delay*v)))
 for(const [k,v] of [['left',-1],['right',1]])action(k,()=>{const f=frames.splice(pos,1)[0];pos=(pos+v+frames.length+1)%(frames.length+1);frames.splice(pos,0,f)})
 $('#insert').onclick=()=>$('#still').click()
 $('#still').onchange=async e=>{
 const files=Array.from(e.target.files);e.target.value=''
 if(!files.length)return
 if((frames.length+files.length)*w*h>42000000||files.length+frames.length>600){$('#notice').textContent='Слишком много кадров';return}
 busy=true;modal.inert=true;stop()
 try{
 const extra=[]
 for(const file of files){
 const bitmap=await createImageBitmap(file)
 const ctx=new OffscreenCanvas(w,h).getContext('2d')
 const k=Math.min(w/bitmap.width,h/bitmap.height)
 ctx.drawImage(bitmap,(w-bitmap.width*k)/2,(h-bitmap.height*k)/2,bitmap.width*k,bitmap.height*k)
 bitmap.close()
 extra.push({image:ctx.getImageData(0,0,w,h),delay:frames[pos].delay})
 }
 history.push(snapshot());redo=[];frames.splice(pos+1,0,...extra);pos++;refresh()
 }catch{$('#notice').textContent='Не удалось добавить изображение'}
 finally{busy=false;modal.inert=false}
 }
 $('#cancel').onclick=()=>modal.close()
 modal.oncancel=e=>{if(busy)e.preventDefault()}
 modal.onclose=()=>{stop();modal.replaceChildren();modal.onclose=modal.oncancel=null}
 $('#apply').onclick=async()=>{
 stop();busy=true;modal.inert=true
 try{
 const bytes=await encode({frames,repeat,w,h},w,h,undefined,n=>$('#notice').textContent='Сборка GIF · '+n+'%')
 apply(await asURL(bytes));modal.close()
 }catch(e){$('#notice').textContent=e.message}
 finally{busy=false;modal.inert=false}
 }
 modal.showModal();refresh()
}
