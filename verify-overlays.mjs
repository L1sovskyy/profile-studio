import {chromium} from 'playwright'
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({viewport:{width:1440,height:840}})
await p.goto(new URL('./comparison/index.html',import.meta.url).href)
await p.evaluate(async()=>{
 const items=[];document.querySelector("#blend").value="difference";document.querySelector("#alpha").value=100;document.querySelector("#phase").value="after"
 for(let i=0;i<10;i++){
 document.querySelector('#item').value=i;draw()
 const el=document.querySelector('#box').cloneNode(true)
 items.push(el)
 }
 document.body.replaceChildren(...items)
 document.body.style='display:grid;grid-template-columns:repeat(5,288px);grid-template-rows:420px 420px;margin:0;place-items:center'
 for(const el of items)el.style.zoom=Math.min(284/parseFloat(el.style.width),416/parseFloat(el.style.height))
 await Promise.all([...document.images].map(img=>img.decode().catch(()=>{throw Error(img.src)})))
})
console.log((await p.screenshot({type:'jpeg',quality:80})).toString('base64'))
}finally{await b.close()}
