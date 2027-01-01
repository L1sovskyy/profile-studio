// Standalone Telegram Android assets, loaded only when network resources are enabled.
const base='https://raw.githubusercontent.com/DrKLO/Telegram/6121048fa20114a8a44534ffad0758a5587be63d/TMessagesProj/src/main/res/'
const resources={
 camera:'filled_profile_photo',pencil:'filled_profile_edit_24',settings:'filled_profile_settings',
 'qr-code':'outline_header_qr_24',phone:'filled_profile_call_24','message-circle':'filled_profile_message_24',
 'ellipsis-vertical':'ic_ab_other.webp','arrow-left':'ic_ab_back.webp',ellipsis:'ic_ab_other.webp'
}
const pool=new Map()
async function read(name){
 const raster=name.endsWith('.webp')
 const url=base+(raster?'drawable-xxhdpi/'+name:'drawable/'+name+'.xml')
 const res=await fetch(url,{referrerPolicy:'no-referrer',signal:AbortSignal.timeout(9000)})
 if(!res.ok)throw Error('Missing icon')
 const c=document.createElement('canvas')
 c.width=c.height=96
 const ctx=c.getContext('2d')
 if(raster){
 const img=await createImageBitmap(await res.blob())
 ctx.drawImage(img,0,0,96,96)
 img.close()
 }else{
 const doc=new DOMParser().parseFromString(await res.text(),'application/xml')
 const attr=(el,n)=>el.getAttributeNS('http://schemas.android.com/apk/res/android',n)
 const root=doc.documentElement
 if(root.localName!=='vector'||!doc.querySelector('path'))throw Error('Invalid vector')
 ctx.scale(96/+attr(root,'viewportWidth'),96/+attr(root,'viewportHeight'))
 for(const path of doc.querySelectorAll('path')){
 ctx.fill(new Path2D(attr(path,'pathData')),attr(path,'fillType')==='evenOdd'?'evenodd':'nonzero')
 }
 }
 return c.toDataURL()
}
export async function androidIcon(key){
 const name=resources[key]
 if(!name)return null
 if(!pool.has(name))pool.set(name,read(name).catch(()=>{pool.delete(name);return null}))
 return pool.get(name)
}
