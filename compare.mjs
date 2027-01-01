import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({viewport:{width:1700,height:1200},deviceScaleFactor:1})
const errs=[]
p.on('pageerror',e=>errs.push(e.message))
await p.goto(new URL('./dist/index.html',import.meta.url).href)
await p.waitForSelector('#colors button')
for(const [m,mode] of (await p.locator('#devices button').all()).entries()){
 await mode.click()
 for(const [i,t] of (await p.locator('nav button').all()).entries()){
 await t.click()
 await p.evaluate(()=>document.fonts.ready)
 await p.locator('article').screenshot({path:(m?'phone':'site')+i+'.png'})
 }
}
for(const width of [860,1000,1330]){
 await p.setViewportSize({width,height:800})
 await p.fill('#name','Superlongname'.repeat(3))
 await p.fill('#bio','Длинное описание '.repeat(9))
 for(const mode of await p.locator('#devices button').all()){
 await mode.click()
 for(const btn of await p.locator('nav button').all()){
 await btn.click()
 const o=await p.evaluate(()=>[...document.querySelectorAll('nav,article,.tabs,.identity,.steamwrap,header,#mockArea')].filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.className||el.id||el.tagName))
 if(o.length)console.log(width,await btn.textContent(),o)
 }
 }
}
await p.locator('#devices button').first().click()
for(const site of [1,2,4]){
 await p.locator('nav button').nth(site).click()
 await p.click('#scale')
 assert.equal(await p.locator('#mock').evaluate(el=>el.style.zoom),'1')
 await p.click('#scale')
 await p.locator('#z').evaluate(e=>{e.value=2;e.dispatchEvent(new Event('input'))})
 const rect=await p.locator('.art').boundingBox()
 const before=await p.inputValue('#x')
 const x=rect.x+rect.width/2,y=rect.y+rect.height/2
 await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+24,y);await p.mouse.up()
 assert.notEqual(before,await p.inputValue('#x'))
}
assert.deepEqual(errs,[])
console.log('10 layouts, resize, zoom, drag OK')
}finally{await b.close()}
