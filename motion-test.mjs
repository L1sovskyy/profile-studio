import {chromium} from 'playwright'
import g from 'gifenc'
import gifuct from 'gifuct-js'
import JSZip from 'jszip'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({viewport:{width:1360,height:910},deviceScaleFactor:0.72})
p.setDefaultTimeout(7000)
p.on('pageerror',console.error)
await p.goto(new URL('./dist/index.html',import.meta.url).href)
for(const [i,t] of (await p.locator('nav button').all()).entries()){
 await t.click()
 await p.fill('#name',['Luna','Aster','Nova','Mira','Selene'][i])
 await p.fill('#color',['#9171d9','#ca6298','#4581ba','#3ba2bc','#ab947c'][i])
 await p.click('#save')
 await p.locator('article').screenshot({path:'site'+i+'.png'})
}
await p.click('#library')
await p.waitForSelector('.entry:nth-child(5)')
await p.click('.entry .actions button:first-child')
await p.click('#stars')
assert.equal(await p.locator('.entry:visible').count(),1)
await p.click('#stars')
await p.locator('#gallery').screenshot({path:'gallery.png'})
await p.click('#close')
await p.click('#parts button:last-child')
const enc=g.GIFEncoder()
for(let n=0;n<3;n++){
 const a=new Uint8Array(10000)
 for(let y=0;y<100;y++)for(let x=0;x<100;x++)a[y*100+x]=Math.hypot(x-25-n*25,y-50)<23?1:0
 enc.writeFrame(a,100,100,{palette:[[32,25,55],[198,158,255]],repeat:0,delay:100+n*100})
}
enc.finish()
const original=Buffer.from(enc.bytes())
await p.setInputFiles('#file',{name:'test.gif',mimeType:'image/gif',buffer:original})
await p.click('#editgif')
await p.click('#reverse')
await p.click('#dup')
await p.click('#undo')
await p.click('#fast')
await p.locator('#motion').screenshot({path:'motion.png'})
await p.click('#apply')
await p.waitForSelector('#restore')
await p.locator('details:has(#aw)').evaluate(el=>el.open=true)
await p.fill('#aw','128')
await p.click('details:has(#aw) > summary')
const download=p.waitForEvent('download')
await p.click('#zip')
const zip=await JSZip.loadAsync(fs.readFileSync(await (await download).path()))
assert.deepEqual(await zip.file('source/avatar.gif').async('nodebuffer'),original)
const parsed=gifuct.parseGIF(await zip.file('avatar.gif').async('arraybuffer'))
const frames=gifuct.decompressFrames(parsed,true)
assert.equal(parsed.lsd.width,128)
assert.deepEqual(frames.map(f=>f.delay),[150,100,50])
assert.ok(frames[0].patch[(64*128+96)*4]>150)
assert.ok(frames[2].patch[(64*128+96)*4]<100)
console.log('GIF frames, colors, delays, resizing and gallery OK')
}finally{await b.close()}
