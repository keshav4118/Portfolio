/* Shared behaviour: menu, dialogs, forms, booking slots, sliders, saved state. Everything stays in this browser. */
window.K=(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
document.documentElement.classList.add('js')
const brand=document.querySelector('[data-brand]')?.dataset.brand||location.pathname.split('/').at(-2)
const store={get(k,d){try{return JSON.parse(localStorage.getItem(brand+':'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem(brand+':'+k,JSON.stringify(v))}catch{}},del(k){try{localStorage.removeItem(brand+':'+k)}catch{}}}
let tt;const toast=m=>{let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status')}
 ($('dialog[open]')||document.body).append(t);requestAnimationFrame(()=>{t.textContent=m;t.classList.add('on')});clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'})
$$('.rv').forEach(e=>io.observe(e))
/* mobile menu */
const mb=$('[data-menu]'),mn=mb&&document.getElementById(mb.getAttribute('aria-controls'))
if(mb){const set=o=>{mb.setAttribute('aria-expanded',o);mn.classList.toggle('open',o);document.body.classList.toggle('menu-open',o)}
 mb.addEventListener('click',()=>set(mb.getAttribute('aria-expanded')!=='true'));mn.addEventListener('click',e=>{if(e.target.closest('a,button'))set(false)})
 addEventListener('keydown',e=>{if(e.key==='Escape'&&mb.getAttribute('aria-expanded')==='true'){set(false);mb.focus()}})
 document.addEventListener('click',e=>{if(mb.getAttribute('aria-expanded')==='true'&&!e.target.closest('header'))set(false)})}
/* dialogs */
const open=id=>{const d=typeof id==='string'?document.getElementById(id):id;if(!d.open){d.showModal();d.scrollTop=0;document.documentElement.style.overflow='hidden'}return d}
$$('dialog').forEach(d=>{d.addEventListener('close',()=>{document.documentElement.style.overflow=''});d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})})
document.addEventListener('click',e=>{const b=e.target.closest('[data-open]');if(b){e.preventDefault();open(b.dataset.open);document.getElementById(b.dataset.open).dispatchEvent(new CustomEvent('opened',{detail:b.dataset}))}})
/* forms: returns true when valid, marks and focuses the first bad field */
const rules={email:v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),tel:v=>v.replace(/\D/g,'').length>=8}
const okf=f=>{const v=f.value.trim();if(f.type==='checkbox')return !f.required||f.checked;if(!v)return !f.required;if(rules[f.type]&&!rules[f.type](v))return false;return f.dataset.min?v.length>=+f.dataset.min:f.checkValidity()}
const valid=form=>{let first;$$('input,select,textarea',form).forEach(f=>{if(f.closest('[hidden]')||f.type==='radio')return;const ok=okf(f);f.classList.toggle('bad',!ok);f.setAttribute('aria-invalid',!ok);if(!ok&&!first)first=f});first?.focus();return !first}
document.addEventListener('input',e=>{if(e.target.classList?.contains('bad')&&okf(e.target)){e.target.classList.remove('bad');e.target.removeAttribute('aria-invalid')}})
$$('form').forEach(f=>f.noValidate=true)
/* dates and slots: next n open days (closed: array of weekday numbers), and stable availability per day */
const days=(n=10,closed=[0],from=1)=>{const o=[],d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+from);while(o.length<n){if(!closed.includes(d.getDay()))o.push(new Date(d));d.setDate(d.getDate()+1)}return o}
const fmt=(d,o={weekday:'short',day:'numeric',month:'short'})=>d.toLocaleDateString('en-GB',o)
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')
const free=(d,t,s='')=>{let h=7;for(const c of iso(d)+t+s)h=(h*31+c.charCodeAt(0))%997;return h%3!==0}
const save=(name,text,type='text/plain')=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
const ics=(name,{title,date,time,mins=30,where='',note=''})=>{const p=s=>s.replace(/[-:]/g,''),[h,m]=time.split(':').map(Number),e=new Date(date);e.setHours(h,m+mins,0,0);const D=p(iso(date)),z=n=>String(n).padStart(2,'0'),x=s=>s.replace(/([,;])/g,'\\$1').replace(/\n/g,'\\n')
 save(name,['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//'+brand+'//EN','BEGIN:VEVENT','UID:'+Date.now()+'@'+brand.toLowerCase().replace(/\W/g,''),'DTSTAMP:'+D+'T000000Z','DTSTART:'+D+'T'+z(h)+z(m)+'00','DTEND:'+p(iso(e))+'T'+z(e.getHours())+z(e.getMinutes())+'00','SUMMARY:'+x(title),'LOCATION:'+x(where),'DESCRIPTION:'+x(note),'END:VEVENT','END:VCALENDAR'].join('\r\n'),'text/calendar')}
/* before / after */
$$('.ba').forEach(b=>{const i=$('input',b);const f=()=>b.style.setProperty('--x',i.value+'%');i.addEventListener('input',f);f()})
/* filters: [data-filter] buttons act on [data-tags] items inside the element named by data-for */
$$('[data-filters]').forEach(g=>{const items=$$('[data-tags]',document.getElementById(g.dataset.filters));g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b));const v=b.dataset.filter;items.forEach(i=>i.hidden=v!=='all'&&!i.dataset.tags.split(' ').includes(v))})})
/* single choice groups: buttons with aria-pressed inside [data-pick] */
const pick=(g,cb)=>{g.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(!b||b.disabled)return;$$('button[data-v]',g).forEach(x=>x.setAttribute('aria-pressed',x===b));cb(b.dataset.v,b)})}
/* date and time picker used by the booking pages: K.when({dates,times,n,closed,from,slots,seed,cb}) */
const when=o=>{const ds=days(o.n||10,o.closed||[0],o.from??1),st={date:ds[0],time:null};const D=()=>o.dates.innerHTML=ds.map((d,i)=>'<button type="button" data-v="'+i+'" aria-pressed="'+(d===st.date)+'"><span>'+fmt(d,{weekday:'short'})+'</span><b>'+d.getDate()+'</b><span>'+fmt(d,{month:'short'})+'</span></button>').join(''),
T=()=>o.times.innerHTML=o.slots(st.date).map(t=>{const ok=free(st.date,t,o.seed||'');return '<button type="button" data-v="'+t+'"'+(ok?'':' disabled aria-label="'+t+', taken"')+' aria-pressed="false">'+t+'</button>'}).join('');D();T();pick(o.dates,v=>{st.date=ds[v];st.time=null;T();o.cb(st)});pick(o.times,v=>{st.time=v;o.cb(st)});return st}
const money=(n,c='£')=>c+Math.round(n).toLocaleString('en-GB')
const html=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
/* mark current page in nav */
const here=location.pathname.split('/').pop()||'index.html';$$('nav a').forEach(a=>{if(a.getAttribute('href')===here)a.setAttribute('aria-current','page')})
const hd=$('header');if(hd)addEventListener('scroll',()=>hd.classList.toggle('stuck',scrollY>40),{passive:true})
return {$,$$,store,toast,open,valid,days,fmt,iso,free,save,ics,pick,when,money,html,reduce}
})()
