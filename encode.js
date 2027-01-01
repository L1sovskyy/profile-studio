import {GIFEncoder,quantize,applyPalette} from 'gifenc'
self.onmessage=({data:{frames,repeat,width,height,rect,w,h}})=>{
 try{
 const enc=GIFEncoder()
 const source=new OffscreenCanvas(w,h),dest=new OffscreenCanvas(width,height)
 const ctx=dest.getContext('2d',{willReadFrequently:true})
 for(const [i,frame] of frames.entries()){
 source.getContext('2d').putImageData(frame.image,0,0)
 ctx.clearRect(0,0,width,height)
 ctx.drawImage(source,...rect)
 const rgba=ctx.getImageData(0,0,width,height).data
 const palette=quantize(rgba,255)
 const index=applyPalette(rgba,palette)
 palette.unshift([0,0,0])
 for(let n=0;n<index.length;n++)index[n]=rgba[4*n+3]<128?0:index[n]+1
 enc.writeFrame(index,width,height,{palette,delay:frame.delay,transparent:true,transparentIndex:0,dispose:2,repeat})
 self.postMessage(Math.round(100*(i+1)/frames.length))
 }
 enc.finish()
 const bytes=enc.bytes()
 self.postMessage(bytes,[bytes.buffer])
 }catch(e){self.postMessage({error:e.message})}
}
