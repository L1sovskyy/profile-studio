import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'msedge'})
try{
 const p=await b.newPage({viewport:{width:1540,height:1000}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await p.goto(new URL('./dist/index.html',import.meta.url).href)
 const found=new Set()
 for(const m of [0,1])for(const i of [0,1,2]){
 await p.locator('#devices button').nth(m).click()
 await p.locator('nav button').nth(i).click()
 for(const owner of [true,false]){
 const control=p.locator('#owner')
 if(await control.isVisible())await control.setChecked(owner)
 await p.evaluate(()=>window.brandReady)
 const all=await p.locator('article svg[data-lucide]').evaluateAll(s=>s.map(x=>[x.dataset.lucide,x.classList.contains('studioGlyph'),x.querySelector('path')?.getTotalLength()]))
 for(const [key,match,len] of all){
 assert.ok(match&&len>0,key)
 found.add(i+'-'+key)
 }
 }
 }
 assert.deepEqual(errors,[])
 console.log('Verified SVG slots by platform',...[0,1,2].map(n=>[...found].filter(k=>k.startsWith(n+'-')).length))
}finally{await b.close()}
