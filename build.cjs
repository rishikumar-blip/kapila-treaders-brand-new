function brandPanel(){
 const names=['Samsung','LG','Blue Star','Hitachi','Carrier']
 const badges=names.map(name=>{
   const message=encodeURIComponent('Hi Kapila Traders, can you check repair or spare part availability for my '+name+' appliance? My model number is ')
   return '<a href="https://wa.me/'+shop.whatsappPhone+'?text='+message+'" aria-label="Ask about '+name+' on WhatsApp">'+name+'<span aria-hidden="true">↗</span></a>'
 }).join('')
 return '<section class="brand-panel wrap"><small>Appliance brands</small><h2>Check your model</h2><p>Choose a brand to ask about repairs or spare parts on WhatsApp. Send your model number or a photo of the label.</p><div class="brand-links">'+badges+'</div><p class="brand-note">Kapila Traders is an independent shop. Brand names identify appliances only and do not imply official approval or affiliation.</p></section>'
}
require('./scenes.cjs')
const fs=require('fs')
global.window={}
require('./business-config.js')
const shop=window.KAPILA_BUSINESS
const template=fs.readFileSync('template.txt','utf8')
const pages={index:'Home',about:'About Us',services:'Services',parts:'Spare Parts',contact:'Contact Us'}
const details=[
 ['ac','Air Conditioner','09','Cooling and airflow','Weak airflow|Warm air from the indoor unit|Water dripping indoors','Tell us whether you have a window or split AC, its capacity and when the cooling changed.','Compressors, coils, fan motors and charging lines'],
 ['washer','Washing Machine','10','Wash and spin cycles','Water left in the drum|Drum stops during spin|Machine won’t fill','Share the brand, load capacity and any error code. Mention whether it’s a front-load, top-load or semi-automatic machine.','Inlet valves, drain pumps and belts'],
 ['fridge','Refrigerator','compressor','Cooling and temperature','Freezer cold but fridge warm|Ice collecting inside|Unusual compressor noise','Tell us the number of doors, model and which compartment has stopped cooling.','Compressors, thermostats and relays'],
 ['oven','Microwave Oven','08','Heating and controls','Turntable stays still|Food stays cold|Buttons stop responding','Share the model and whether it’s a solo, grill or convection oven. Include any message shown on the display.','Turntable motors, couplers and control components']
]
const links=items=>Object.entries(items).map(([key,label])=>'<a href="'+key+'.html">'+label+'</a>').join('')
const serviceLinks=links(Object.fromEntries(details.map(([id,name])=>[id,name+' Repair'])))
const logo=template.match(/<a class="logo".*?<\/a>/)[0].replace('#home','index.html')
const footer=`<footer><div class="wrap">
<div class="callout"><div><small>Service requests</small><h2>Ready to book a repair?</h2></div><button data-book="">Book a Service →</button></div>
<div class="columns"><div>${logo}<p>Appliance repair and spare parts near Metro Pillar 683, Uttam Nagar, New Delhi.</p><a class="chat" href="https://wa.me/919910985547">WhatsApp the shop ↗</a></div>
<div><h3>Quick links</h3>${links(pages)}</div><div><h3>Repair services</h3>${serviceLinks}</div>
<div><h3>Get in touch</h3><a href="${shop.mapUrl}">${shop.address} ↗</a><p>Daily · 10 AM – 9 PM</p><a href="tel:${shop.phoneTel}">${shop.phone}</a><a href="tel:${shop.alternatePhoneTel}">${shop.alternatePhone}</a><a class="shop-email" href="mailto:kapilatraders980@gmail.com">kapilatraders980@gmail.com</a><a href="https://kapilatraders.space/">kapilatraders.space ↗</a></div></div>
<div class="credit">© ${new Date().getFullYear()} Kapila Traders. All rights reserved.<a href="#home">Back to top ↑</a></div></div></footer>`
const [hero,services,about,parts,contact]=template.match(/<section[\s\S]*?<\/section>/g)
const faq=require('./faq.cjs')
const processBlock=`<section class="light"><div class="wrap block"><small>How it works</small><h2>From enquiry to repair</h2><div class="steps"><article><b>01</b><h3>Describe the issue</h3><p>Choose your appliance and share the fault and your locality.</p></article><article><b>02</b><h3>Agree on a time</h3><p>Confirm coverage, the visit fee and a convenient time with our shop.</p></article><article><b>03</b><h3>Review the estimate</h3><p>Discuss the diagnosis and any replacement parts before deciding on the repair.</p></article></div></div></section>`
function page(id,body,title=pages[id],photo='shop'){
 const group=pages[id]?id:'services'
 const nav=links(pages).replace('href="'+group+'.html"','aria-current="page" href="'+group+'.html"')
 const scene=group==="services"?(id==="services"?"ac":id):null
 const gallery=`<section class="visits" aria-label="Appliance repair slideshow"><div class="wrap">
 <div class="visit-copy"><a href="index.html">Home</a> / Services<h1><span>${details[0][1]}</span> Repair</h1>
 </div>
 <div class="visit-art">${details.map(([key,name],i)=>'<a data-name="'+name+'" href="'+key+'.html" '+(i?'hidden':'')+'><img src="images/repair-'+key+'.jpg" alt="Technician servicing the '+name.toLowerCase()+'"><span>'+name+' Repair ↗</span></a>').join('')}</div>
 </div></section>`
 const banner=id==='services'?gallery:id==='index'?'':`<div class="banner ${scene?"illustrated":""}" style="--photo:url(images/${scene?scene+".svg":photo+".jpg"})"><div class="wrap"><a href="index.html">Home</a> / ${pages[id]?'':'<a href="services.html">Services</a> / '}${title}<h1>${title}</h1></div></div>`
 let html=template.replace(/<main>[\s\S]*?<\/footer>/,'<main>'+banner+body+'</main>'+footer)
 .replace(/<nav.*?<\/nav>/,'<nav id="links">'+nav+'</nav>').replaceAll('href="#home"><b>','href="index.html"><b>').replace('#location','contact.html')
 if(id!=='index')html=html.replace(/<title>.*?<\/title>/,'<title>'+title+' | Kapila Traders, Uttam Nagar</title>')
 // Keep each animation's keyframes isolated inside its own shadow root.
 const keys=['index','services'].includes(id)?details.map(row=>row[0]):scene?[scene]:[]
 const artwork=keys.map(key=>{
   const svg=fs.readFileSync('images/'+key+'.svg','utf8').replace('@media(prefers-reduced-motion:no-preference)','@media all')
   return '<template id="scene-'+key+'">'+svg+'</template>'
 }).join('')
 html=html.replace('<script src="business-config.js">',artwork+'<script src="business-config.js">')
 fs.writeFileSync(id+'.html',html)
}
const quick=`<aside class="wrap quick" aria-label="Shop shortcuts">
<a href="services.html"><i data-icon="washer"></i><div>Repair services<span>Explore all appliances</span></div>↗</a>
<a href="parts.html"><i data-icon="parts"></i><div>Spare parts<span>Browse the catalogue</span></div>↗</a>
<a href="contact.html"><i data-icon="pin"></i><div>Find the shop<span>Near Metro Pillar 683</span></div>↗</a></aside>`
page('index',hero+quick+services+brandPanel()+about+parts.replace('</section>','<a class="more" href="parts.html">Explore all spare parts →</a></section>')+faq('index'))
const businessCard=`<section class="wrap block split visiting"><div><small>Kapila Traders</small><h2>Save our visiting card</h2><p>Keep Ankit Gupta’s contact details handy for your next repair or spare part enquiry.</p><a class="btn" href="images/kapila-visiting-card.png?v=3" download="Kapila Traders Visiting Card.png">Download visiting card ↓</a></div><a href="images/kapila-visiting-card.png?v=3" target="_blank" rel="noopener"><img src="images/kapila-visiting-card.png?v=3" alt="Open Ankit Gupta’s Kapila Traders visiting card at full size"></a></section>`
page('about',about+businessCard+brandPanel()+processBlock+contact,'About Kapila Traders','motor')
page('services',services+brandPanel()+processBlock+faq('services'),'Appliance Repair Services','10')
page('parts',parts.replace('<small>Spare parts</small><h2>Check part availability</h2>','<div class="catalog-head"><h2>Find your part</h2><input type="search" id="lookup" aria-label="Search parts" placeholder="Search compressors, belts, motors…"></div>').replace('<div class="grid"',`<div class="filters">${['All','AC','Refrigerator','Washing Machine','Microwave'].map((x,i)=>'<button aria-pressed="'+(!i)+'">'+x+'</button>').join('')}</div><div role="status" id="found"></div><div class="grid"`).replace('</section>','<p class="disclaimer">Images are illustrative. Confirm the exact part and price with the shop before visiting.</p><div class="match"><div><h3>Not sure which part fits?</h3>Send us a photo of the old part and your appliance model number.</div><a class="btn" href="https://wa.me/919910985547?text=Please%20help%20me%20identify%20a%20part">Ask on WhatsApp ↗</a></div></section>')+brandPanel()+faq('parts'),"Appliance Spare Parts","component-ac")
page('contact',contact+`<section class="wrap block"><small>Get in touch</small><h2>How can we help?</h2><div class="actions"><button data-book="">Request a visit</button><a class="btn" href="parts.html">Find parts →</a></div></section>`,'Contact Us','motor')
for(const [id,name,photo,heading,issues,tip,list] of details){
 page(id,`<section class="wrap block split problem"><img class="repair-photo" src="images/repair-${id}.jpg" alt="${name} service"><div><small>Common problems</small><h2>${heading}</h2><ul>${issues.split('|').map(issue=>'<li>'+issue+'</li>').join('')}</ul><p>${tip}</p><button data-book="${name}">Request ${name} Service →</button></div></section><section class="light"><div class="wrap block split"><div><small>Related parts</small><h2>${name} spares</h2><p>${list}. Ask us to check compatibility with your model.</p><a class="btn" href="parts.html?for=${id}#parts">Browse spare parts →</a></div><img class="repair-photo" src="images/component-${id}.jpg" alt="Technician checking ${name} parts"></div></section>`+brandPanel()+faq(id),name+' Repair',photo)
}


