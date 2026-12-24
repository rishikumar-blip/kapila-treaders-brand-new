const {spawn}=require('child_process'),fs=require('fs')
const dir=fs.mkdtempSync(require('os').tmpdir()+'/kt-edge-')
const edge=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--no-first-run','--user-data-dir='+dir,'--remote-debugging-port=0','about:blank'],{windowsHide:true})
const wait=ms=>new Promise(r=>setTimeout(r,ms))
const {openStore,createApp}=require('./server.cjs')
const db=openStore(':memory:')
const server=createApp(db).listen(0,'127.0.0.1')
async function test(){
 await require('node:events').once(server,'listening')
 const base='http://127.0.0.1:'+server.address().port+'/'
 for(let i=0;i<100&&!fs.existsSync(dir+'/DevToolsActivePort');i++)await wait(100)
 const port=fs.readFileSync(dir+'/DevToolsActivePort','utf8').split('\n')[0].trim()
 const pages=await(await fetch('http://127.0.0.1:'+port+'/json')).json()
 const ws=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl)
 await new Promise(r=>ws.onopen=r)
 let id=0
 function call(method,params={}){return new Promise(r=>{ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id===id)r(m.result)};ws.send(JSON.stringify({id:++id,method,params}))})}

 for(const file of fs.readdirSync('.').filter(f=>f.endsWith('.html'))){
 await call('Page.navigate',{url:base+file})
  for(let n=0;n<80;n++){
 const ready=await call('Runtime.evaluate',{expression:"location.pathname.endsWith('/"+file+"') && document.readyState!=='loading' && typeof document.querySelector('header button').onclick==='function'"})
 if(ready?.result?.value)break
 await wait(100)
 }
 if(['index.html','services.html'].includes(file)){
 const result=await call('Runtime.evaluate',{awaitPromise:true,expression:`new Promise(resolve=>{
 let start
 const node=document.querySelector('#photo,.visit-art')
 let changes=0; const observer=new MutationObserver(()=>{
 if(node.matches('.visit-art')){
 const frame=node.querySelector('a:not([hidden])')
 if(document.querySelector('.visit-copy h1').textContent!==frame.dataset.name+' Repair')return resolve(-1)
 }
 const now=performance.now()
 if(++changes>=(node.matches(".visit-art")?4:2)){observer.disconnect();resolve(Math.round(now-start))}
 else start=now
 })
 observer.observe(node,{attributes:true,subtree:true,attributeFilter:['class','hidden']})
 setTimeout(()=>resolve(-1),15000)
 })`})
 console.log(file,result.result.value,'ms')
 if(Math.abs(result.result.value-3000)>250)process.exitCode=1
 }
 for(let width of [1440,960,390,360]){
 await call('Emulation.setDeviceMetricsOverride',{width,height:850,deviceScaleFactor:1,mobile:false})
 if([1440,390].includes(width)&&['index.html','services.html','ac.html'].includes(file)){
 if(file==='index.html'){
 await call('Runtime.evaluate',{expression:"new Promise(resolve=>{const o=new MutationObserver(()=>{o.disconnect();setTimeout(resolve,820)});o.observe(document.querySelector('#photo'),{attributes:true,subtree:true,attributeFilter:['class']})})",awaitPromise:true})
 }else await wait(800)
 const shot=await call('Page.captureScreenshot',{format:'png',clip:{x:0,y:0,width:width-15,height:850,scale:width===390?.75:.55}})
 fs.writeFileSync(file+width+'.png',Buffer.from(shot.data,'base64'))
 }
 if(file==='parts.html'&&[1440,390].includes(width)){
 await call('Runtime.evaluate',{expression:"document.querySelector('.filters button').click()"})
 await wait(500)
 const shot=await call('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:400,width:width-15,height:1810,scale:0.5}})
 fs.writeFileSync('catalog'+width+'.png',Buffer.from(shot.data,'base64'))
 }
 if(file==='parts.html')await call('Runtime.evaluate',{expression:"document.querySelector('.filters button').click()"})
 const res=await call('Runtime.evaluate',{expression:`(()=>{
 const q=s=>document.querySelector(s)
 if(innerWidth<680){q('#menu').click();if(!q('nav.open'))throw Error('menu');q('#menu').click()}
 if(q('.illustrated')){
 const photos=[...document.querySelectorAll('.repair-photo')]
 if(photos.length!==2||photos.some(img=>!img.naturalWidth)||!q('.banner-art')?.shadowRoot.querySelector('.grip'))throw Error('repair images')
 }
 if(q('.controls,.visit-controls,#dots,#homePlay'))throw Error('controls')
 if(q('#photo')&&!q('#photo img.active').naturalWidth)throw Error('home photo')
 if(q('#lookup')){
 const photos=[...document.querySelectorAll('#products img')]
 if(photos.length!==15||photos.some(i=>!i.naturalWidth))throw Error('images')
 for(const [i,btn] of [...document.querySelectorAll('.filters button')].entries()){
 btn.click()
 if(document.querySelectorAll('#products a:not([hidden])').length!==[15,5,3,3,4][i])throw Error('category')
 }
 q('.filters button').click()
 for(const a of document.querySelectorAll('#products a'))if(!decodeURIComponent(a.href).includes(a.querySelector('h3').textContent))throw Error('WhatsApp')
 q('#lookup').value='belt'
 q('#lookup').oninput()
 if(!q('#products a:not([hidden])').href.includes('Washing'))throw Error('search')
 q('#lookup').value=''
 }
 q('.filters button:last-child')?.click()
 if(q('.filters')&&document.querySelectorAll('#products a:not([hidden])').length!==4)throw Error('filter')
 q('main [data-book]')?.click()
 if(!q('dialog').open)q('footer button').click()
 if(!q('dialog').open||q('form').checkValidity())throw Error('booking')
 q('#closeForm').click()
 if(document.body.scrollWidth>innerWidth)throw Error('overflow')
 return Array.from(document.links,a=>a.getAttribute('href')).filter(h=>h.endsWith('.html'))
})()`,returnByValue:true})
 if(!res.result.value||res.result.value.some(h=>!fs.existsSync(h))){console.log(file,width,res.result.description||'broken link');process.exitCode=1}
 }
 console.log(file,'checked')
 }
 for(const [key,count] of Object.entries({ac:5,washer:3,fridge:3,oven:4})){
 await call('Page.navigate',{url:base+'parts.html'+'?for='+key+'#parts'})
 await wait(600)
 const state=await call('Runtime.evaluate',{expression:"document.querySelectorAll('#products a:not([hidden])').length"})
 if(state.result.value!==count)throw Error('filter '+key)
 }
 console.log('All four repair filters checked')
 const submit=await call('Runtime.evaluate',{expression:`(async()=>{
 const q=s=>document.querySelector(s)
 q('header button').click()
 for(const [name,v] of Object.entries({customer:'Demo',phone:'9000000000',area:'Test',issue:'Test only'}))q('form').elements[name].value=v
 if(q('#saveRequest').hidden)return false
 q('#saveRequest').click()
 for(let i=0;i<50;i++){
 if(q('#receipt').textContent.startsWith('Request saved.'))return true
 await new Promise(r=>setTimeout(r,100))
 }
 return false
 })()`,awaitPromise:true})
 if(!submit.result.value||db.prepare('select count(*) as n from requests').get().n!==1)throw Error('booking submission')
 console.log('Browser booking saved')
 await call('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true})
 for(const [file,mode] of [['index.html','reduce'],['services.html','no-preference']]){
   await call('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:mode}]})
   await call('Page.navigate',{url:base+file})
   await wait(900)
   const r=await call('Runtime.evaluate',{awaitPromise:true,returnByValue:true,expression:`(async()=>{
     const hosts=Array.from(document.querySelectorAll('.moving-art'))
     const slide=()=>document.querySelector('#photo .active,.visit-art a:not([hidden]) img').src
     const start=slide()
     const sample=()=>hosts.map(h=>getComputedStyle(h.shadowRoot.querySelector('.grip')).transform)
     if(matchMedia('(prefers-reduced-motion: reduce)').matches){
       if(!hosts.every(h=>h.classList.contains('still')))throw Error('motion setting')
       document.querySelector('.motion-choice').click()
     }
     const first=sample()
     await new Promise(resolve=>setTimeout(resolve,550))
     const moved=sample().filter((x,i)=>x!==first[i]).length
     await new Promise(resolve=>setTimeout(resolve,2650))
     return {moved,changed:start!==slide()}
   })()`})
   console.log(file,mode,r.result.value||r.result.description)
   if(r.result.value?.moved!==4||!r.result.value?.changed)process.exitCode=1
 }
 ws.close()
}
test().finally(()=>{edge.kill();server.close();db.close()})












