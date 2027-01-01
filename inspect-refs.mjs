import {chromium} from 'playwright'
import fs from 'node:fs'
const refs=JSON.parse(fs.readFileSync('references.json','utf8').replace(/^\uFEFF/,''))
const b=await chromium.launch({channel:'msedge'})
const p=await b.newPage({viewport:{width:1600,height:1000}})
const widths=[1400,300,800,300,650,300,400,700,1200,300]
await p.setContent('<style>body{margin:0}img{display:block}</style>'+refs.map(([url],i)=>'<img src="'+url+'" width="'+widths[i]+'">').join(''),{waitUntil:'domcontentloaded'})
await p.waitForFunction(()=>[...document.images].every(x=>x.complete),null,{timeout:8500}).catch(()=>{})
for(const [i,el] of (await p.locator('img').all()).entries()){
 const size=await el.evaluate(e=>[e.naturalWidth,e.naturalHeight,e.width,e.height])
 console.log(JSON.stringify(size))
 if(!size[0])continue
 if(!process.argv.slice(2).includes(String(i)))continue
 console.log((await el.screenshot({type:'jpeg',quality:84})).toString('base64'))
}
await b.close()
