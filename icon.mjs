import {chromium} from 'playwright'
import fs from 'node:fs'
const b=await chromium.launch({channel:'msedge'})
const p=await b.newPage({viewport:{width:256,height:256}})
await p.setContent('<style>body{margin:0}</style>'+fs.readFileSync('logo.svg','utf8'))
const png=await p.screenshot({omitBackground:true})
const head=Buffer.from('00000100010000000000010020000000000016000000','hex')
head.writeUInt32LE(png.length,14)
fs.writeFileSync('logo.ico',Buffer.concat([head,png]))
await b.close()
