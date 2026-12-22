(()=>{
const $=s=>document.querySelector(s)
const templates=[
 ['Storefront',['Browse collection','Product details','Shopping bag','Checkout','Order confirmation']],
 ['Appointment',['Select a service','Choose a time','Your details','Booking confirmed']],
 ['Onboarding',['Welcome','Create a profile','Choose interests','Your dashboard']]
]
const key='fluidly:project:1'
let name=templates[0][0], screens=[...templates[0][1]],cursor=0,dirty=false,pending
try{
 const draft=JSON.parse(localStorage.getItem(key))
 if(draft&&typeof draft.name==='string'&&Array.isArray(draft.screens)&&draft.screens.length&&draft.screens.length<=12&&draft.screens.every(x=>typeof x==='string')){
  name=draft.name;screens=draft.screens;dirty=true
 }
}catch{}
function persist(){
 dirty=true
 try{localStorage.setItem(key,JSON.stringify({name,screens}));$('#status').textContent='saved for this preview.'}
 catch{$('#status').textContent='Local storage unavailable. Export to keep this flow.'}
}
function play(){
 $('.phone small').textContent=name||'Untitled'
 $('.phone h3').textContent=screens[cursor]||'Untitled screen'
 $('#position').textContent='Screen '+(cursor+1)+' of '+screens.length
 $('progress').max=screens.length;$('progress').value=cursor+1
 $('#next').textContent=cursor===screens.length-1?'Restart':'Next'
 $('#back').disabled=!cursor
}
function draw(){
 $('#name').value=name
 $('#count').textContent=screens.length+' / 12'
 $('#steps').replaceChildren()
 screens.forEach((screen,i)=>{
 const li=document.createElement('li')
 li.innerHTML='<span>'+(i+1)+'</span><input maxlength="54" aria-label="Screen '+(i+1)+'"><button aria-label="Move up">↑</button><button aria-label="Move down">↓</button><button aria-label="Remove screen">×</button>'
 const input=li.querySelector('input')
 input.value=screen
 input.onfocus=()=>{cursor=i;play()}
 input.oninput=()=>{screens[i]=input.value;persist();play()}
 const [up,down,remove]=li.querySelectorAll('button')
 up.disabled=i===0;down.disabled=i===screens.length-1;remove.disabled=screens.length===1
 function move(to){
 screens.splice(i,1)
 if(to!==null)screens.splice(to,0,input.value)
 cursor=to??Math.min(i,screens.length-1)
 persist();draw()
 }
 up.onclick=()=>move(i-1);down.onclick=()=>move(i+1);remove.onclick=()=>move(null)
 $('#steps').append(li)
 })
 $('#add').disabled=screens.length===12
 play()
}
function replace(){
 name=templates[pending][0];screens=[...templates[pending][1]];cursor=0
 draw();persist();location.hash='work'
}
templates.forEach(([title,steps],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<small>0'+(i+1)+' / '+steps.length+' screens</small><strong>'+title+' ↗</strong><span>'+steps.join(' → ')+'</span>'
 b.onclick=()=>{pending=i;if(dirty){$('dialog').returnValue='';$('dialog').showModal()}else replace()}
 $('.grid').append(b)
})
$('dialog').onclose=()=>{if($('dialog').returnValue==='replace')replace()}
$('#name').oninput=e=>{name=e.target.value;persist();play()}
$('#add').onclick=()=>{cursor=screens.length;screens.push('New screen');draw();persist();$('#steps li:last-child input').select()}
$('#next').onclick=()=>{cursor=(cursor+1)%screens.length;play()}
$('#back').onclick=()=>{cursor=Math.max(0,cursor-1);play()}
$('#save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([JSON.stringify({name,screens},null,2)],{type:'application/json'}))
 a.download=(name.replace(/[^a-z0-9]+/gi,'-')||'fluidly')+'.json'
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)
}
function toggle(open){$('nav div').hidden=!open;$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>toggle($('nav div').hidden)
document.addEventListener('click',e=>{if(e.target!==$('#menu'))toggle(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
draw()
})()
