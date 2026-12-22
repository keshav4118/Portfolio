/* Template kit — behaviour shared by every standalone template site.
   Reads window.SITE (written by build.mjs into site-data.js). Everything is local: the bag lives in
   localStorage, forms show an inline thank-you and nothing is sent anywhere. */
(() => {
  const S = window.SITE || { slug: 'demo', products: [], currency: '$' };
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const key = k => `kit:${S.slug}:${k}`;
  const money = n => S.currency + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
  const byId = id => S.products.find(p => p.id === id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- bag ---------- */
  const bag = {
    get() { try { return JSON.parse(localStorage.getItem(key('bag'))) || []; } catch { return []; } },
    set(v) { localStorage.setItem(key('bag'), JSON.stringify(v)); paintCount(); },
    add(id, opt = '', qty = 1) {
      const v = bag.get(), hit = v.find(l => l.id === id && l.opt === opt);
      const added = Math.max(0, Math.min(qty, 9 - (hit?.qty || 0)));
      if (!added) return 0;
      hit ? hit.qty += added : v.push({ id, opt, qty: added }); bag.set(v);
      return added;
    },
    count() { return bag.get().reduce((a, l) => a + l.qty, 0); },
  };
  function paintCount() { const n = bag.count(); $$('[data-bag-count]').forEach(b => b.textContent = b.dataset.bagCount === 'paren' ? `(${n})` : n || ''); }

  /* artboard homes: scale the fixed 1376px board to the window width */
  const boards = $$('.art-c');
  const fit = () => boards.forEach(c => c.style.setProperty('--s', c.clientWidth / 1376));
  if (boards.length) { fit(); addEventListener('resize', fit); }
  paintCount();

  /* ---------- toast ---------- */
  let tt;
  function toast(html) {
    let t = $('.k-toast');
    if (!t) { t = document.createElement('div'); t.className = 'k-toast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.innerHTML = html; requestAnimationFrame(() => t.classList.add('on'));
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200);
  }
  window.kitToast = toast;

  /* ---------- drawer + search ---------- */
  const open = (el, on) => { if (!el) return; el.classList.toggle('open', on); document.body.style.overflow = on ? 'hidden' : ''; if (on) $('input', el)?.focus(); };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-open],[data-close]'); if (!t) return;
    if (t.dataset.open) { e.preventDefault(); open($('#' + t.dataset.open), true); }
    else open(t.closest('.k-drawer,.k-search'), false);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.k-drawer.open,.k-search.open').forEach(el => open(el, false)); });
  const sIn = $('.k-search input'), sRes = $('.k-search .res');
  function search() {
    const q = sIn.value.trim().toLowerCase();
    const hits = S.products.filter(p => !q || [p.name, p.cat, p.blurb].join(' ').toLowerCase().includes(q)).slice(0, 8);
    sRes.innerHTML = hits.length ? hits.map(p => `<a href="product-${p.id}.html"><img src="${p.imgs[0]}" alt=""><span>${esc(p.name)}<br><small>${money(p.price)}</small></span></a>`).join('')
      : `<p class="empty">Nothing matches “${esc(sIn.value)}”.</p>`;
  }
  if (sIn) { sIn.addEventListener('input', search); search(); }

  /* ---------- accent switch: one colour changes the whole site ---------- */
  const root = document.documentElement;
  const setAcc = on => { root.classList.toggle('accent', on); $$('.k-acc').forEach(b => b.setAttribute('aria-pressed', on)); localStorage.setItem(key('accent'), on ? 1 : 0); };
  const forced = new URLSearchParams(location.search).get('state');
  setAcc(forced ? forced === 'accent' : localStorage.getItem(key('accent')) === '1');
  $$('.k-acc').forEach(b => b.addEventListener('click', () => setAcc(!root.classList.contains('accent'))));

  /* ---------- quick add on cards ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    e.preventDefault(); const p = byId(b.dataset.add); if (!p) return;
    const opt = b.dataset.opt ?? (p.options || []).map(group => group.values[0]?.v).filter(Boolean).join(' / ');
    if (!bag.add(p.id, opt, +(b.dataset.qty || 1))) return toast('<span>Limit reached · 9 per option</span><a href="cart.html">View bag</a>');
    toast(`<span>${esc(p.name)}${opt ? ' · ' + esc(opt) : ''} added to your bag</span><a href="cart.html">View bag</a>`);
  });

  /* ---------- collection: filter chips + sort ---------- */
  const grid = $('[data-grid]');
  if (grid) {
    const cards = $$('.card', grid), chips = $$('[data-cat]'), sort = $('[data-sort]'), count = $('[data-count]');
    const qs = new URLSearchParams(location.search);
    let cat = qs.get('c') || 'All';
    function apply() {
      chips.forEach(c => c.classList.toggle('on', c.dataset.cat === cat));
      let shown = cards.filter(c => cat === 'All' || c.dataset.c === cat);
      cards.forEach(c => c.hidden = !shown.includes(c));
      const how = sort?.value || 'featured';
      const val = c => how === 'low' || how === 'high' ? +c.dataset.price : how === 'az' ? c.dataset.name : +c.dataset.i;
      shown.sort((a, b) => { const x = val(a), y = val(b); return how === 'high' ? y - x : typeof x === 'string' ? x.localeCompare(y) : x - y; });
      shown.forEach(c => grid.append(c));
      if (count) count.textContent = `${shown.length} ${shown.length === 1 ? S.unit?.[0] || 'piece' : S.unit?.[1] || 'pieces'}`;
      $('[data-empty]')?.toggleAttribute('hidden', shown.length > 0);
      const u = new URL(location); cat === 'All' ? u.searchParams.delete('c') : u.searchParams.set('c', cat); history.replaceState(null, '', u);
      const h = $('[data-cat-title]'); if (h) h.textContent = cat === 'All' ? h.dataset.all : cat;
    }
    chips.forEach(c => c.addEventListener('click', () => { cat = c.dataset.cat; apply(); }));
    sort?.addEventListener('change', apply);
    apply();
  }

  /* ---------- product page ---------- */
  const pdp = $('[data-pdp]');
  if (pdp) {
    const p = byId(pdp.dataset.pdp), main = $('.gal .main img', pdp), thumbs = $$('.gal .th button', pdp);
    const show = i => { main.style.opacity = 0; setTimeout(() => { main.src = p.imgs[i]; main.style.opacity = 1; }, 160); thumbs.forEach((t, j) => t.classList.toggle('on', i === j)); };
    thumbs.forEach((t, i) => t.addEventListener('click', () => show(i)));
    const chosen = {};
    $$('.opt', pdp).forEach(group => {
      const name = group.dataset.opt, btns = $$('button', group);
      chosen[name] = btns[0]?.dataset.v;
      btns.forEach(b => b.addEventListener('click', () => {
        btns.forEach(x => x.classList.toggle('on', x === b)); chosen[name] = b.dataset.v;
        $('[data-opt-label="' + name + '"]', pdp)?.replaceChildren(b.dataset.v);
        if (b.dataset.img) show(+b.dataset.img);
      }));
    });
    let qty = 1; const qEl = $('.qty span', pdp);
    $$('.qty button', pdp).forEach(b => b.addEventListener('click', () => { qty = Math.max(1, Math.min(9, qty + (+b.dataset.d))); qEl.textContent = qty; }));
    $('[data-buy]', pdp).addEventListener('click', () => {
      const opt = Object.values(chosen).filter(Boolean).join(' / ');
      const added = bag.add(p.id, opt, qty);
      if (!added) return toast('<span>Limit reached · 9 per option</span><a href="cart.html">View bag</a>');
      toast(`<span>${added} × ${esc(p.name)}${opt ? ' · ' + esc(opt) : ''} added${added < qty ? ' · Limit reached' : ''}</span><a href="cart.html">View bag</a>`);
    });
  }

  /* ---------- bag page ---------- */
  const cart = $('[data-cart]');
  function drawCart() {
    const lines = bag.get().filter(l => byId(l.id)), list = $('.lines', cart);
    const sub = lines.reduce((a, l) => a + byId(l.id).price * l.qty, 0);
    const ship = sub === 0 || sub >= S.freeShip ? 0 : S.shipping;
    list.innerHTML = lines.length ? lines.map((l, i) => {
      const p = byId(l.id);
      return `<div class="line"><a href="product-${p.id}.html"><img src="${p.imgs[0]}" alt="${esc(p.name)}"></a>
        <div><a href="product-${p.id}.html" class="d" style="font-size:24px">${esc(p.name)}</a><div style="color:var(--mute);font-size:14px;margin-top:6px">${esc(l.opt || p.cat)}</div>
          <div class="qty" style="height:40px;margin-top:12px"><button data-i="${i}" data-d="-1" aria-label="Fewer">−</button><span>${l.qty}</span><button data-i="${i}" data-d="1" aria-label="More">+</button></div>
          <div><button class="rm" data-rm="${i}">Remove</button></div></div>
        <div>${money(p.price * l.qty)}</div></div>`;
    }).join('') : `<div class="empty"><p class="d" style="font-size:34px;color:var(--ink)">Your bag is empty.</p><p style="margin:14px 0 24px">Find something you love in the collection.</p><a class="btn arrow" href="shop.html">Browse the collection</a></div>`;
    $('[data-sub]', cart).textContent = money(sub);
    $('[data-ship]', cart).textContent = sub === 0 ? '—' : ship ? money(ship) : 'Free';
    $('[data-tot]', cart).textContent = money(sub + ship);
    $('[data-go]', cart).toggleAttribute('disabled', !lines.length);
    if (!lines.length) {
      $('[data-checkout]', cart).hidden = true;
      $('[data-go]', cart).hidden = false;
    }
  }
  if (cart) {
    cart.addEventListener('click', e => {
      const v = bag.get().filter(l => byId(l.id)), q = e.target.closest('[data-d]'), rm = e.target.closest('[data-rm]');
      if (q) { const l = v[+q.dataset.i]; l.qty = Math.max(1, Math.min(9, l.qty + (+q.dataset.d))); bag.set(v); drawCart(); }
      if (rm) { v.splice(+rm.dataset.rm, 1); bag.set(v); drawCart(); }
    });
    const co = $('[data-checkout]', cart), placed = $('.placed', cart);
    const go = $('[data-go]', cart);
    co.querySelector('button').textContent = 'Complete demo order';
    co.insertAdjacentHTML('beforeend','<button type="button" class="link">Back to bag</button>');
    co.lastElementChild.onclick = () => { co.hidden = true; go.hidden = false; go.focus(); };
    $('[data-go]', cart).addEventListener('click', () => { co.hidden = false; $('[data-go]', cart).hidden = true; co.querySelector('input').focus(); });
    co.addEventListener('submit', e => {
      e.preventDefault(); const f = new FormData(co), no = 'A' + String(Date.now()).slice(-5);
      const lines = bag.get().filter(l => byId(l.id));
      if (!lines.length || co.hidden) return;
      const receipt = lines.map(l => `<li>${l.qty} × ${esc(byId(l.id).name)} · ${esc(l.opt || byId(l.id).cat)}</li>`).join('');
      placed.innerHTML = `<h3 class="d" style="font-size:30px;margin:6px 0 8px">Thank you, ${esc(String(f.get('name')).trim().split(' ')[0])}.</h3><p>Demo order <b>${no}</b></p><ul>${receipt}</ul><p>${esc(f.get('ship'))} · ${esc(f.get('city'))}<br>Total: ${esc($('[data-tot]',cart).textContent)}</p><p>No charge, shipment or email was made.</p><a class="btn" href="shop.html" style="margin-top:14px">Keep browsing</a>`;
      bag.set([]); co.reset(); co.hidden = true;
      $('.lines', cart).hidden = true;
      $$('.sum > :not(.placed)',cart).forEach(el => el.hidden = true);
      placed.hidden = false;
      placed.tabIndex = -1;
      placed.focus({ preventScroll: true });
      placed.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
    drawCart();
  }

  /* ---------- forms: inline thanks, nothing leaves the page ---------- */
  $$('form[data-form],form[data-checkout]').forEach(f => {
    $$('input[required],textarea[required]', f).forEach(field => {
      field.addEventListener('input', () => field.setCustomValidity(
        field.value && !field.value.trim() ? 'Please enter text, not just spaces.' : ''
      ));
    });
    f.insertAdjacentHTML('beforeend','<small>Demo only · Use sample details. Nothing is sent.</small>');
    const ok = $('.ok', f);
    if (ok) {
      ok.setAttribute('role','status');
      ok.textContent = f.id === 'contact-form' ? 'Message preview complete. No email was sent.' : 'Signup preview complete. No subscription was created.';
      f.addEventListener('input', () => f.classList.remove('sent'));
    }
  });
  $$('form[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault(); f.classList.add('sent'); f.reset();
    const ok = $('.ok', f); if (!ok) toast(`<span>${esc(f.dataset.form)}</span>`);
  }));

  /* ---------- details on scroll ---------- */
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));
})();
