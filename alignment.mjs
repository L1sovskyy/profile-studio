import fs from 'node:fs'
import {chromium} from 'playwright'
// Source viewport width, crop x/y/w/h, top of corresponding fragment in the mock, measured landmarks in source coordinates.
const spec=[
 [1400,475,379,218,365,0,{'.avatar':[486,423,58,58],'.art':[475,379,218,76],'h2':[486,490]}],
 [300,0,0,300,286,0,{'.avatar':[9,62,70,70],'.art':[0,0,300,98],'h2':[12,143],'.actionsBar svg':[26,225,37,37]}],
 [800,0,0,800,538,0,{'.avatar':[22,222,28,28],'.art':[0,0,800,209],'.player':[332,63,238,134],'.still':[19,302,149,84]}],
 [300,0,30,300,600,0,{'.avatar':[12,87,67,67],'.art':[0,30,300,69],'h2':[85,106],'.follow':[12,194,276,25]}],
 [650,0,0,650,528,0,{'.avatar':[27,23,108,108],'h2':[159,26],'.badge':[455,56,175,48],'.stats':[454,155,185],'.showcase':[18,155,425]}],
 [300,0,28,300,635,0,{'.avatar':[8,94,83,83],'h2':[106,98],'.levelbox':[7,315,286,59],'.onlineNow':[3,383,294,62],'.stats>div:nth-child(2)':[3,455,144,79]}],
 [400,43,50,314,525,0,{'.avatar':[59,114,64,64],'.tgdata':[43,194,314],'.notifications span':[313,382,26,12],'.tgfiles':[43,452,314]}],
 [700,133,57,433,293,0,{'.avatar':[296,98,107,99],'h2':[133,209],'.actionsBar':[143,283,413,63]}],
 [1200,112,80,1044,670,0,{'.avatar':[134,275,150,150],'.art':[134,95,998,161],'h2':[299,273],'.sub':[299,395,123,34],'.filters span':[134,492,54,30],'.still':[134,537,235,132]}],
 [300,0,0,300,347,150,{'.avatar':[12,9,54,54],'h2':[80,9],'.sub':[12,117,276,29],'.filters span':[12,237,42,24],'.still':[12,273,130,73]}]
]
const dir='comparison'
fs.mkdirSync(dir,{recursive:true})
const phase=process.argv[2]||'after'
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({viewport:{width:1900,height:1300}})
await p.goto(new URL('./dist/index.html',import.meta.url).href)
await p.waitForSelector('#colors button')
await p.locator('#brand > summary').click();await p.locator('#webFonts').check();const result=[]
for(const [i,[vw,x,y,w,h,top,points]] of spec.entries()){
 await p.locator('#devices button').nth(i%2).click()
 await p.locator('nav button').nth(Math.floor(i/2)).click()
 if(phase==='after'&&[4,5,7].includes(i))await p.locator('#sampleTheme').check()
 await p.evaluate(()=>window.brandReady);await p.evaluate(()=>document.fonts.ready);console.log(await p.locator('#brandStatus').textContent())
 const card=p.locator('article'),r=await card.boundingBox()
 const scale=r.width/w
 const errors=[]
 for(const [sel,target] of Object.entries(points)){
 const q=await card.locator(sel).first().boundingBox()
 const actual=[q.x-r.x,q.y-r.y,q.width,q.height]
 const goal=target.map((n,k)=>(n-[x,y,0,0][k])*scale+(k===1?top:0))
 errors.push({sel,delta:goal.map((n,k)=>Math.round(actual[k]-n))})
 }
 const all=errors.flatMap(o=>o.delta)
 const mae=+(all.reduce((a,n)=>a+Math.abs(n),0)/all.length).toFixed(1)
 console.log(i,mae,errors.map(e=>e.sel+':'+e.delta).join(' '))
 await card.screenshot({path:dir+'/'+phase+i+'.png'})
 result.push({width:r.width,height:r.height,vw,x,y,w,h,top,scale,errors,mae})
}
fs.writeFileSync(dir+'/'+phase+'.json',JSON.stringify(result,null,2))
}finally{await b.close()}
