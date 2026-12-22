const detailURL='route.html'
const data=[
 {name:'River trail',slug:'river',photo:'hero',shot:0,meta:'4.8 km',category:'Easy · 35–45 min',meet:'Canal steps',gain:'18 m',via:'Iron bridge',description:'An easy out-and-back along the canal. Cross at the iron bridge and follow the tree line back to the steps. We regroup on the far bank.',start:[91,272],turn:[472,104],path:'M91 272 Q132 185 246 183 T472 104 L490 135 Q412 225 269 220 T115 290 Z'},
 {name:'Snow line',slug:'snow',photo:'solo',shot:0,meta:'8.2 km',category:'Moderate · 55–70 min',meet:'North gate',gain:'210 m',via:'Pine ridge',description:'A steady climb through the pines, with a pause at the ridge. The return takes the wide switchbacks down to the north gate.',start:[156,302],turn:[336,74],path:'M156 302 L125 239 L213 212 L149 171 L294 137 L252 101 L336 74 L456 135 L374 184 L445 233 L290 258 Z'},
 {name:'Summit loop',slug:'summit',photo:'hero',shot:1,meta:'12.6 km',category:'Hard · 85–105 min',meet:'Upper lodge',gain:'385 m',via:'Lookout',description:'Start gently on the gravel path before the long ascent to the lookout. After a short regroup, the loop winds down to the lodge.',start:[118,275],turn:[409,85],path:'M118 275 L82 166 L200 76 L298 135 L409 85 L492 172 L436 284 L235 308 L187 245 Z'}
]
const $=s=>document.querySelector(s),root=$('#content'),params=new URLSearchParams(location.search)
const id=Math.max(0,data.findIndex(x=>x.slug===params.get('id')))
const current=data[id],page=document.body.dataset.page
const image=(item,cls='')=>'<figure class="shot'+item.shot+' '+cls+'"><img src="assets/'+item.photo+'.jpg" alt="'+item.name+'"></figure>'
const link=item=>detailURL+'?id='+item.slug
function cards(){
 return '<div class="cards">'+data.map(item=>'<a href="'+link(item)+'">'+image(item)+'<small>'+item.category+'</small><div class="row"><h3>'+item.name+'</h3><b>'+item.meta+' ↗</b></div></a>').join('')+'</div>'
}
function hero(){
 let active=0,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches,start
 data.forEach(({name,photo},i)=>{
  $('#belt').insertAdjacentHTML('beforeend','<div class="look"><img draggable="false" src="assets/'+photo+'.jpg" alt=""></div>')
  $('#track').insertAdjacentHTML('beforeend','<button aria-label="'+name+'">0'+(i+1)+'</button>')
  $('#track').children[i].onclick=()=>manual(i)
 })
 function show(i){
  active=(i+3)%3
  const item=data[active]
  $('#current').textContent=item.name+' / '+item.meta+' ↗'
  $('#current').href=link(item)
  data.forEach((_,j)=>{
   const d=(j-active+4)%3-1,el=$('#belt').children[j]
   el.style.transform='translate(-50%,-50%) translate3d('+d*39+'vw,'+(d?-8:0)+'%,'+(d?-320:0)+'px) scale('+(d?.69:1)+') rotateY('+(-d*22)+'deg)'
   el.style.zIndex=d?0:1
   el.classList.toggle('side',!!d)
   $('#track').children[j].setAttribute('aria-current',!d)
  })
 }
 function play(on){playing=on;$('#pause').textContent=on?'Ⅱ':'▶';$('#pause').setAttribute('aria-label',on?'Pause rotation':'Play rotation')}
 function manual(i){play(false);show(i)}
 $('#pause').onclick=()=>play(!playing)
 $('#next').onclick=()=>manual(active+1)
 $('#prev').onclick=()=>manual(active-1)
 $('#belt').onpointerdown=e=>{start=[e.clientX,e.clientY];e.currentTarget.setPointerCapture(e.pointerId)}
 $('#belt').onpointerup=e=>{
  if(!start)return
  const dx=start[0]-e.clientX
  if(Math.abs(dx)>22)manual(active+Math.sign(dx))
  else if(Math.abs(start[1]-e.clientY)<8)location.href=link(data[active])
  start=null
 }
 document.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))manual(active+(e.key==='ArrowLeft'?-1:1))}
 setInterval(()=>{if(playing&&!document.hidden&&scrollY<innerHeight*.12)show(active+1)},5400)
 function approach(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
  const amount=Math.min(1,scrollY/Math.max(1,$('#scroll').offsetHeight-innerHeight))
  $('#belt').style.setProperty('--approach',1+amount*.68)
 }
 addEventListener('scroll',approach,{passive:true})
 approach();show(0);play(playing)
}
if(page==='home'){hero();$('#listing').innerHTML=cards()}
if(page==='home')$('#listing').insertAdjacentHTML('afterend','<p>Our Sunday run started with a simple promise: nobody finishes alone. Pick a loop, meet your pace group at eight and regroup at the finish. New here? Start with the social group.</p>');
if(page==='list')$('#listing').innerHTML=cards()

function map(r){
 const [x,y]=r.start,[a,b]=r.turn
 const river=r.slug==='river'
 const contours=Array.from({length:12},(_,i)=>river?'<path d="M-20 '+(i*51-100)+' l760 -250"/>':'<ellipse cx="318" cy="128" rx="'+(44+i*23)+'" ry="'+(19+i*18)+'" transform="rotate(-27 318 128)"/>').join('')
 return '<div class="map"><svg viewBox="0 0 570 386" role="img" aria-label="'+r.name+' schematic loop from '+r.meet+' via '+r.via+'"><rect width="570" height="386" fill="'+(river?'#e1ecd9':'#e1ebf2')+'"/><g fill="none" stroke="#93aa9c" opacity=".6">'+contours+'</g>'+(river?'<path d="M-30 350 Q130 200 248 201 T625 5" fill="none" stroke="#91c8ef" stroke-width="26"/>':'')+'<path stroke="#fff" stroke-width="15" fill="none" stroke-linejoin="round" d="'+r.path+'"/><path stroke="'+(river?'#176756':'#175387')+'" stroke-width="7" fill="none" stroke-linejoin="round" d="'+r.path+'"/><circle cx="'+x+'" cy="'+y+'" r="12" fill="#f7e154" stroke="#202020" stroke-width="4"/><circle cx="'+a+'" cy="'+b+'" r="8"/><g font-size="17" font-weight="bold"><text x="'+x+'" y="'+(y+40)+'" text-anchor="middle">'+r.meet+'</text><text text-anchor="middle" x="'+a+'" y="'+(b-20)+'">'+r.via+'</text><text x="30" y="38">↑ N</text></g></svg></div>'
}
if(page==='route'){
 const r=current
 document.title=r.name+' — Fieldwork'
 root.innerHTML='<section class="split"><div>'+map(r)+'<p class="note">Loop sketch · Not to scale or for navigation.</p></div><article><a href="routes.html">← All routes</a><h1>'+r.name+'</h1><small>'+r.category+'</small><p>'+r.description+'</p><h3>'+r.meta+' / +'+r.gain+'</h3><p>Sunday · 08:00<br>'+r.meet+'</p><a class="pill" href="join.html?id='+r.slug+'">Join this run ↗</a></article></section><section class="contrast"><small>Other distances</small><div class="row">'+data.filter(item=>item!==r).map(item=>'<a href="'+link(item)+'"><h3>'+item.name+' ↗</h3>'+item.meta+'</a>').join('')+'</div></section>'
}
if(page==='join'){
 root.innerHTML='<section class="split"><article><small>Sunday club / 08:00</small><h1>Run with us.</h1><p>Choose a loop and a pace group. Preview your plan here, without sending your details.</p><form><label>First name<input required maxlength="32" autocomplete="given-name" placeholder="Your name"></label><label>Route<select id="loop">'+data.map((item,i)=>'<option value="'+i+'">'+item.name+' · '+item.meta+'</option>').join('')+'</select></label><label>Pace group<select id="pace"><option>Social</option><option>Steady</option><option>Tempo</option></select></label><button class="pill wide">Preview sign-up →</button></form><div id="plan" hidden><h3></h3><p></p><p class="note">Preview only. No place has been reserved or information sent.</p><button id="edit" class="pill">Edit details</button> <a id="route">View route ↗</a></div></article><div id="sketch"></div></section>'
 const loop=$('#loop'),name=$('input')
 loop.value=id
 loop.onchange=()=>$('#sketch').innerHTML=map(data[loop.value])+'<p class="note">Illustrative route only · Not for navigation.</p>'
 loop.onchange()
 $('form').onsubmit=e=>{
  e.preventDefault()
  if(!name.value.trim()){name.value='';name.reportValidity();return}
  const route=data[loop.value]
  $('#plan h3').textContent=name.value.trim()+' · '+route.name
  $('#plan p').textContent='Sunday at 08:00 · '+route.meet+' · '+route.meta+' · '+$('#pace').value
  $('#route').href=link(route)
  $('form').hidden=true;$('#plan').hidden=false
 }
 $('#edit').onclick=()=>{$('#plan').hidden=true;$('form').hidden=false;name.focus()}
}
