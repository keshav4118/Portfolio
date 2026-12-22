const $=s=>document.querySelector(s),page=document.body.dataset.page,q=new URLSearchParams(location.search);
const products=[
 ['cloud','Cloud puffer','Winter','Glacier blue',128,'hero','none','Glossy quilting and a cloud-soft collar for the first snow. A short, rounded silhouette leaves the front legs free.'],
 ['plum','Dusk puffer','Winter','Heather violet',132,'hero','hue-rotate(60deg)','An evening edition of the quilted jacket. A generous collar folds away from the ears.'],
 ['pine','Forest puffer','Winter','Alpine mint',128,'hero','hue-rotate(-58deg)','Cool mint shell, lofty chambers and a fleece-trimmed hood. Cut to sit just above the tail.'],
 ['palm','Palm overshirt','Summer','Leaf green',54,'summer','none','A loose, open-front shirt with an all-over palm print and short sleeves.'],
 ['sea','Reef overshirt','Summer','Deep sea',54,'summer','hue-rotate(84deg)','A sea-blue take on the palm print. A relaxed layer for long evenings.'],
 ['goggles','Glacier goggles','Accessories','Midnight',42,'poster','none','A wraparound mirrored lens with a wide adjustable strap. A styling accessory for supervised portraits.']
];
const pic=i=>'<img style="filter:'+products[i][6]+'" src="assets/'+products[i][5]+'.jpg" alt="'+products[i][1]+' in '+products[i][3]+'">';
const sizes=i=>i===5?['One size']:['XS','S','M','L'];
let bag={};
const key='frostpaw-kit-v1',file=location.protocol==='file:';
function getBag(){
 let raw;
 try{raw=JSON.parse((file&&q.get('bag'))||localStorage.getItem(key)||'{}')}catch{raw={}}
 bag={};
 for(const [id,count] of Object.entries(raw||{})){
  const [i,j]=id.split('-');
  if(/^[0-5]-[0-3]$/.test(id)&&sizes(+i)[j]&&Number.isInteger(count)&&count>0&&count<=20)bag[id]=count;
 }
}
getBag();
document.body.innerHTML='<header><a href="index.html">Frostpaw</a><nav><a href="shop.html">Shop all</a><a href="fit.html">Fit guide</a><a class="pill fill" href="bag.html">Bag (<span id="count"></span>)</a></nav></header><main></main><footer><strong>Frostpaw Outdoor</strong><a href="shop.html?season=Winter">Winter</a><a href="shop.html?season=Summer">Summer</a><a href="fit.html">Size & care</a></footer><div class="bwk-credit" style="display:block;text-align:center;padding:14px 8px;background:#171717;color:#ddd;font:12px/1.5 Arial,sans-serif;letter-spacing:.06em">Build with Keshav</div>';
const main=$('main');
function sync(write=false){
 if(write)try{localStorage.setItem(key,JSON.stringify(bag))}catch{}
 $('#count').textContent=Object.values(bag).reduce((a,b)=>a+b,0);
 if(file){
  for(const a of document.querySelectorAll('a[href]')){
   const url=new URL(a.href);url.searchParams.set('bag',JSON.stringify(bag));a.href=url;
  }
  const url=new URL(location.href);url.searchParams.set('bag',JSON.stringify(bag));
  try{history.replaceState(null,'',url)}catch{}
 }
}
function cards(indices){
 return '<div class="grid">'+indices.map(i=>{
 const [id,name,season,colour,price]=products[i];
 return '<a class="card" href="product.html?id='+id+'"><figure>'+pic(i)+'</figure><small>'+season+' / '+colour+'</small><h3>'+name+' ↗</h3>$'+price+'</a>'
 }).join('')+'</div>'
}
const guide='<details open><summary>Find your size</summary><p>Measure the widest part of the chest, just behind the front legs. Use the larger size between two measurements.</p><p>XS　24–29 cm<br>S　 30–35 cm<br>M　36–41 cm<br>L　 42–48 cm</p></details><details><summary>Fitting & care</summary><p>Check that two fingers fit under each opening and that your pet can walk freely. Remove the garment at any sign of discomfort. Hand wash cold and air dry.</p></details>';
if(page==='index'){
 main.innerHTML='<section class="hero"><h1>New winter collection</h1><figure>'+pic(0)+'</figure><button class="pill fill switch">Show summer</button><div class="line"><small>01 / 02 — Cloud puffer</small><a href="shop.html?season=Winter" class="pill fill">Shop winter ↗</a></div></section><section class="white"><h2>Meet the puffers.</h2>'+cards([0,1,2])+'<a href="shop.html" class="pill">Shop all layers →</a></section>';
 $('.switch').onclick=e=>{
  const summer=document.body.classList.toggle('summer'),season=summer?'Summer':'Winter';
  $('.hero h1').textContent='New '+season+' collection';
  $('.hero figure').innerHTML=pic(summer?3:0);
  $('.switch').textContent=summer?'Show winter':'Show summer';
  $('.hero small').textContent=summer?'02 / 02 — Palm overshirt':'01 / 02 — Cloud puffer';
  $('.hero a').href='shop.html?season='+season;$('.hero a').textContent='Shop '+season.toLowerCase()+' ↗';sync();
  if(e.detail&&!matchMedia('(prefers-reduced-motion:reduce)').matches)$('.hero figure').animate([{clipPath:'circle(0% at 50% 40%)'},{clipPath:'circle(90% at 50% 40%)'}],{duration:660,easing:'cubic-bezier(.22,1,.36,1)'})
 }
}
if(page==='shop'){
 const filters=['All','Winter','Summer','Accessories'],season=filters.includes(q.get('season'))?q.get('season'):'All';
 document.body.classList.toggle('summer',season==='Summer');
 main.innerHTML='<section><small>Frostpaw / The collection</small><h1>Shop layers.</h1><nav class="filter">'+filters.map(f=>'<a class="pill '+(f===season?'fill':'')+'" href="shop.html?season='+f+'">'+f+'</a>').join('')+'</nav>'+cards(products.map((_,i)=>i).filter(i=>season==='All'||products[i][2]===season))+'</section>'
}
if(page==='fit')main.innerHTML='<section class="split"><div><h1>Fit guide</h1><p>Start with a soft tape and a standing pet.</p>'+guide+'<a class="pill fill" href="shop.html">Find a layer ↗</a></div><figure class="photo">'+pic(0)+'</figure></section>';
if(page==='product'){
 const i=Math.max(0,products.findIndex(p=>p[0]===q.get('id'))),[id,name,season,colour,price,,,copy]=products[i];
 document.title=name+' / Frostpaw';
 if(season==='Summer')document.body.classList.add('summer');
 main.innerHTML='<section class="split"><div><figure class="photo">'+pic(i)+'</figure><button class="pill" id="zoom">See detail +</button></div><div><a href="shop.html?season='+season+'">← '+season+'</a><h1>'+name+'</h1><p>$'+price+' · '+colour+(products[i][6]!=='none'?' · Colour preview':'')+'</p><p>'+copy+'</p><strong>Choose size</strong><div class="sizes">'+sizes(i).map((s,j)=>'<button aria-pressed="false" class="pill" data-size="'+j+'">'+s+'</button>').join('')+'</div><button class="pill fill buy">Add to bag</button>　<a href="bag.html">View bag →</a><output id="result" role="status"></output>'+(i===5?'':guide.replace(' open',''))+'</div></section><section class="white"><h2>Wear it with</h2>'+cards(i===5?[0,1,2]:[5,i===0?1:0,i===3?4:3])+'</section>';
 let size=-1;
 const buttons=[...document.querySelectorAll('[data-size]')];
 buttons.forEach((b,j)=>b.onclick=()=>{size=j;buttons.forEach(t=>t.setAttribute('aria-pressed',t===b));$('#result').textContent=''});
 if(i===5)buttons[0].click();
 $('#zoom').onclick=()=>$('#zoom').textContent=$('.photo').classList.toggle('zoom')?'Full view −':'See detail +';
 $('.buy').onclick=()=>{
  if(size<0){$('#result').textContent='Choose a size first.';return}
  const k=i+'-'+size;
  if(bag[k]>=20){$('#result').textContent='Limit of 20 per size.';return}
  bag[k]=(bag[k]||0)+1;sync(true);$('#result').textContent=name+' · '+sizes(i)[size]+' added to bag.'
 }
}
function displayBag(){
 const rows=Object.entries(bag).map(([key,n])=>{const [i,j]=key.split('-').map(Number);return {i,key,n,name:products[i][1]+' · '+sizes(i)[j],total:n*products[i][4]}});
 const sum=rows.reduce((a,b)=>a+b.total,0);
 main.innerHTML='<section><h1>Your bag</h1><p>preview your kit here. No order or payment is submitted.</p>'+rows.map(r=>'<div class="row">'+pic(r.i)+'<div><strong>'+r.name+'</strong><br><button data-key="'+r.key+'" data-change="-20">Remove</button></div><div class="qty"><button aria-label="Decrease '+r.name+'" data-change="-1" data-key="'+r.key+'">−</button>'+r.n+'<button aria-label="Increase '+r.name+'" data-change="1" data-key="'+r.key+'" '+(r.n===20?'disabled title="Limit of 20 per size"':'')+'>+</button></div><strong>$'+r.total+'</strong></div>').join('')+(rows.length?'<div class="line"><h3>Subtotal · $'+sum+'</h3><button class="pill fill" id="download">Download bag ↓</button></div>':'<h3>Your bag is empty.</h3>')+'<p><a href="shop.html">← Continue shopping</a></p></section>';
 document.querySelectorAll('[data-change]').forEach(b=>b.onclick=()=>{const k=b.dataset.key;bag[k]=Math.min(20,bag[k]+Number(b.dataset.change));if(bag[k]<=0)delete bag[k];displayBag();sync(true)});
 if(rows.length)$('#download').onclick=()=>download('FROSTPAW / MY KIT\n\n'+rows.map(r=>r.n+' × '+r.name+' — $'+r.total).join('\n')+'\nSubtotal: $'+sum+'\nNo order submitted.');
}
function download(text){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download='frostpaw-kit.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
if(page==='index')main.insertAdjacentHTML('beforeend','<section><h2>Made for the morning walk</h2><p>Frostpaw began with a dog who loved fresh snow but hated stiff sleeves. Our coats leave room at the shoulder so a pup can stretch, sniff and run. Start with chest and back measurements, then pick a layer for the season.</p><a class="pill" href="fit.html">Measure your dog →</a></section>');
if(page==='bag')displayBag();
sync();
addEventListener('pageshow',e=>{if(e.persisted){q.delete('bag');getBag();if(page==='bag')displayBag();sync()}});

