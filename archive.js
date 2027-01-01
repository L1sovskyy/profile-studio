import JSZip from 'jszip'
export async function readKit(file){
 if(file.size>100*1024*1024)throw Error()
 const zip=await JSZip.loadAsync(file)
 const data=JSON.parse(await zip.file('profile.json').async('text'))
 const valid=(n,min,max)=>Number.isFinite(n)&&n>=min&&n<=max
 if(!Number.isInteger(data.site)||!valid(data.site,0,4)||![0,1].includes(data.phone)||
 typeof data.name!=='string'||typeof data.bio!=='string'||!/^#[a-f0-9]{6}$/i.test(data.color)||
 ![data.aw,data.bw].every(n=>Number.isInteger(n)&&valid(n,64,4096))||
 !Array.isArray(data.crop)||data.crop.length!==2||!data.crop.every(c=>valid(c.x,0,100)&&valid(c.y,0,100)&&valid(c.z,1,5)))throw Error()
 const images=[]
 for(const key of ['banner','avatar']){
 const entry=zip.file(new RegExp('^originals/'+key+'[.](jpeg|gif|webp|png)$'))[0]
 if(!entry||entry._data.uncompressedSize>80*1024*1024)throw Error()
 const im=new Image()
 im.src='data:image/'+entry.name.split('.').pop()+';base64,'+await entry.async('base64')
 await im.decode()
 images.push(im.src)
 }
 const {site,phone,name,bio,color,aw,bw,crop}=data
 const original=[null,null]
 for(const [i,key] of ['banner','avatar'].entries()){
 const file=zip.file('source/'+key+'.gif')
 if(!file||file._data.uncompressedSize>80000000)continue
 const im=new Image();im.src='data:image/gif;base64,'+await file.async('base64');await im.decode();original[i]=im.src
 }
 const views=Object.fromEntries(Object.entries(data.views||{}).filter(([k,v])=>/^(owner|sampleTheme)[0-9]$/.test(k)&&typeof v==='boolean'))
 return {views,username:typeof data.username==="string"?data.username.slice(0,32):"",original,site,phone,name:name.slice(0,40),bio:bio.slice(0,160),color,aw,bw,crop,images}
}
