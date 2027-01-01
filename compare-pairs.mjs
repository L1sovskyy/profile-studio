import {chromium} from 'playwright'
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage()
await p.goto(new URL('./comparison/index.html',import.meta.url).href,{waitUntil:'domcontentloaded'})
await p.selectOption('#basis','old')
await p.selectOption('#blend','difference')
for(let i=0;i<10;i++){
 await p.selectOption('#item',String(i))
 await p.evaluate(async i=>{
 const [r,m]=document.images
 await Promise.all([r.decode(),m.decode()])
 if(!r.src.endsWith('before'+i+'.png')||!m.src.endsWith('after'+i+'.png'))throw Error('wrong pair')
 },i)
}
console.log('10 comparison pairs OK')
}finally{await b.close()}
