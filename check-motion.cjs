const {spawn}=require('child_process'),fs=require('fs')
const dir=fs.mkdtempSync(require('os').tmpdir()+'/kt-edge-')
const edge=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--no-first-run','--user-data-dir='+dir,'--remote-debugging-port=0','about:blank'],{windowsHide:true})
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function test(){
 for(let i=0;i<100&&!fs.existsSync(dir+'/DevToolsActivePort');i++)await wait(100)
 const port=fs.readFileSync(dir+'/DevToolsActivePort','utf8').split('\n')[0].trim()
 const pages=await(await fetch('http://127.0.0.1:'+port+'/json')).json()
 const ws=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl)
 await new Promise(r=>ws.onopen=r)
 let id=0
 function call(method,params={}){return new Promise(r=>{ws.onmessage=e=>{let m=JSON.parse(e.data);if(m.id===id)r(m.result)};ws.send(JSON.stringify({id:++id,method,params}))})}


 for(const file of ['ac','washer','fridge','oven']){
 await call('Page.navigate',{url:require('url').pathToFileURL(process.cwd()+'/images/'+file+'.svg').href})
 await wait(500)
 const res=await call('Runtime.evaluate',{expression:`(()=>{
 const animations=document.getAnimations()
 const points=[0,.5,1].map(t=>{
 for(const a of animations){a.pause();a.currentTime=t*a.effect.getTiming().duration}
 const point=s=>{const e=document.querySelector(s);return new DOMPoint(+e.getAttribute('cx'),+e.getAttribute('cy')).matrixTransform(e.getCTM())}
 const hand=point('.grip circle'),arm=document.querySelector('.lower path')
 const end=arm.getPointAtLength(arm.getTotalLength()).matrixTransform(arm.getCTM())
 if(Math.hypot(end.x-hand.x,end.y-hand.y)>1)throw Error('joint')
 return Math.round(hand.y)
 })
 return points
 })()`,returnByValue:true})
 console.log(file,res.result.value||res.result.description)
 if(new Set(res.result.value).size<3)process.exitCode=1
 }
 ws.close()
}
test().finally(()=>edge.kill())
