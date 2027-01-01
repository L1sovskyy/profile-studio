import fs from 'node:fs'
import {chromium} from 'playwright'
const b=await chromium.launch({channel:'msedge'})
try{
const sample=async({name,strings})=>{
 const can=document.createElement('canvas');can.width=900;can.height=64
 const ctx=can.getContext('2d',{willReadFrequently:true})
 const out=[]
 for(const [w,text] of strings){
 const font=w+' 40px "'+name+'"'
 const faces=await document.fonts.load(font,text)
 if(!faces.length)continue
 ctx.font=font
 const width=ctx.measureText(text).width
 ctx.clearRect(0,0,900,64)
 ctx.fillText(text,0,48)
 const data=ctx.getImageData(0,0,900,64).data
 const mask=[]
 for(let y=4;y<64;y+=2)for(let x=0;x<96;x++){
 let v=0
 for(let k=0;k<4;k++)v+=data[(y*900+Math.floor((x+k/4)*width/96))*4+3]
 mask.push(v/1020)
 }
 out.push({text,w,width,mask})
 }
 return out
}
const local=await b.newPage()
const names=['inter','onest','manrope','rubik','nunito-sans','golos-text','geologica','commissioner']
for(const n of names){
 const dir='node_modules/@fontsource-variable/'+n
 const css=fs.readFileSync(dir+'/index.css','utf8').replace(/url\(\.\/(.*?)\)/g,(_,p)=>'url(data:font/woff2;base64,'+fs.readFileSync(dir+'/'+p).toString('base64')+')').replace(/font-family:[^;]+;/g,'font-family:'+n+';')
 await local.addStyleTag({content:css})
}
await Promise.all([['https://discord.com/login','gg sans',[[700,'Luna'],[700,'Profile'],[400,'discord'],[500,'Настройки'],[600,'Общие друзья'],[400,'Обо мне'],[600,'Сообщение'],[700,'Луна'],[400,'0123456789']]],['https://www.twitch.tv/twitch','Roobert',[[700,'Luna'],[700,'Twitch'],[600,'Home'],[600,'Schedule'],[700,'Recent streams'],[600,'Видео'],[700,'Канал'],[600,'0123456789']]]].map(async([url,name,strings])=>{
 const p=await b.newPage()
 await p.goto(url,{waitUntil:'domcontentloaded',timeout:17000})
 await p.waitForTimeout(1700)
 const target=await p.evaluate(sample,{name,strings})
 console.log(name,target.map(t=>t.text))
 if(!target.length)throw Error('Missing reference')
 const stats=[]
 for(const candidate of names){
 const trial=await local.evaluate(sample,{name:candidate,strings})
 let width=0,ink=0
 for(const t of target){
 const q=trial.find(f=>f.text===t.text)
 if(candidate===(name==='gg sans'?'nunito-sans':'onest'))console.log(t.text,((t.width-q.width)/t.text.length/40).toFixed(3));width+=Math.abs(q.width/t.width-1)
 ink+=q.mask.reduce((v,n,i)=>v+Math.abs(t.mask[i]-n),0)/q.mask.length
 }
 stats.push([candidate,...[width,ink,ink+width*.5].map(x=>+(x*100/target.length).toFixed(2))])
 }
 console.log(name,stats.sort((a,b)=>a[3]-b[3]))
}))
}finally{await b.close()}
