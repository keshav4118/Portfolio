const data=[
 {name:'Trail jacket',slug:'trail-jacket',price:245,photo:'hero',shot:0,category:'Insulated outer layer · Washed umber',description:'A generous hood, elastic cuffs and room for a layer underneath. Wear it over the easy knit on cold morning starts.'},
 {name:'Cloud puffer',slug:'cloud-puffer',price:160,photo:'team',shot:1,category:'Quilted outer layer · Stone',description:'An oversized collar and a soft quilted body. The relaxed shoulder leaves space for a sweatshirt or a heavy scarf.'},
 {name:'Shell pant',slug:'shell-pant',price:175,photo:'hero',shot:2,category:'Weather shell · Moss',description:'Room at the knee, a tapered ankle and deep side pockets. Pair with the trail jacket for the full winter look.'}
]
data.forEach(item=>item.meta='$'+item.price)
const detailURL='product.html'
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
if(page==='list')$('#listing').innerHTML=cards()

const storage='landslide.bag.v1'
let bag=[]
try{
 const saved=JSON.parse(localStorage.getItem(storage))
 if(Array.isArray(saved))bag=saved.filter(line=>line&&data[line.id]&&['XS','S','M','L','XL'].includes(line.size)&&Number.isInteger(line.qty)&&line.qty>0)
}catch{}
function count(){
 $('#amount').textContent=bag.reduce((sum,line)=>sum+line.qty,0)
}
function save(){
 try{localStorage.setItem(storage,JSON.stringify(bag));count();return true}
 catch{return false}
}
count()
if(page==='product'){
 document.title=current.name+' — Landslide'
 root.innerHTML='<section class="split">'+image(current,'feature')+'<article><a href="shop.html">← All outerwear</a><h1>'+current.name+'</h1><small>'+current.category+'</small><p>'+current.description+'</p><b>'+current.meta+' USD</b><div class="sizes">'+['XS','S','M','L','XL'].map(s=>'<button aria-pressed="false">'+s+'</button>').join('')+'</div><button class="pill wide" id="add">Add to bag</button><p class="note" role="status"></p><details><summary>Fit &amp; sizing</summary><p>Choose your usual letter size for a relaxed fit. Size down for a closer silhouette.</p></details></article></section>'
 let size
 document.querySelectorAll('.sizes button').forEach(b=>b.onclick=()=>{
  size=b.textContent
  document.querySelectorAll('.sizes button').forEach(x=>x.setAttribute('aria-pressed',x===b))
  $('.note').textContent=''
 })
 $('#add').onclick=()=>{
  if(!size){$('.note').textContent='Choose a size to continue.';return}
  const match=bag.find(line=>line.id===id&&line.size===size)
  if(match)match.qty++
  else bag.push({id,size,qty:1})
  if(save())window.sampleBagPending=true
  else $('.note').textContent='Enable local storage to save your bag.'
 }
}
function showBag(){
 const lines=bag.map(({id,size,qty},i)=>{
  const item=data[id]
  return '<div class="line">'+image(item)+'<div><a href="'+link(item)+'"><b>'+item.name+'</b></a><br>Size '+size+'<br><button data-change="0" data-row="'+i+'">Remove</button></div><div class="qty"><button aria-label="Decrease" data-change="-1" data-row="'+i+'">−</button>'+qty+'<button aria-label="Increase" data-change="1" data-row="'+i+'">+</button></div><strong>$'+qty*item.price+'</strong></div>'
 }).join('')
 const sum=bag.reduce((total,line)=>total+data[line.id].price*line.qty,0)
 root.innerHTML='<section class="bag"><small>Winter collection</small><h1>Your bag.</h1>'+(lines||'<p>Nothing in your bag yet.</p>')+'<div class="row"><h3>Subtotal</h3><h3>$'+sum+' USD</h3></div><a class="pill wide" href="shop.html">Continue shopping →</a><p class="note">This bag stays on this device. No orders or payments are processed.</p></section>'
 if(lines){
   $('.bag .note').insertAdjacentHTML('beforebegin','<button class="pill wide" id="export">Download outfit list ↓</button><output role="status"></output>');
   $('#export').onclick=()=>{
     const list=bag.map(({id,size,qty})=>qty+' × '+data[id].name+' / '+size+' · $'+qty*data[id].price);
     const a=document.createElement('a');
     a.href=URL.createObjectURL(new Blob([...list.map(line=>line+'\n'),'Subtotal: $'+sum+' USD · No order placed.'],{type:'text/plain'}));
     a.download='winter-outfit.txt';a.click();
     setTimeout(()=>URL.revokeObjectURL(a.href),1000);
     $('.bag output').textContent='Download requested. Your outfit is still in the bag.';
   };
 }
 document.querySelectorAll('[data-change]').forEach(btn=>btn.onclick=()=>{
  const i=Number(btn.dataset.row),change=Number(btn.dataset.change)
  if(!change||!(bag[i].qty+=change))bag.splice(i,1)
  save();showBag()
 })
}
if(page==='home')$('#listing').insertAdjacentHTML('afterend','<p>We design for the hours between the first train and the trailhead. Three winter pieces make one adaptable kit: a jacket for the climb, a puffer for the stops and a shell pant that moves with you.</p>');
if(page==='bag')showBag()
addEventListener('pageshow',event=>{if(event.persisted)location.reload()})

