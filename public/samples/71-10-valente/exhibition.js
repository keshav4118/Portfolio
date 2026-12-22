const $=s=>document.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d')
const points=[]
for(let i=0;i<luminance.length;i++){
 const l=luminance.charCodeAt(i)
 if(l>14)points.push([i%400-200,Math.floor(i/400)-135,l/255,Math.random()*6.28])
}
let mode=0,paused=matchMedia('(prefers-reduced-motion:reduce)').matches,time=0,visible=true
function resize(){
 const d=Math.min(devicePixelRatio,2)
 canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d
 ctx.setTransform(d,0,0,d,0,0)
 draw()
}
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
// Per-particle offsets preserve a trail when the pointer moves on.
const ox=new Float32Array(points.length),oy=new Float32Array(points.length)
const heat=new Float32Array(points.length)
let stroke=null,previous=null,settling=false,decay=1
const shades=['#ff7538','#56d4ff','#cd84ff']
function draw(){
 const w=canvas.clientWidth,h=canvas.clientHeight,k=Math.min(w/245,h/(w<800?340:280)),r=Math.min(w,h)*.18
 ctx.clearRect(0,0,w,h)
 ctx.fillStyle='#efece8'
 let i=-1;settling=false
 const tip=stroke,start=previous||tip
 const vx=tip?tip.x-start.x:0,vy=tip?tip.y-start.y:0
 for(const [a,b,l,f] of points){
 i++
 const t=time*.001
 let x=w*.5+(a+(mode===2?35:2)*Math.sin(f+t)*l)*k
 let y=h*(w<800?.445:.56)+(b+Math.sin(f+t*1.8)*(mode===1?13:1))*k
 if(tip&&!reduced.matches){
  const u=Math.max(0,Math.min(1,((x-start.x)*vx+(y-start.y)*vy)/(vx*vx+vy*vy||1)))
  const dx=x-start.x-u*vx,dy=y-start.y-u*vy
  const d2=dx*dx+dy*dy
  if(d2<r*r){
   const power=1-d2/(r*r), angle=Math.atan2(dy,dx)+Math.sin(f)*1.24
   const push=r*power*(1.06+.67*Math.cos(7*f))
   ox[i]=Math.cos(angle)*push;oy[i]=Math.sin(angle)*push;heat[i]=power
  }
 }
 if(heat[i]>.003){
  x+=ox[i];y+=oy[i];settling=true
  ox[i]*=decay;oy[i]*=decay;heat[i]*=decay
 }
 ctx.globalAlpha=Math.min(1,l*1.8)
 const s=k*(.26+l*.89)
 ctx.fillRect(x,y,s,s)
 if(heat[i]>.003){
  ctx.fillStyle=shades[mode]
  ctx.globalAlpha=heat[i]*Math.min(1,l*2)
  ctx.fillRect(x,y,s*1.6,s*1.6)
  ctx.fillStyle='#efece8'
 }
 }
}
const room=!!$('.room')
function choose(i){
 if(room){
  $('#chapter').textContent=['The photograph.','The missing sound.','His gesture.'][i]
  $('#memory').textContent=['In the photograph, my father is about to laugh. I used to hold it close enough to see the little silver grains along his cheek. Touch the portrait. The grains part and gather again.', 'For years I could hear him saying my name. Then one morning I couldn’t. I drew each point down like rain on a window. His face is still there, but I can no longer read his lips.', 'I stopped trying to bring the photograph into focus. I let the light move sideways, following the small turn he made just before he laughed. That was the part I could still see.'][i]
  $('#closing').href='closing.html?study='+i
  $('#next').textContent=i===2?'Epilogue →':'Next →'
  $('#prev').textContent=i===0?'← Gallery':'← Previous'
  document.title=['Still','Drift','Orbit'][i]+' — Valente'
 }
 ox.fill(0);oy.fill(0);heat.fill(0);stroke=previous=null
 mode=i
 $('#verse').textContent=['I knew him by the line of his mouth.','Then I forgot the sound of his voice.','When I closed my eyes, he was there.'][i]
 $('#save').textContent='Save study'
 $('#save').onclick=()=>{
 try{localStorage.setItem('valente-selection','Portrait '+['I','II','III'][mode]);$('#save').textContent='saved for this preview'}catch{$('#save').textContent='Saving unavailable'}
 }
 $('#number').textContent='0'+(i+1)+' / 03 — Studies in light'
 $('#commission').href='commission.html?study='+i
 $('#label').textContent=['I. Still','II. Drift','III. Orbit'][i]
 $('#notes').textContent=['The face holds its shape as light shifts across the surface.','Vertical movement loosens the contours into a field of grain.','The brightest points trace wide horizontal arcs around the face.'][i]
 Array.from($('#states').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 draw()
}
function move(i){
 if(!room){choose((i+3)%3);return}
 location.href=i<0?'gallery.html':i>2?'closing.html?study=2':'room.html?study='+i
}
Array.from($('#states').children).forEach((b,i)=>b.onclick=()=>{move(i);if(!room)$('#top').scrollIntoView()})
$('#prev').onclick=()=>move(mode-1)
document.onkeydown=e=>{
 if(e.key==='ArrowLeft')move(mode-1)
 if(e.key==='ArrowRight')move(mode+1)
}
$('#next').onclick=()=>move(mode+1)
$('#freeze').onclick=()=>{paused=!paused;$('#freeze').textContent=paused?'Play':'Pause'}
$('#freeze').textContent=paused?'Play':'Pause'
function reveal(e){
 if(reduced.matches||paused)return
 stroke={x:e.offsetX,y:e.offsetY}
}
canvas.onpointermove=canvas.onpointerdown=reveal
canvas.onpointerleave=canvas.onpointerup=canvas.onpointercancel=()=>{previous=null}
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(canvas)
let last=0
function tick(now){
 const dt=Math.min(70,now-last)
 if(dt>32){
  if(visible){
   if(!paused)time+=dt
   decay=Math.exp(-dt/180)
   if(!paused||settling||stroke)draw()
   previous=stroke;stroke=null
  }
  last=now
 }
 requestAnimationFrame(tick)
}
let saved=0
try{saved=['Portrait I','Portrait II','Portrait III'].indexOf(localStorage.getItem('valente-selection'))}catch{}
const requested=Number(new URLSearchParams(location.search).get('study')??saved)
onresize=resize;resize();choose([1,2].includes(requested)?requested:0);requestAnimationFrame(tick)
