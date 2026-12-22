'use strict'
const express = require('express')
const helmet = require('helmet')
const { rateLimit } = require('express-rate-limit')
const compression = require('compression')
const { DatabaseSync } = require('node:sqlite')
const { randomUUID } = require('node:crypto')
const path = require('node:path')
const fs = require('node:fs')
const os = require('node:os')

const pages = ['index','services','parts','contact','about','ac','oven','washer','fridge']
const types = ['Air Conditioner','Washing Machine','Refrigerator','Microwave Oven']
function openStore(file) {
  if (!file) {
    const dir = process.env.DATA_DIR || path.join(process.env.LOCALAPPDATA || os.homedir(), 'KapilaTradersData')
    fs.mkdirSync(dir,{recursive:true,mode:0o700})
    file = path.join(dir,'requests.sqlite')
  }
  const db = new DatabaseSync(file)
  db.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=1500; CREATE TABLE IF NOT EXISTS requests (id TEXT PRIMARY KEY, created INTEGER, customer TEXT, phone TEXT, appliance TEXT, area TEXT, issue TEXT); CREATE INDEX IF NOT EXISTS recent ON requests(created)')
  return db
}

function createApp(db) {
  const app = express()
  const insert = db.prepare('INSERT INTO requests VALUES(?,?,?,?,?,?,?)')
  const previous = db.prepare('SELECT id FROM requests WHERE created>=? AND customer=? AND phone=? AND appliance=? AND area=? AND issue=? LIMIT 1')
  app.disable('x-powered-by')
  app.use(helmet({
    contentSecurityPolicy:{directives:{
      'frame-src':["'self'",'https://maps.google.com','https://www.google.com'],
      'frame-ancestors':["'none'"],'form-action':["'self'"],
      'upgrade-insecure-requests':null
    }},
    strictTransportSecurity:process.env.NODE_ENV==='production'?{}:false
  }))
  app.use('/api', (req,res,next)=>{res.set('Cache-Control','no-store');next()})
  app.get('/api/health',(req,res)=>res.json({ok:true,bookings:true}))
  app.post('/api/bookings',
    rateLimit({windowMs:600000,limit:10,standardHeaders:'draft-7',legacyHeaders:false,
      handler:(req,res)=>res.status(429).json({error:'Too many requests. Please wait or call the shop.'})}),
    (req,res,next)=>{
      const origin=req.get('origin')
      const allowed=process.env.PUBLIC_ORIGIN || req.protocol+'://'+req.get('host')
      if ((origin && origin!==allowed) || req.get('sec-fetch-site')==='cross-site')
        return res.status(403).json({error:'Origin not allowed.'})
      if (!req.is('application/json')) return res.status(415).json({error:'JSON required.'})
      next()
    },
    express.json({limit:'8kb',inflate:false}),
    (req,res)=>{
      const body=req.body
      const fields=['customer','phone','appliance','area','issue']
      const invalid=()=>res.status(400).json({error:'Check your details and enter a 10-digit Indian mobile number.'})
      if (!body || Object.keys(body).length!==fields.length ||
          fields.some(k=>typeof body[k]!=='string'||/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u001b]/.test(body[k]))) return invalid()
      const values=fields.map(k=>body[k].trim().replace(/\s+/g,' '))
      const [customer,phone,appliance,area,issue]=values
      if (!customer || customer.length>80 || !area || area.length>100 || !issue || issue.length>600 ||
          !types.includes(appliance) || !/^[6-9]\d{9}$/.test(phone)) return invalid()
      const now=Date.now()
      const existing=previous.get(now-600000,...values)
      if(existing)return res.json({id:existing.id})
      const id=randomUUID()
      insert.run(id,now,...values)
      res.status(201).json({id})
    })
  app.use(compression({threshold:512}))
  for(const file of [...pages.map(p=>p+'.html'),'style.css','app.js','business-config.js']){
    app.get(file==='index.html'?['/', '/index.html']:'/'+file,(req,res)=>
      res.sendFile(path.join(__dirname,file),{maxAge:0}))
  }
  app.use('/images',express.static(path.join(__dirname,'images'),{index:false,redirect:false,maxAge:'1d'}))
  app.use((req,res)=>res.status(404).json({error:'Not found.'}))
  app.use((err,req,res,next)=>{
    if(res.headersSent)return next(err)
    const status=[400,403,404,413,415].includes(err.status)?err.status:500
    res.status(status).json({error:status===500?'Service unavailable. Please use WhatsApp.':'Invalid request.'})
  })
  return app
}
module.exports={createApp,openStore}
if(require.main===module){
  const db=openStore()
  if(process.argv.includes('--list')){
    console.table(db.prepare("SELECT datetime(created/1000,'unixepoch','localtime') AS time, * FROM requests ORDER BY created DESC LIMIT 50").all())
    db.close()
  } else {
    const port=Number(process.env.PORT||3100)
    const host=process.env.HOST||'127.0.0.1'
    const server=createApp(db).listen(port,host,()=>console.log('Kapila Traders http://'+host+':'+port))
    server.requestTimeout=15000
    server.headersTimeout=10000
    for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>server.close(()=>db.close()))
  }
}
