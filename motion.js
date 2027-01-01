import {parseGIF,decompressFrame} from 'gifuct-js'
import Encoder from './encode.js?worker&inline'
export function decode(src){
 const gif=parseGIF(Uint8Array.from(atob(src.split(',')[1]),c=>c.charCodeAt(0)).buffer)
 const {width:w,height:h}=gif.lsd
 const raw=gif.frames.filter(f=>f.image)
 if(!raw.length||raw.length>600||w*h*raw.length>42000000)throw Error('GIF слишком большой. До 600 кадров и 42 Мп суммарно.')
 const stage=new OffscreenCanvas(w,h),ctx=stage.getContext('2d',{willReadFrequently:true})
 const loop=gif.frames.find(f=>f.application?.id?.startsWith('NETSCAPE'))?.application.blocks
 const repeat=loop?loop[1]+256*loop[2]:-1
 const frames=raw.map(r=>{
 const rect=r.image.descriptor
 if(rect.width*rect.height>w*h)throw Error('Некорректный кадр')
 const {patch,dims,delay,disposalType}=decompressFrame(r,gif.gct,true)
 const {left:x,top:y,width:a,height:b}=dims
 const before=disposalType===3?ctx.getImageData(0,0,w,h):null
 const tile=new OffscreenCanvas(a,b)
 tile.getContext('2d').putImageData(new ImageData(patch,a,b),0,0)
 ctx.drawImage(tile,x,y)
 const image=ctx.getImageData(0,0,w,h)
 if(disposalType===2)ctx.clearRect(x,y,a,b)
 if(before)ctx.putImageData(before,0,0)
 return {image,delay:delay||100}
 })
 return {frames,repeat,w,h}
}
export function encode({frames,repeat,w,h},width=w,height=h,rect=[0,0,width,height],progress=()=>{}){
 if(width*height*frames.length>125000000)return Promise.reject(Error('Уменьши размер экспорта GIF до 125 Мп суммарно.'))
 return new Promise((resolve,reject)=>{
 const worker=new Encoder()
 worker.onerror=()=>{worker.terminate();reject(Error('Ошибка обработки GIF'))}
 worker.onmessage=({data})=>{
 if(typeof data==='number')return progress(data)
 worker.terminate()
 if(data.error)reject(Error(data.error))
 else resolve(data)
 }
 worker.postMessage({frames,repeat,width,height,rect,w,h})
 })
}
export function asURL(bytes){
 return new Promise((ok,fail)=>{
 const reader=new FileReader()
 reader.onload=()=>ok(reader.result);reader.onerror=fail
 reader.readAsDataURL(new Blob([bytes],{type:'image/gif'}))
 })
}
