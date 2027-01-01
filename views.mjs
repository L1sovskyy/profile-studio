import {chromium} from 'playwright'
const b=await chromium.launch({channel:'msedge'})
const p=await b.newPage({viewport:{width:1330,height:870},deviceScaleFactor:0.72})
await p.goto(new URL('./dist/index.html',import.meta.url).href)
await p.waitForSelector('#colors button')
await p.screenshot({path:'preview.png'})
for(const width of [1330,1000,860]){
 await p.setViewportSize({width,height:800})
 await p.fill('#name','Superlongname'.repeat(3))
 for(const mode of await p.locator('#devices button').all()){
 await mode.click()
 for(const btn of await p.locator('nav button').all()){
 await btn.click()
 const o=await p.evaluate(()=>[...document.querySelectorAll('nav,article,.info,.menu,header')].filter(el=>el.scrollWidth>el.clientWidth+1).map(el=>el.className||el.tagName))
 if(o.length)console.log(width,await btn.textContent(),o)
 }
 }
}
await b.close()
