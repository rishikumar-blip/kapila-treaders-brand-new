// All artwork uses the same 480 x 320 coordinate space.
const fs=require('fs')
const navy='#06244b',blue='#0ca58d',lime='#71fac2',grey='#bccbd5',white='#fff',ice='#dcece9'
const box=(x,y,w,h,c,r=5)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
const path=(d,c)=>`<path d="${d}" fill="${c}"/>`
const line=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
const spin=(x,y,content,cls='spin')=>`<g transform="translate(${x} ${y})"><g class="${cls}">${content}</g></g>`
const fan=(x,y)=>dot(x,y,55,navy)+dot(x,y,49,'#90aebe')+spin(x,y,repeat(5,i=>`<g transform="rotate(${72*i})">${path('M0 0C-3-18-32-37-7-44C14-49 20-24 0 0',white)}</g>`))+dot(x,y,8,navy)
const unit=box(198,12,254,76,ice,17)+box(208,59,234,22,navy)+line('M211 67H439M211 74H439',grey,3)+box(300,27,48,19,white)+dot(407,37,4,lime)+dot(422,37,4,blue)
const air=repeat(3,i=>`<g transform="translate(${285+i*47} 97)"><g class="air">${line('M0 0v17q0 10 10 10',blue,4)}</g></g>`)
const ac=unit+air+line('M430 87V206H411',grey,8)+box(230,149,197,141,ice,12)+box(243,168,45,99,navy)+box(248,173,35,89,white)+fan(357,218)
const washer=box(226,83,190,208,ice,12)+box(236,94,170,32,white)+box(243,102,46,13,grey)+dot(322,110,12,navy)+dot(322,110,7,grey)+box(351,101,46,18,navy)+dot(387,110,4,lime)+dot(321,206,70,white)+dot(321,206,63,navy)+dot(321,206,53,'#176891')+spin(321,206,repeat(3,i=>`<g transform="rotate(${120*i})">${path('M-39-24Q-18-55 20-42Q34-31 14-18T-39-24',[blue,white,'#93dbef'][i])}${dot(-12,-9,4,white)}</g>`),'drum')+line('M284 184Q291 170 309 167',white,5)
const fridge=box(226,13,166,278,grey,14)+box(226,13,160,91,ice,12)+box(226,110,160,181,ice,10)+box(238,41,7,48,navy)+box(238,126,7,66,navy)+box(297,132,64,68,navy,9)+`<g class="cool">${repeat(3,i=>`<g transform="translate(329 158) rotate(${i*60})">${line('M0 -16V16M-5 -12L0 -7L5 -12M-5 12L0 7L5 12','#85e6ff',2.5)}</g>`)}${line('M310 186h38',lime,4)}</g>`+air.replace('285 97','273 214').replace('332 97','310 214').replace('379 97','347 214')
const oven=box(245,224,177,67,'#c6dbe6')+box(208,214,250,13,navy)+box(224,90,217,124,grey,12)+box(232,98,201,108,navy,8)+box(242,108,134,88,'#145374')+`<g class="lamp">${box(242,108,134,88,'#ffbd44')}${dot(310,120,7,'#fff5c0')}</g>`+path('M271 164H347L335 182H283Z',white)+line('M268 185H351',grey,3)+box(382,112,6,80,white)+box(396,111,29,18,lime)+dot(410,152,10,grey)+dot(410,182,10,white)
const group=(transform,body)=>`<g transform="${transform}">${body}</g>`
const boots='#243b50',steel='#617e95'
const face=box(-21,-142,50,51,'#cf885d',22)+
 path('M-21 -124H8L4 -112H-3V-101Q-21 -102 -21 -124','#283d52')+
 dot(-2,-110,6,'#e69e71')+path('M27 -116L33 -108H26','#cf885d')+
 dot(19,-112,2.4,navy)+line('M15 -117l6 1M18 -101q4 2 8 -1','#59372d',1.8)
function torso(x,y,angle,size=1){
 return group(`translate(${x} ${y}) rotate(${angle}) scale(${size})`,
 box(-13,-105,26,25,'#b86b46')+box(-35,-89,70,103,blue,18)+
 path('M-28 -88H-17V-57H18V-88H28V-20L35 -10V14H-35V-10L-28 -20Z',navy)+
 line('M-12 -47H12M-30 -5L-19 -16',lime,5)+
 face+path('M-26 -121V-132Q-26 -155 -5 -155H9Q29 -155 29 -131H44Q54 -131 54 -121Z',navy)+box(-12,-142,20,5,lime))
}
const leg=(d,x,y,c=navy)=>line(d,c,30)+box(x,y,44,15,boots)
const motion={}
function arm(x,y,ex,ey,hx,hy,angle,key,stroke,seconds){
 const sleeve=line('M'+x+' '+y+'L'+ex+' '+ey,blue,23)
 const forearm=line('M'+ex+' '+ey+'L'+hx+' '+hy,'#d89162',17)
 const hand=dot(hx,hy,11,'#f7ae30')
 if(angle===undefined)return forearm+hand+sleeve
 const wrench=group('translate('+hx+' '+hy+') rotate('+angle+')',
 line('M-6 8L27 -26',steel,8)+path('M16 -20Q8 -36 25 -40L22 -30L31 -26L38 -34Q41 -16 24 -16Z',steel))
 // Keep the wrench jaw on the bolt. Solve both joint angles for each wrist position.
 const rad=Math.PI/180, a=Math.hypot(ex-x,ey-y), b=Math.hypot(hx-ex,hy-ey)
 const dx=28*Math.cos(angle*rad)+30*Math.sin(angle*rad)
 const dy=28*Math.sin(angle*rad)-30*Math.cos(angle*rad)
 const frames={upper:[],lower:[],grip:[]}
 for(let i=0;i<=24;i++){
   const t=stroke*rad*(1-Math.cos(Math.PI*i/24))/2
   const u=hx-x+dx*(1-Math.cos(t))+dy*Math.sin(t)
   const v=hy-y+dy*(1-Math.cos(t))-dx*Math.sin(t)
   const r=Math.hypot(u,v)
   if(r>a+b||r<Math.abs(a-b))throw Error(key+' out of reach')
   const alpha=Math.atan2(v,u)+Math.acos((a*a+r*r-b*b)/(2*a*r))
   const beta=Math.atan2(v-a*Math.sin(alpha),u-a*Math.cos(alpha))
   const upper=alpha-Math.atan2(ey-y,ex-x)
   const lower=beta-Math.atan2(hy-ey,hx-ex)-upper
   for(const [part,value] of Object.entries({upper,lower,grip:t})){
     frames[part].push((i*100/24).toFixed(3)+'%{transform:rotate('+(value/rad).toFixed(3)+'deg)}')
   }
 }
 motion[key]=Object.entries(frames).map(([part,steps])=>
   '@keyframes '+part+'{'+steps.join('')+'} .'+part+'{animation:'+part+' '+seconds+'s linear infinite alternate}'
 ).join('\n')
 const pivot=(name,cx,cy,body)=>'<g class="'+name+'" style="transform-origin:'+cx+'px '+cy+'px">'+body+'</g>'
 return pivot('grip',hx+dx,hy+dy,wrench+hand)+pivot('upper',x,y,pivot('lower',ex,ey,forearm)+sleeve)
}
const ladder=line('M152 142L210 290',steel,9)+
 repeat(5,i=>line('M'+(83-i*10)+' '+(150+i*33)+'h75','#20aa92',8))+
 line('M40 291L90 135H165L115 291','#47c9aa',10)+box(80,130,94,12,steel)
const poses={
 ac:ladder+leg('M109 156L86 185V203',70,199,'#175475')+leg('M137 153L163 157L142 170',125,166)+
 arm(111,96,69,111,89,135)+torso(123,151,6,.82)+arm(148,95,187,95,202,67,-8,'ac',23,1.1),
 washer:leg('M146 243L190 219L201 279',187,278,'#185577')+
 leg('M121 242L137 278H72',53,267)+arm(176,192,206,203,247,181)+
 torso(128,244,21,.96)+arm(134,180,179,244,224,236,8,'washer',-22,1.35),
 fridge:leg('M118 198L92 280',76,279)+leg('M150 198L169 280',153,279)+
 arm(155,126,198,115,240,79)+torso(134,194,-3)+arm(110,123,159,177,208,154,12,'fridge',24,1.55),
 oven:leg('M88 201L54 278',39,279,'#165275')+leg('M116 206L150 233L150 279',135,279)+
 arm(168,167,200,200,233,210)+torso(104,199,43)+arm(134,132,164,177,204,144,4,'oven',-19,0.95)
}
const toolbox=box(15,0,35,20,navy)+box(20,5,25,10,white)+box(0,12,66,32,navy)+box(0,10,66,14,'#ffb832')+box(28,19,10,10,grey)
const room=box(14,12,452,278,'#dff1fb',30)+box(34,36,126,120,white,9)+
 box(42,44,110,104,'#c2e6fc')+line('M97 44v104M42 96h110',white,6)+
 line('M20 269H458','#c6e3f5',5)
const props={
 ac:group('translate(255 254)',toolbox),
 washer:box(278,67,110,16,'#89c5d1')+box(285,51,102,16,white)+box(280,35,110,16,'#ffbc49'),
 fridge:group('translate(192 255)',toolbox),
 oven:group('translate(330 46)',toolbox)
}
for(const [key,device] of Object.entries({ac,washer,fridge,oven})){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320">
 <style>
 @keyframes turn{to{transform:rotate(360deg)}}
 @keyframes glow{0%,25%,100%{opacity:.1}40%,80%{opacity:1}}
 @keyframes flow{from{opacity:0;transform:translateY(-6px)}45%{opacity:.85}to{opacity:0;transform:translateY(10px)}}
 
 @media(prefers-reduced-motion:no-preference){
 .spin{animation:turn 2s linear infinite}.drum{animation:turn 4s linear infinite}
 .lamp,.cool{animation:glow 4s ease infinite}.air{animation:flow 2s ease infinite}${motion[key]}}
 </style>
 <ellipse cx="253" cy="293" rx="211" ry="9" fill="#cee2f0"/>
 ${device}${poses[key]}</svg>`
 fs.writeFileSync('images/'+key+'.svg',svg)
 fs.writeFileSync('images/visit-'+key+'.svg',svg.replace('<ellipse',room+'<ellipse').replace('</svg>',props[key]+'</svg>'))
}



