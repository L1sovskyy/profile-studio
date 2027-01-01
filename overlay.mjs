import fs from 'node:fs'
const refs=JSON.parse(fs.readFileSync('references.json','utf8').replace(/^\uFEFF/,''))
const read=k=>JSON.parse(fs.readFileSync('comparison/'+k+'.json','utf8'))
const before=read('before'),after=fs.existsSync('comparison/after.json')?read('after'):before
fs.writeFileSync('comparison/index.html',`<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Profile Studio · Сверка</title>
<style>body{margin:2vw;background:#13141a;color:#eee;font:15px system-ui}header{display:flex;flex-wrap:wrap;gap:12px;align-items:center}select,button,a,label{background:#292c35;border:none;color:white;padding:10px;border-radius:8px;font:inherit}a{color:#d5b9ff}input{accent-color:#c49cff;vertical-align:middle}#box{position:relative;overflow:hidden;isolation:isolate}#box img{position:absolute;max-width:none}#viewer{overflow:auto}#desc{color:#cbb6ed}small{display:block;color:#aab1c4;max-width:900px;margin-top:18px}button{cursor:pointer}h2{font-size:20px}</style>
<h2>Profile Studio · Наложение</h2><header><select id="item"></select><select id="basis"><option value="ref">Оригинал</option><option value="old">Сравнить версии</option></select><select id="phase"><option value="after">После</option><option value="before">До</option></select><select id="blend"><option value="normal">Наложение</option><option value="difference">Разница</option></select><label>Макет <input type="range" min="0" max="100" value="50" id="alpha"><output id="pct"></output></label><button id="real">Масштаб 1:1</button><a id="link" target="_blank" rel="noreferrer">Снимок ↗</a></header>
<p id="desc"></p><div id="viewer"><div id="box"><img id="ref" referrerpolicy="no-referrer"><img id="mock"></div></div>
<small>«Сравнить версии» совмещает снимки 0.4.5 и 0.4.6 без обращения к эталону. Оригинал загружается с внешнего сайта. Ползунок меняет непрозрачность макета. В режиме «Разница» при 100% одинаковые пиксели чёрные. Сравнение ограничено пересечением видимых областей. На ПК YouTube виден весь баннер. В мобильном примере YouTube верхняя часть отсутствует. Для Steam и мобильного Telegram использована тема со снимка. До — версия 0.4.5, после — 0.4.6. В обеих версиях включены сетевые ресурсы. Числа отражают среднее абсолютное отклонение выбранных координат и размеров в CSS-пикселях при масштабе 1:1. Это не оценка совпадения всех пикселей. Разметка оригиналов ручная. Текст, тема и состояние аккаунта могут отличаться.</small>
<script>
const refs=${JSON.stringify(refs)},before=${JSON.stringify(before)},after=${JSON.stringify(after)}
const $=s=>document.getElementById(s)
let full=false
for(let i=0;i<10;i++)$('item').add(new Option(['Discord','Twitch','Steam','Telegram','YouTube'][i>>1]+(i%2?' · Телефон':' · ПК'),i))
function mix(){$('mock').style.opacity=$('alpha').value/100;$('mock').style.mixBlendMode=$('blend').value;$('pct').value=$('alpha').value+'%'}
function draw(){
 const i=+$('item').value,d=after[i],phase=$('phase').value
 const old=$('basis').value==='old';const h=old?Math.min(before[i].height,d.height):Math.min((phase==='before'?before[i]:d).height-d.top,d.h*d.scale)
 const z=full?1:Math.min(1,$('viewer').clientWidth/d.width,Math.max(350,innerHeight-245)/h)
 $('box').style.cssText='width:'+d.width+'px;height:'+h+'px;zoom:'+z
 $('ref').style.cssText='width:'+d.vw*d.scale+'px;left:'+(-d.x*d.scale)+'px;top:'+(-d.y*d.scale)+'px'
 $('mock').style.top=-d.top+'px';$('mock').style.left='0px'
 $('mock').src=phase+i+'.png'
 $('desc').textContent='Среднее отклонение ориентиров до и после правок   '+before[i].mae+' → '+d.mae+' px'
 $('ref').onerror=()=>{$('desc').textContent='Оригинал недоступен. Проверь подключение или ссылку.'}
 if(old){$('ref').style.cssText='width:'+d.width+'px;left:0;top:0';$('mock').style.top='0';$('ref').src='before'+i+'.png'}
 else if($('ref').src!==refs[i][0])$('ref').src=refs[i][0]
 $('link').href=refs[i][0];mix()
}
$('basis').onchange=()=>{$('phase').disabled=$('basis').value==='old';$('phase').value='after';draw()}
$('item').onchange=$('phase').onchange=window.onresize=draw
$('alpha').oninput=mix;$('blend').onchange=()=>{$('alpha').value=$('blend').value==='normal'?50:100;mix()}
$('real').onclick=()=>{full=!full;$('real').textContent=full?'Вписать':'Масштаб 1:1';draw()}
draw()</script></html>`)
