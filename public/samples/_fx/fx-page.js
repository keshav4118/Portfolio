/* Page behaviour first, so links, forms and sections work even before the effect has loaded. */
(() => {
  /* sticky bar after the first screen */
  const bar = document.querySelector('.fx-bar');
  const hero = document.querySelector('.fx-hero'), onScroll = () => bar && bar.classList.toggle('on', scrollY > hero.offsetHeight * 0.7);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* forms thank you on the page and send nothing */
  const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const id = window.FX_PAGE.i;
  const form = $('form[data-form]');
  const addField = (f, label, name, options) => {
    const row = document.createElement('div');
    row.innerHTML = '<label for="'+name+'">'+label+'</label><select name="'+name+'" id="'+name+'"></select>';
    options.forEach(v => row.lastChild.add(new Option(v,v)));
    f.prepend(row);
    return row.lastChild;
  };
  const saved = new Set();
  const next = [
    ['Visit plan','Bring student ID for concessions. Start in rooms I–III and allow two hours before closing.'],
    ['Project brief','First visit: walk the plot with an architect. Gather a boundary plan and photographs of the approach.'],
    null,null,
    ['Trip brief','The next step would be a shortlist of three routes with availability and a per-person quote.'],
    ['Expedition brief','Next: a crew call to check the vehicle, review rental costs and agree a deposit before departure.'],
    null,
    ['Setup plan','Start with a single trip. Choose photos, check the dates and invite family only when ready.'],
    ['Studio enquiry','Next: agree usage, schedule and a written quote before the shoot.'],
    ['Hut request','Wait for the warden to confirm capacity before setting out. Bring a liner and a copy of your route.']
  ];
  function preview(f, title, advice, extra = () => '', finish = () => {}) {
    const submit = f.querySelector('[type=submit]'), result = f.querySelector('.ok');
    submit.textContent = 'Review '+title.toLowerCase();
    submit.before(Object.assign(document.createElement('p'),{textContent:'Local preview only · Use sample details. Nothing is sent, booked or charged.'}));
    f.addEventListener('input',()=>f.classList.remove('sent'));
    f.addEventListener('submit', e => {
      e.preventDefault();
      const detail = extra();
      if (detail === false) return;
      const fields = [...f.querySelectorAll('input,select,textarea')].filter(x=>x.value).map(x=>x.labels[0].textContent+': '+x.value);
      result.textContent = [title,...fields,detail,advice,'Preview complete · No live transaction.'].filter(Boolean).join('\n');
      finish();
      f.classList.add('sent'); result.tabIndex=-1; result.focus();
      result.scrollIntoView({block:'center'});
    });
  }
  if (id===1) addField(form,'House reference','reference',['Open brief',...all('#houses article h3').map(x=>x.textContent)]);
  if (id===4) {
    const trip = addField(form,'Preferred route','routeChoice',['Help me choose',...all('#trips article h3').map(x=>x.textContent)]);
    all('#trips article a').forEach(a=>a.onclick=()=>{trip.value=a.closest('article').querySelector('h3').textContent;form.classList.remove('sent')});
  }
  if (id===7) {
    const plan = addField(form,'Storage plan','plan',['Free','Plus','Family']);
    all('a[href="#share"]').filter(a=>a.textContent.startsWith('Choose')).forEach(a=>a.onclick=()=>{plan.value=a.textContent.slice(7);form.classList.remove('sent')});
  }
  const date = $('input[type=date]');
  if(date){
    const now = new Date();
    date.min = new Date(+now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
    function validate(){
      const day = new Date(date.value+'T12:00:00');
      date.setCustomValidity(id===0 ? day.getDay()===1?'Closed on Mondays.':$('#time').selectedIndex===4&&day.getDay()!==4?'Evening entry is Thursday only.':'' :
          $('#hut').selectedIndex===0 && (day.getMonth()<5||day.getMonth()>8)?'Hut Reine opens June through September.':'');
    }
    form.addEventListener('input',validate);
    form.addEventListener('change',validate);
  }
  if(next[id]) preview(form,...next[id],()=>{
    if(id===0) return 'Admission and extras: €'+([16,32,24,32][$('#type').selectedIndex]+[0,4,9][$('#extra').selectedIndex]);
    if(id===5 || id===7) return (id===5?'Sand driving: ':'Device: ')+$('[data-chips]:not([data-filter]) .on').textContent;
    return saved.size?'Saved: '+[...saved].join(', '):'';
  });
  if(id===4 || id===9){
    const list = document.createElement('div');
    list.setAttribute('role','status');
    form.prepend(list);
    all('[data-add*=" saved "]').forEach(b=>{
      const label = b.dataset.add.split(' saved ')[0], original=b.textContent;
      b.setAttribute('aria-pressed','false');
      b.onclick=()=>{
        saved.has(label)?saved.delete(label):saved.add(label);
        b.setAttribute('aria-pressed',saved.has(label));
        b.textContent=saved.has(label)?'Remove saved':original;
        list.textContent=saved.size?'Saved: '+[...saved].join(', '):'';
        form.classList.remove('sent');
      };
    });
  }
  /* quantity steppers and option chips in sections */
  document.querySelectorAll('[data-chips]').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    g.querySelectorAll('button').forEach(x => {x.classList.toggle('on', x === b);x.setAttribute('aria-pressed',x===b)});
    if(form)form.classList.remove('sent');
    if (g.dataset.filter) document.querySelectorAll(g.dataset.filter + ' [data-tags]').forEach(c => { c.hidden = !(b.dataset.f === 'all' || c.dataset.tags.split(' ').includes(b.dataset.f)); });
    if (g.dataset.price && b.dataset.p) document.querySelector(g.dataset.price).textContent = b.dataset.p;
  }));
  /* a short photo film: play steps through the stills with a slow push-in */
  document.querySelectorAll('[data-film]').forEach(f => {
    const ims = [...f.querySelectorAll('img')], btn = f.querySelector('button'), cap = f.querySelector('.cap'); let k = 0, h = 0;
    const show = i => { ims.forEach((im, j) => im.classList.toggle('on', j === i)); if (cap) cap.textContent = ims[i].alt; };
    btn.addEventListener('click', () => {
      btn.textContent=h?'PLAY':'PAUSE';
      btn.setAttribute('aria-label',h?'Play':'Pause');
      if (h) { clearInterval(h); h = 0; f.classList.remove('play'); return; }
      f.classList.add('play'); show(k = (k + 1) % ims.length); h = setInterval(() => show(k = (k + 1) % ims.length), 3200);
    });
  });
  if([2,3,6,8,9].includes(id)){
    const cart = new Map(), checkout = id===6?form:document.createElement('form');
    if(id!==6){
      checkout.className='form';
      checkout.innerHTML='<div><label for="buyer">Delivery email</label><input type="email" required id="buyer"></div><div><label for="address">Delivery address</label><input required id="address"></div><div><button class="btn" type="submit"></button></div><p class="ok" role="status"></p>';
      $('main').insertAdjacentHTML('beforeend','<section class="s"><div class="wrap"><h2 class="h">Your order</h2></div></section>');
      $('main section:last-child .wrap').append(checkout);
    }
    checkout.id='basket';
    const items=document.createElement('div'), total=document.createElement('strong');
    items.setAttribute('aria-live','polite');
    checkout.prepend(items,total);
    const money = n => ([2,6].includes(id)?'$':'€')+n.toFixed(2);
    const link = $('.fx-bar [data-count]')?.closest('a') || document.createElement('a');
    if(!link.isConnected){link.className='btn sm';$('.fx-bar nav').append(link)}
    link.href='#basket';
    const links=[link,...all('footer a').filter(a=>a.textContent.startsWith('Cart'))];
    function render(){
      checkout.classList.remove('sent');
      const rows=[...cart.values()], count=rows.reduce((n,x)=>n+x.qty,0);
      links.forEach(a=>{a.href='#basket';a.textContent='Cart ('+count+')'});
      items.textContent=count?'':'Your cart is empty. Choose an item above.';
      rows.forEach(x=>{
        const row=document.createElement('div');
        row.className='basket-line';
        row.textContent=x.name+' × '+x.qty+' · '+money(x.price*x.qty);
        for(const delta of [-1,1]){
          const b=document.createElement('button');
          b.type='button'; b.textContent=delta===1?'+':'−';
          b.setAttribute('aria-label',(delta===1?'Add one ':'Remove one ')+x.name);
          b.onclick=()=>{x.qty+=delta;if(!x.qty)cart.delete(x.name);render()};
          row.append(b);
        }
        items.append(row);
      });
      const sum=rows.reduce((n,x)=>n+x.qty*x.price,0);
      const shipping=id===6&&count?($('#ship').selectedIndex?12:sum>30?0:5):0;
      total.textContent=(id===6?'Shipping '+money(shipping)+' · ':'')+'Total '+money(sum+shipping+(id===6&&count&&$('#gift').selectedIndex?3:0));
      checkout.querySelector('[type=submit]').disabled=!count;
    }
    if(id===6)checkout.onchange=render;
    let mix;
    if(id===2)mix=addField($('#crates [data-chips]').parentNode,'Crate mix · 20% off twelve bottles','mix',['Mixed','Orange','Lime','Grapefruit','Lemon']);
    all('[data-add]:not([data-add*=" saved "])').forEach((b,i)=>b.onclick=()=>{
      const choice=$('[data-p].on'), amount=choice?Number(choice.dataset.p.slice(1)):0;
      let name=b.dataset.add.split(' added')[0],price;
      if(id===2){
        price=amount*(i===4?12*.8:1);
        name=(i===4?'12 × '+mix.value+' · '+$('#crates .on').textContent:name)+' · '+choice.textContent.split(' ·')[0];
      }
      if(id===3){
        price=i?4800:amount;
        name+=(i?' · '+$('#buy .on').textContent:'')+' · '+choice.textContent.split(' ·')[0];
      }
      if(id===6){price=[9,11,14,30][i];if(i===3)name='Trio box'}
      if(id===8){price=amount;name+=' · '+choice.textContent.split(' ·')[0]}
      if(id===9)price=[149,79,89,35][i];
      cart.set(name,{name,price,qty:(cart.get(name)?.qty||0)+1});
      render();
      const toast=$('.fx-toast');
      toast.replaceChildren(Object.assign(document.createElement('a'),{href:'#basket',textContent:'Added '+name+' · View cart →'}));
      toast.classList.add('on'); clearTimeout(toast._h); toast._h=setTimeout(()=>toast.classList.remove('on'),2500);
    });
    preview(checkout,'Order',[,,'Crates arrive before eight, Tuesday to Saturday, within five kilometres of the market. Recurring prices are per delivery.','Allow three weeks for assembly and signed delivery.',,,'Standard delivery takes 3–5 days. Express arrives next day.',,'Prints travel flat in a protective sleeve.','Pack your order alongside your hut list.'][id],
      ()=>[...[...cart.values()].map(x=>x.name+' × '+x.qty+' · '+money(x.price*x.qty)),total.textContent].join('\n'),
      ()=>{cart.clear();checkout.reset();render()});
    render();
    window.syncCart=a=>{links.push(a);render()};
  }
  const rv = [...document.querySelectorAll('.rv')];
  const reveal = () => { const lim = innerHeight * 0.94; for (const el of rv) if (!el.classList.contains('in') && el.getBoundingClientRect().top < lim) el.classList.add('in'); };
  addEventListener('scroll', reveal, { passive: true }); addEventListener('resize', reveal); addEventListener('hashchange', () => setTimeout(reveal, 50)); reveal();
})();

/* Runtime for the one-page effect sites. The effect fills the first screen and plays on its own until the
   visitor moves, clicks, drags or scrolls; then the visitor drives it. Once a scroll effect reaches its end,
   the page scrolls on to the sections below. Every link and button goes somewhere real. */
(async () => {
  const C = window.FX_PAGE, DW = 772, DH = 696;
  const fonts = ['400 100px Anton', '900 100px Archivo', '800 100px Archivo', '800 100px "Bricolage Grotesque"', '700 30px "Bricolage Grotesque"', '500 15px "Bricolage Grotesque"',
    '800 22px Syne', '700 30px Syne', '600 21px Syne', '400 60px "Instrument Serif"', 'italic 400 60px "Instrument Serif"', '400 14px Inter', '500 14px Inter', '600 14px Inter'];
  try { await Promise.race([Promise.all(fonts.map(f => document.fonts.load(f))), new Promise(r => setTimeout(r, 4000))]); } catch (e) { }
  const { clamp } = window.FX_UTIL;
  const hero = document.querySelector('.fx-hero'), host = hero.querySelector('.fx-host'), hint = hero.querySelector('.fx-hint');
  const d = window.FX_FACTORIES[C.i]();
  host.appendChild(d.site);
  if (d.measure) d.measure();

  /* links inside the effect's own header open the page sections */
  d.site.querySelectorAll('nav a, .ctas a').forEach(a => {
    const to = C.links[a.textContent.trim()];
    if (to) { a.href = to; a.addEventListener('pointerdown', e => e.stopPropagation()); }
  });

  if(C.i===6) window.syncCart(d.site.querySelector('nav .btn'));
  if(C.i===2) d.site.querySelectorAll('.lnk,.btn,.cart').forEach(b=>{
    const a=document.createElement('a');
    a.textContent=b.textContent;
    a.href=({'Order a crate':'#crates','Story':'#story'})[a.textContent]||'#juices';
    if(b.matches('.cart'))window.syncCart(a);
    a.onpointerdown=e=>e.stopPropagation();
    b.replaceChildren(a);
  });
  /* fit the 772 x 696 design inside the first screen; the band colour fills the sides */
  const fit = () => {
    const k = Math.min(hero.clientWidth / DW, hero.clientHeight / DH);
    d.site.style.transform = `scale(${k})`; host.style.width = DW * k + 'px'; host.style.height = DH * k + 'px';
  };
  new ResizeObserver(fit).observe(hero); fit();
  /* on touch screens only the drag effects keep the finger; the rest let the page scroll */
  if (d.cursor === 'arrow') d.site.style.touchAction = 'pan-y';
  d.site.style.cursor = d.cursor === 'grab' ? 'grab' : d.cursor === 'hand' ? 'pointer' : 'default';
  const again = hero.querySelector('[data-reset]');
  if (again) again.addEventListener('click', () => { d.reset(); mode = 'auto'; t = 0; again.classList.remove('on'); });

  let mode = 'auto', t = 0, vis = true;
  const user = { x: -999, y: -999, down: false, s: 0 };
  const toLocal = e => { const b = d.site.getBoundingClientRect(), k = b.width / DW; return { x: (e.clientX - b.left) / k, y: (e.clientY - b.top) / k }; };
  const take = () => { if (mode === 'user') return; mode = 'user'; user.s = d.getS ? d.getS() : 0; hint && hint.classList.add('gone'); again && setTimeout(() => again.classList.add('on'), 1200); };
  d.site.addEventListener('pointermove', e => { if(C.i===2 && mode==='auto')return; take(); Object.assign(user, toLocal(e)); });
  d.site.addEventListener('pointerdown', e => { take(); Object.assign(user, toLocal(e)); user.down = true; if(C.i===2)d.step(0,user); d.site.setPointerCapture(e.pointerId); });
  d.site.addEventListener('pointercancel', () => { user.down = false; });
  d.site.addEventListener('pointerup', () => { user.down = false; });
  d.site.addEventListener('pointerleave', () => { if (!user.down) user.x = user.y = -999; });
  hero.addEventListener('wheel', e => {
    if (scrollY > 4) return;
    if (d.wheel) {
      if (mode === 'user' && d.wheelEdge && d.wheelEdge(e.deltaY)) return;
      take(); d.wheel(e.deltaY); e.preventDefault(); return;
    }
    if (!d.scroll) return;
    if (mode !== 'user' && e.deltaY < 0) return;
    take(); const before = user.s; user.s = clamp(user.s + e.deltaY * (d.wheelK || 0.001));
    if (user.s !== before || (before > 0 && before < 1)) e.preventDefault();
  }, { passive: false });
  /* keyboard: arrow keys and space drive scroll effects too */
  addEventListener('keydown', e => {
    if (scrollY > 4 || !d.scroll || !['ArrowDown', 'ArrowUp', ' ', 'PageDown'].includes(e.key)) return;
    const dir = e.key === 'ArrowUp' ? -1 : 1; if ((dir > 0 && user.s >= 1) || (dir < 0 && user.s <= 0 && mode === 'user')) return;
    take(); user.s = clamp(user.s + dir * 0.12); e.preventDefault();
  });
  new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(hero);

  let last = performance.now(), n = 0;
  (function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (vis) {
      if (mode === 'auto') { t += dt; if (t > d.dur + 1.6) { t = 0; d.reset(); } const p = C.i===2 ? {down:false,x:-999,y:-999} : d.auto(Math.min(t, d.dur)); d.step(dt, p); d.render(); }
      else { d.step(dt, user); d.render(); }
      if (C.liveBand && ++n % 8 === 0) { const bg = getComputedStyle(d.site).backgroundColor; if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== hero._bg) { hero._bg = hero.style.background = bg; const [r, g, b] = bg.match(/\d+/g).map(Number); if (hint) hint.style.color = r * .3 + g * .59 + b * .11 > 140 ? 'rgba(0,0,0,.7)' : 'rgba(255,255,255,.8)'; } }
    }
    requestAnimationFrame(frame);
  })(last);

})();
