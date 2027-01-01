import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'msedge'})
try{
 const p=await b.newPage()
 p.setDefaultTimeout(5000)
 await p.goto(new URL('./dist/index.html',import.meta.url).href)
 await p.click('nav button:last-child')
 await p.uncheck('#owner')
 assert.equal(await p.textContent('.sub'),'Подписаться')
 await p.click('nav button:nth-child(3)')
 await p.check('#sampleTheme')
 await p.check('#owner')
 await p.click('#save')
 await p.waitForSelector('output')
 const dl=p.waitForEvent('download')
 await p.click('#zip')
 const file=await (await dl).path()
 for(const fromZip of [false,true]){
 await p.reload()
 if(fromZip)await p.setInputFiles('#archive',file)
 else{await p.click('#library');await p.click('.entry button')}
 await p.waitForSelector('article.Steam.owner.sampleTheme')
 assert.ok(await p.isChecked('#sampleTheme'))
 await p.click('nav button:last-child')
 assert.equal(await p.textContent('.sub'),'Подписаться')
 await p.check('#owner')
 assert.equal(await p.locator('.sub').count(),2)
 }
 console.log('Owner and sample theme toggles, library and ZIP OK')
}finally{await b.close()}
