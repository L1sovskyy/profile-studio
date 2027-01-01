import {chromium} from 'playwright'
import {PNG} from 'pngjs'
import fs from 'node:fs'
const refs=JSON.parse(fs.readFileSync('references.json','utf8').replace(/^\uFEFF/,''))
const spec=JSON.parse(fs.readFileSync('comparison/before.json'))
const pts=[[[678,520],[655,640],[550,718]],[[248,176],[45,233]],[[651,260],[305,173]],[[238,321],[250,207],[117,603]],[[391,110],[209,168],[603,98]],[[57,53],[228,218],[280,339],[219,560]],[[95,421],[199,456],[308,386]],[[411,170],[255,323]],[[901,438],[302,408],[247,497],[141,506]],[[268,69],[44,173],[111,245]]]
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({viewport:{width:1600,height:1000}})
await p.setContent('<style>body{margin:0}img{display:block}</style>'+refs.map(([url],i)=>'<img src="'+url+'" width="'+spec[i].vw+'">').join(''))
function sample(im,x,y){
 let pixels=[[],[],[]]
 for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)for(let c=0;c<3;c++)pixels[c].push(im.data[4*((Math.round(y)+j)*im.width+Math.round(x)+k)+c])
 return '#'+pixels.map(arr=>arr.sort((a,b)=>a-b)[12]?.toString(16).padStart(2,'0')).join('')
}
for(const [i,el] of (await p.locator('img').all()).entries()){
 const im=PNG.sync.read(await el.screenshot()),d=spec[i]
 const ours=PNG.sync.read(fs.readFileSync('comparison/'+(process.argv[2]||'before')+i+'.png'))
 console.log(i,pts[i].map(([x,y])=>sample(im,x,y)+'/'+sample(ours,(x-d.x)*d.scale,(y-d.y)*d.scale+d.top)).join(' '))
}
}finally{await b.close()}
