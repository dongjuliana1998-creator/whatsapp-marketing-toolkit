'use strict'
const http=require('node:http')
const {createHmac,timingSafeEqual}=require('node:crypto')
const {readFileSync}=require('node:fs')
const {journal}=require('./parser.js')
function servers(secret,token){
  if(!secret || !token || token===secret) throw Error('Set distinct APP_SECRET and VERIFY_TOKEN')
  const log=journal()
  const hook=http.createServer({requestTimeout:15000},async(req,res)=>{
    function end(code,msg=''){res.writeHead(code,{'Content-Type':'text/plain','Cache-Control':'no-store'});res.end(msg)}
    try{
      const url=new URL(req.url,'http://localhost'), q=url.searchParams
      if(url.pathname!='/webhook') return end(404)
      if(req.method==='GET'){
        if(q.get('hub.mode')==='subscribe' && q.get('hub.verify_token')===token && q.get('hub.challenge'))
          return end(200,q.get('hub.challenge'))
        return end(403)
      }
      if(req.method!=='POST')return end(405)
      const sig=req.headers['x-hub-signature-256']||''
      if(!/^sha256=[a-f0-9]{64}$/i.test(sig))return end(401)
      let size=0,chunks=[]
      for await(const b of req){
        size+=b.length
        if(size>1048576)return end(413)
        chunks.push(b)
      }
      const body=Buffer.concat(chunks)
      const mac=createHmac('sha256',secret).update(body).digest()
      if(!timingSafeEqual(mac,Buffer.from(sig.slice(7),'hex')))return end(401)
      const payload=JSON.parse(body)
      if(payload.object!=='whatsapp_business_account')return end(422)
      try{log.ingest(payload)}catch{return end(200,'ignored')}
      end(200,'ok')
    }catch{end(400)}
  })
  const ui=http.createServer((req,res)=>{
    const port=req.socket.localPort
    if(!['localhost:'+port,'127.0.0.1:'+port].includes(req.headers.host)|| req.method!=='GET'){
      res.writeHead(403);return res.end()
    }
    res.setHeader('Cache-Control','no-store')
    res.setHeader('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; base-uri 'none'")
    if(req.url==='/events'){
      res.setHeader('Content-Type','application/json')
      return res.end(JSON.stringify(log.snapshot()))
    }
    const file=req.url==='/'?'/index.html':req.url
    if(!['/index.html','/parser.js','/ui.js','/style.css'].includes(file)){res.writeHead(404);return res.end()}
    res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html; charset=utf-8')
    res.end(readFileSync(__dirname+file))
  })
  return {hook,ui}
}
module.exports=servers
if(require.main===module){
  const {hook,ui}=servers(process.env.APP_SECRET,process.env.VERIFY_TOKEN)
  const host=process.env.CONTAINER==='yes'?'0.0.0.0':'127.0.0.1'
  hook.listen(8787,host)
  ui.listen(8788,host,()=>console.log('Inspector http://127.0.0.1:8788/ | Meta callback :8787/webhook'))
}
