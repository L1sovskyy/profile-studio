import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage()
const c=await p.context().newCDPSession(p)
await c.send('DOM.enable');await c.send('CSS.enable')
await p.goto(new URL('./dist/index.html',import.meta.url).href)
p.setDefaultTimeout(5000);const errors=[]
p.on('pageerror',e=>errors.push(e.message))
const ready=()=>p.evaluate(()=>window.brandReady)
await p.click('#brand > summary')
await p.check('#webFonts')
await p.fill('#name','Luna Луна')
const actual=async selector=>{
 const {root}=await c.send('DOM.getDocument')
 const {nodeId}=await c.send('DOM.querySelector',{nodeId:root.nodeId,selector})
 return (await c.send('CSS.getPlatformFontsForNode',{nodeId})).fonts.map(f=>f.familyName+' '+f.glyphCount)
}
for(const t of await p.locator('nav button').all()){
 await t.click();await ready()
 console.log(await t.textContent(),await actual('article h2'),await actual('article p'),await p.locator('#brandStatus').innerText())
}
await p.uncheck('#webFonts');await ready()
await p.locator('nav button').first().click()
await p.setInputFiles('#customFont','node_modules/@fontsource-variable/open-sans/files/open-sans-latin-wght-normal.woff2')
await p.waitForSelector('article.hasBrand')
await p.reload();await p.waitForSelector('article.hasBrand')
await p.click('#brand > summary')
await p.click('#forgetFont')
await p.waitForSelector('article:not(.hasBrand)')
await p.setInputFiles('#iconFile','logo.svg')
await p.waitForSelector('article .localGlyph')
const bytes=(await import('node:fs')).readFileSync('node_modules/@fontsource-variable/open-sans/files/open-sans-latin-wght-normal.woff2')
await p.setInputFiles('#customFont',['Regular','Bold'].map(weight=>({name:'Test-'+weight+'.woff2',mimeType:'font/woff2',buffer:bytes})))
await p.waitForSelector('article.hasBrand')
await p.reload();await ready()
await p.waitForSelector('article .localGlyph')
assert.match(await p.textContent('#brandStatus'),/Test-Bold/)
await p.click('#brand > summary')
await p.click('#iconReset')
await p.waitForSelector('article .localGlyph',{state:'detached'})
await p.click('#forgetFont')
await p.waitForSelector('article:not(.hasBrand)')
assert.deepEqual(errors,[])
console.log('Local font persistence and reset OK')
}finally{await b.close()}
