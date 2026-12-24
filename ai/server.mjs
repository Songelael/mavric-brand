// Private single-use pilot. Run a single Node 24 instance behind HTTPS with a durable data directory and proxy rate limits.
import {createServer} from 'node:http'
import {createHash} from 'node:crypto'
import {openSync,closeSync} from 'node:fs'
import {Readable} from 'node:stream'
import {generate} from './provider.mjs'
const {MAGNIFIC_KEY,APPROVED_CODES,DATA_DIR,PORT}=process.env
const allowed=new Set((APPROVED_CODES||'').split(',').filter(s=>/^[a-f0-9]{64}$/.test(s)))
if(!MAGNIFIC_KEY||!allowed.size||!DATA_DIR)throw Error('Pilot disabled. Configure key, approved SHA-256 code digests and persistent data directory.')
createServer(async(req,res)=>{
 const origin='https://songelael.github.io'
 if(req.headers.origin!==origin||req.url!=='/generate')return res.writeHead(403).end()
 res.setHeader('Access-Control-Allow-Origin',origin)
 res.setHeader('Access-Control-Allow-Headers','Content-Type,Authorization')
 res.setHeader('Access-Control-Allow-Methods','POST')
 res.setHeader('Cache-Control','no-store')
 if(req.method==='OPTIONS')return res.writeHead(204).end()
 if(req.method!=='POST'||req.headers['content-type']!=='application/json')return res.writeHead(400).end()
 const bearer=req.headers.authorization?.match(/^Bearer ([a-zA-Z0-9_-]{24,128})$/)
 if(!bearer)return res.writeHead(401).end()
 const id=createHash('sha256').update(bearer[1]).digest('hex')
 if(!allowed.has(id))return res.writeHead(403).end()
 let prompt
 try{
 let data=''
 req.setEncoding('utf8')
 for await(const chunk of req){data+=chunk;if(data.length>8192)throw Error()}
 prompt=JSON.parse(data).prompt
 if(typeof prompt!=='string'||prompt.trim().length<3||prompt.length>1500)throw Error()
 }catch{return res.writeHead(400).end()}
 // Reserve once even on a timeout since the upstream call may already be billed.
 try{closeSync(openSync(DATA_DIR+'/'+id,'wx',0o600))}catch{return res.writeHead(409).end()}
 try{
 const out=await generate(prompt,MAGNIFIC_KEY)
 res.writeHead(200,{'Content-Type':out.headers.get('content-type'),'X-Content-Type-Options':'nosniff'})
 Readable.fromWeb(out.body).on('error',()=>res.destroy()).pipe(res)
 }catch{res.writeHead(502).end()}
}).listen(Number(PORT||8080),'127.0.0.1')
