const row=1,config=["Scoop","Sundae parlour","Save room<br>for cherry.","From tart cherries to warm brownie bites, pick a sundae and make it your own.","See the menu","Choose your sundae","Classic|Extra scoop",65,"#ffbad6","#42101f","Cherry on top|Midnight fudge|Salted caramel|Strawberry crush",[245,275,225,235],["Vanilla, cherry compote, chocolate ribbons and toasted nuts.","Chocolate ice cream with brownie bites and dark fudge.","Vanilla scoops, caramel and a pinch of sea salt.","Strawberry ice cream, fresh fruit and a cloud of cream."],"Make it yours","Choose an extra scoop or leave us a note about toppings. Ask the counter about allergens before ordering."];
const [brand,category,headline,lead,cta,menu,sizes,extra,bg,ink,names,prices,notes,about,story]=config;
const products=names.split('|'), options=sizes.split('|'),root=document.querySelector('#shop'),key=brand+'-basket-v1';
let basket={},note='';
const origin="Our counter started with one argument: should the last spoonful be all ice cream or all sauce? We layer fruit, crumbs and ribbons of fudge right down to the bottom, so nobody has to choose.";
try{const raw=JSON.parse(localStorage.getItem(key)||'{}');for(const [k,n] of Object.entries(raw))if(/^[0-3]-[01]$/.test(k)&&Number.isInteger(n)&&n>0&&n<=99)basket[k]=n}catch{}
const money=n=>'₹'+n.toLocaleString('en-IN');
const product=i=>'<div class="photo" role="img" aria-label="'+products[i]+'" style="background-position:'+i*100/3+'% '+row*100/3+'%"></div>';
const link=(url,label)=>'<a class="cta" href="#/'+url+'">'+label+'</a>';
const cards=list=>'<div class="cards">'+list.map(i=>'<a href="#/item/'+i+'">'+product(i)+'<h3>'+products[i]+' ↗</h3><span>'+money(prices[i])+'</span></a>').join('')+'</div>';
function cart(review){
 let total=0;
 const list=Object.entries(basket).map(([id,n])=>{
 const [i,j]=id.split('-').map(Number),cost=n*(prices[i]+j*extra); total+=cost;
 return '<article>'+product(i)+'<div><a href="#/item/'+i+'">'+products[i]+'</a><p>'+options[j]+'</p>'+(review?'Qty '+n:'<button data-dec="'+id+'" aria-label="Decrease '+products[i]+'">−</button> '+n+' <button data-inc="'+id+'" aria-label="Increase '+products[i]+'" '+(n===99?'disabled':'')+'>+</button> <button data-remove="'+id+'">Remove</button>')+'</div><b>'+money(cost)+'</b></article>'
 }).join('');
 return '<div class="basket"><h1>'+(review?'Review your order':'Your bag')+'</h1>'+(list?list+'<h3>Total · '+money(total)+'</h3>'+(review?'<label>'+(row?'Pickup notes':'Gift note')+'<textarea rows="3" maxlength="300"></textarea></label><p>Preview only. Download your list to keep it. No payment or order will be processed.</p><button class="cta" id="receipt">Download list ↓</button> <a href="#/bag">Edit bag</a>':'<p>'+link('review','Review order →')+'</p>'):'<p>Your bag is empty.</p>')+'<p><a href="#/shop">← Continue shopping</a></p></div>'
}
function render(){
 const [,page,id]=location.hash.split('/'),i=Number(id);
 document.title=brand+' · '+(page==='item'&&products[i]||page||category);
 document.querySelector('#count').textContent=Object.values(basket).reduce((n,q)=>n+q,0);
 let html='';
 if(page==='bag'||page==='review')html=cart(page==='review');
 else if(page==='item'&&Number.isInteger(i)&&products[i]){
 html='<div class="detail">'+product(i)+'<div><a href="#/shop">← '+menu+'</a><h1>'+products[i]+'</h1><p>'+notes[i]+'</p><h3 id="price">'+money(prices[i])+'</h3><label>Choose an option<select>'+options.map((o,j)=>'<option value="'+j+'">'+o+(j&&extra?' + '+money(extra):'')+'</option>').join('')+'</select></label><button id="add" class="cta">Add to bag →</button><p role="status"></p><details><summary>'+about+'</summary><p>'+story+'</p></details></div></div>'
 }else if(page==='shop')html='<div class="range"><small>'+category+'</small><h1>'+menu+'</h1>'+cards([0,1,2,3])+'<h3>'+about+'</h3><p>'+story+'</p></div>';
 else html='<div class="hero"><img src="assets/hero.jpg" alt=""><div class="intro"><small>'+category+'</small><h1>'+headline+'</h1><p>'+lead+'</p>'+link('shop',cta+' ↗')+'</div></div><div class="range"><h2>'+menu+'</h2>'+cards([0,1,2,3])+'</div>';
 root.innerHTML=html;
 if(page==='shop'||root.querySelector('.hero')){
   root.querySelector('.range').insertAdjacentHTML('beforeend','<h3>Behind '+brand+'</h3><p>'+origin+'</p>');
 }
 const field=root.querySelector('textarea');
 if(field){
   field.value=note;
   field.oninput=()=>note=field.value;
   field.closest('.basket').insertAdjacentHTML('beforeend','<p role="status"></p>');
   root.querySelector('#receipt').addEventListener('click',()=>{
     root.querySelector('[role=status]').textContent='List download requested. Your bag stays here for edits. No order was sent.';
   });
 }
 const option=root.querySelector('select');
 if(option){
 option.onchange=()=>document.querySelector('#price').textContent=money(prices[i]+option.value*extra);
 document.querySelector('#add').onclick=()=>{const k=i+'-'+option.value;if(basket[k]===99){root.querySelector('[role=status]').textContent='Maximum quantity reached.';return}basket[k]=(basket[k]||0)+1;save();location.hash='/bag'}
 }
 const receipt=root.querySelector('#receipt');
 if(receipt)receipt.onclick=()=>{let a=document.createElement('a');a.download=brand+'-list.txt';a.href=URL.createObjectURL(new Blob([brand+' · Sample order\n'+[...document.querySelectorAll('article')].map(x=>x.innerText).join('\n')+'\n'+root.querySelector('h3').innerText+'\n'+root.querySelector('textarea').value],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
 const hero=root.querySelector('.hero');if(hero&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const img=hero.querySelector('img');hero.onpointermove=e=>{if(e.pointerType==='mouse')img.style.transform='translate('+((e.clientX/innerWidth-.5)*5)+'%,'+((e.clientY/innerHeight-.5)*4)+'%) rotate('+((e.clientX/innerWidth-.5)*4)+'deg)'};
 hero.onpointerleave=()=>img.style.transform='';
 }
}
function save(){try{localStorage.setItem(key,JSON.stringify(basket))}catch{}}
root.onclick=e=>{const {inc,dec,remove}=e.target.dataset,k=inc||dec||remove;if(!k)return;basket[k]+=inc?1:-1;if(remove||!basket[k])delete basket[k];if(!Object.keys(basket).length)note='';save();render()};
window.onhashchange=()=>{render();scrollTo(0,0);root.focus({preventScroll:true})};render();
