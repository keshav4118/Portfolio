const $=s=>document.querySelector(s)
const paper=$('#sheet'),area=paper||$('#writing')
const formats=Array.from(document.querySelectorAll('#formats button'))
const prompts=[
 ['Tell someone about a place you wish they could see.','Write to a person who changed your mind.','Send your future self a question.'],
 ['A key turns in a door that has been locked for years.','The last train carries a single passenger.','A note appears inside a library book.'],
 ['Describe a small detail from today before it disappears.','What did you hear on your last walk?','Recall the last thing you made by hand.']
]
const read=(key,saved=false)=>{try{return (saved?localStorage:sessionStorage).getItem(key)}catch{return null}}
const drafts=prompts.map((_,i)=>read('forma-tab-'+i)??read('forma-draft-'+i,true)??'')
let active=Number(new URLSearchParams(location.search).get('format')??read('forma-current')),prompt=0
function update(){
 drafts[active]=area.value
 try{sessionStorage.setItem('forma-tab-'+active,area.value)}catch{}
 if(paper){
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)paper.animate([{translate:'3px -2px'},{translate:'0 0'}],{duration:130})
 }else{
  const words=area.value.match(/\S+/g)?.length||0
  $('#count').textContent=words+' word'+(words===1?'':'s')
  $('output').textContent=''
 }
}
function choose(i){
 active=i
 prompt=0
 try{sessionStorage.setItem('forma-current',i)}catch{}
 area.value=drafts[i]
 if(paper){area.scrollTop=area.scrollHeight;return}
 area.placeholder=['Dear…','It began…','Today…'][i]
 formats.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $('#prompt').textContent=prompts[i][prompt]
 update()
}
area.oninput=update
choose(prompts[active]?active:0)
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
if(paper){
 document.onkeydown=e=>{
  if(e.target===area||e.ctrlKey||e.altKey||e.metaKey||scrollY>innerHeight*.5)return
  if((e.key==='Enter'||e.key===' ')&&e.target!==document.body)return
  if(e.key.length!==1&&!['Backspace','Enter'].includes(e.key))return
  e.preventDefault()
  area.focus({preventScroll:true})
  area.setRangeText(e.key==='Enter'?'\n':e.key==='Backspace'?'':e.key,Math.max(0,area.value.length-Number(e.key==='Backspace')),area.value.length,'end')
  area.scrollTop=area.scrollHeight;update()
 }
}else{
 formats.forEach((button,i)=>button.onclick=()=>{
  choose(i)
  history.replaceState(null,'','?format='+i)
 })
 $('#another').onclick=()=>{$('#prompt').textContent=prompts[active][++prompt%3]}
 $('#save').onclick=()=>{
  try{localStorage.setItem('forma-draft-'+active,area.value);$('output').textContent='Draft saved for this preview.'}
  catch{$('output').textContent='Storage unavailable. Download a copy instead.'}
 }
 $('#download').onclick=()=>{
  if(!area.value.trim()){
   $('output').textContent='Write a few words before downloading.'
   area.focus()
   return
  }
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([area.value],{type:'text/plain;charset=utf-8'}))
  a.download=formats[active].textContent+'.txt'
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  $('output').textContent='Text download requested. Keep writing or start another format.'
 }
}
