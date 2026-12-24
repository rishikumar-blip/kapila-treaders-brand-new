const $ = s => document.querySelector(s)
const shop = window.KAPILA_BUSINESS
if($('#address')){
$('#address').textContent = shop.address
$('#map').href = shop.mapUrl
$('iframe').src = shop.mapEmbedUrl
}
const paths = {
 parts:'M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 4.5l9 5',
 phone:'M3 4Q3 2 8 3L10 8L7 10Q9 15 14 17L17 14L21 16Q23 22 19 21Q4 19 3 4Z',
 pin:'M12 22Q-2 8 7 4Q12 1 17 4Q26 8 12 22ZM15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0',
 clock:'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M12 6v6l4 2',
 ac:'M2 5h20v9H2zM5 14v-3h14v3M8 17l-2 3m6-3v4m4-4 2 3M17 8h2',
 washer:'M4 2h16v20H4zM4 7h16M7 4.5h1M17 14a5 5 0 1 1-10 0a5 5 0 1 1 10 0M7 14q2-2 5 0t5 0',
 fridge:'M5 2h14v19H5zM5 10h14M8 6v2m0 5v3M7 21v1m10-1v1',
 oven:'M1 5h22v14H1zM4 8h11v8H4zM18 9h2m-2 3h2m-2 3h2M5 19v1m14-1v1'
}
const icon = key => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[key]+'"/></svg>'
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.icon))
const services = [
 ['ac','Air Conditioner','Cooling issues, gas refills and servicing'],
 ['washer','Washing Machine','Drainage, spin and water inlet issues'],
 ['fridge','Refrigerator','Cooling, thermostat and compressor issues'],
 ['oven','Microwave Oven','Heating, turntable and power issues']
]
services.forEach(([key,name,desc])=>{
 $('#cards')?.insertAdjacentHTML('beforeend','<a href="'+key+'.html"><img class="repair-art" src="images/'+key+'.svg" alt=""><h3>'+name+'</h3><span>'+desc+'</span><b>View service →</b></a>')
 $('#appliance').add(new Option(name,name))
})
const whatsapp = msg=>'https://wa.me/'+shop.whatsappPhone+'?text='+encodeURIComponent(msg)
const inventory=[
 ['AC compressors','Rotary compressors for split AC units',1],
 ['AC coils','Condenser and evaporator coils',1],
 ['AC fan motors','Indoor blower and outdoor fan motors',1],
 ['Valves & charging lines','Service valves and refrigerant hoses',1],
 ['Voltage stabilizers','Wall-mounted AC stabilizers',1],
 ['Refrigerator compressor','Sealed compressor for fridge cooling',2],
 ['Refrigerator start relay','PTC relay for the compressor',2],
 ['Refrigerator thermostat','Temperature control with capillary sensor',2],
 ['Washing machine drain pump','Pumps water out after a wash',3],
 ['Washing machine inlet valve','Controls water flow into the washer',3],
 ['Washing machine drive belt','Connects the motor to the drum pulley',3],
 ['Microwave glass plate','Glass turntable tray for the oven',4],
 ['Microwave roller ring','Wheeled support under the glass plate',4],
 ['Microwave turntable motor','Drives the rotating tray',4],
 ['Microwave coupler','Connects the motor shaft to the plate',4]
]
inventory.forEach(([name,desc],i)=>{
 if($('#headline')&&![0,5,8,11].includes(i))return
 const url=whatsapp('Hi Kapila Traders, please check price and availability for '+name+'. My appliance model is ')
 $('#products')?.insertAdjacentHTML('beforeend','<a href="'+url+'"><img src="images/part-'+(i+1)+'.jpg" alt=""><h3>'+name+'</h3><span>'+desc+'</span><b>Ask on WhatsApp ↗</b></a>')
})
if($('#lookup')){
 const chosen=new URLSearchParams(location.search).get('for')
 let category=Math.max(0,['all','ac','fridge','washer','oven'].indexOf(chosen))
 document.querySelectorAll('.filters button').forEach((b,i)=>b.setAttribute('aria-pressed',category===i))
 const findParts=()=>{
   const terms=$('#lookup').value.trim().toLowerCase().split(/\s+/)
   let count=0
   document.querySelectorAll('#products a').forEach((a,n)=>{
     const [name,desc,id]=inventory[n]
     const text=(name+' '+desc+' '+['','air conditioner','fridge','washer','oven'][id]).toLowerCase()
     a.hidden=(category!==0&&category!==id)||!terms.every(t=>text.includes(t))
     if(!a.hidden)count++
   })
   $('#found').textContent=count?count+(count===1?' part':' parts'):'No matches. Try another part name or select All.'
 }
 $('#lookup').oninput=findParts
 document.querySelectorAll('.filters button').forEach((btn,i,buttons)=>btn.onclick=()=>{
   category=i
   buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn))
   findParts()
 })
 findParts()
}

if($('#headline')){
 const slides=[
 ['repair-ac',0,'Air conditioner','AC blowing warm air? Ask about cleaning the filters and checking the cooling.'],
 ['repair-washer',1,'Washing machine','Drum not turning? Book a visit to check the drive belt and spin cycle.'],
 ['repair-fridge',2,'Refrigerator','Fridge not cooling? Ask about a compressor and starter relay check.'],
 ['repair-oven',3,'Microwave oven','Turntable stuck? Get the roller ring and drive mechanism checked.'],
 ['component-ac',0,'AC outdoor unit','Hearing a rattle outside? Ask about fan blades, motors and replacement parts.'],
 ['component-washer',1,'Washing machine','Water leaking around the door? Ask about a replacement rubber seal.'],
 ['component-fridge',2,'Refrigerator','Freezer cold but fridge warm? Book an airflow and fan inspection.'],
 ['component-oven',3,'Microwave oven','Door won’t close properly? Ask about a matching latch for your model.']
 ]
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 const photos=slides.map(([file],i)=>{
   const img=new Image()
   img.alt=''
   img.fetchPriority=i?'low':'high'
   img.src='images/'+file+'.jpg'
   $('#photo').append(img)
   return img
 })
 let current=0
 function show(n){
   current=(n+slides.length)%slides.length
   const [,service,name,copy]=slides[current]
   photos.forEach((img,i)=>img.classList.toggle('active',current===i))
   $('#headline').innerHTML=name+'<br><strong>repair & service</strong>'
   $('#intro').textContent=copy
   document.querySelectorAll('.hero [data-book],.mobile-bar button').forEach(b=>b.dataset.book=services[service][1])

   if(!motion.matches)for(const el of [$('#headline'),$('#intro')]){
     el.getAnimations?.().forEach(a=>a.cancel())
     el.animate?.([{opacity:.25,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:520,easing:'ease-out'})
   }
 }
 show(0)
 rotateBanner(()=>show(current+1))
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{ $('nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded','false') }
document.querySelectorAll('[data-book]').forEach(button=>button.onclick=()=>{
 $('#appliance').value=button.dataset.book||$('.problem button')?.dataset.book||services[0][1]
 $('dialog').showModal()
})
const form=$('form')
const save=$('#saveRequest')
const chat=$('#chatRequest')
const receipt=$('#receipt')
const phone=form.elements.phone
let pending=false
if(location.protocol!=='file:'){
 fetch('/api/health',{signal:AbortSignal.timeout(4000)}).then(async response=>{
   if(!response.ok)return
   const status=await response.json()
   if(!status.ok||status.bookings!==true)return
   $('#callback').hidden=save.hidden=false
   phone.required=true
   $('#notice').textContent='Send request saves your details for a callback. Or use WhatsApp directly. The shop will confirm the time.'
   chat.textContent='Use WhatsApp instead ↗'
 }).catch(()=>{})
}
function requestData(){
 const data=Object.fromEntries(new FormData(form))
 data.appliance=$('#appliance').value
 return data
}
chat.onclick=()=>{
 phone.required=false
 const valid=form.reportValidity()
 phone.required=!save.hidden
 if(!valid)return
 const {customer,area,issue,appliance}=requestData()
 location.href=whatsapp('Hi Kapila Traders, I am '+customer+' from '+area+'. I need '+appliance+' service. '+issue+' Please confirm charges and availability.')
}
form.onsubmit=async e=>{
 e.preventDefault()
 if(save.hidden)return chat.click()
 if(pending)return
 const data=requestData()
 pending=save.disabled=chat.disabled=true
 receipt.textContent='Sending your request…'
 try{
   const response=await fetch('/api/bookings',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(10000)})
   const result=await response.json()
   if(!response.ok||!result.id){
     receipt.textContent=result.error||'Please use WhatsApp.'
     return
   }
   form.reset()
   receipt.textContent='Request saved. Reference '+result.id+'. Please wait for the shop to confirm your visit.'
   receipt.scrollIntoView({block:'nearest'})
 }catch{
   receipt.textContent='Could not confirm your request. Please call the shop or use WhatsApp.'
 }finally{
   pending=save.disabled=chat.disabled=false
 }
}
$('dialog').addEventListener('cancel',e=>{if(pending)e.preventDefault()})
$('#closeForm').onclick=()=>{if(!pending)$('dialog').close()}
$('dialog').onclose=()=>{receipt.textContent=''}
if($('.visits')){
 const frames=[...document.querySelectorAll('.visit-art a')]
 let currentVisit=0
 rotateBanner(()=>{
   if($('.visit-art').contains(document.activeElement)&&document.activeElement.matches(':focus-visible'))return
   currentVisit=(currentVisit+1)%frames.length
   frames.forEach((a,i)=>a.hidden=i!==currentVisit)
   const heading=$('.visit-copy h1 span')
   heading.textContent=frames[currentVisit].dataset.name
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)heading.animate?.([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:400,easing:'ease-out'})
 })
}


if($('.hero') && 'IntersectionObserver' in window){
 const bar=$('.mobile-bar')
 const watch=new IntersectionObserver(([entry])=>{
   bar.classList.toggle('offscreen',entry.isIntersecting)
 })
 watch.observe($('.hero .actions'))
}
document.addEventListener('keydown',event=>{
 if(event.key==='Escape' && $('nav').classList.contains('open')){
   $('nav').classList.remove('open')
   $('#menu').setAttribute('aria-expanded','false')
   $('#menu').focus()
 }
})

function rotateBanner(advance){

 setInterval(()=>{
   if(!document.hidden&&!$('dialog').open)advance()
 },3000)
}

// Render moving parts directly in the page, including on phones that freeze SVG images.
function mountTechnicians(){
 const scenes=[...document.querySelectorAll('template[id^="scene-"]')]
 if(!scenes.length||!Element.prototype.attachShadow)return
 const preference=matchMedia('(prefers-reduced-motion: reduce)')
 const hosts=[]
 for(const scene of scenes){
   const key=scene.id.slice(6)
   const card=document.querySelector('#cards a[href="'+key+'.html"] .repair-art')
   const banner=document.querySelector('.illustrated .wrap')
   if(!card&&!banner)continue
   const host=document.createElement('div')
   host.className=card?'repair-art moving-art':'banner-art moving-art'
   host.setAttribute('aria-hidden','true')
   const root=host.attachShadow({mode:'open'})
   root.append(scene.content.cloneNode(true))
   const style=document.createElement('style')
   style.textContent='svg{display:block;width:100%;height:100%}:host(.still) *{animation:none!important}'
   root.append(style)
   if(card)card.replaceWith(host)
   else{banner.style.backgroundImage='none';banner.append(host)}
   hosts.push(host)
 }
 if(!hosts.length)return
 const button=document.createElement('button')
 button.className='motion-choice'
 const target=document.querySelector('#cards')||document.querySelector('.illustrated')
 target.before(button)
 if(target.classList.contains('illustrated'))target.after(button)
 function update(play){
   hosts.forEach(host=>host.classList.toggle('still',!play))
   button.hidden=!preference.matches
   button.textContent=play?'Pause animations':'Play animations'
 }
 function reset(){
   let allowed=false
   try{allowed=sessionStorage.getItem('kt-motion')==='play'}catch{}
   update(!preference.matches||allowed)
 }
 button.onclick=()=>{
   const play=hosts[0].classList.contains('still')
   try{sessionStorage.setItem('kt-motion',play?'play':'pause')}catch{}
   update(play)
 }
 preference.addEventListener?.('change',reset)
 reset()
}
mountTechnicians()
