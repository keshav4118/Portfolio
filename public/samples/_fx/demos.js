
(function () {
  const DW = 772, DH = 696, A = window.FX_ASSETS || 'assets/';
  const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const sm = t => { t = clamp(t); return t * t * (3 - 2 * t); };
  const eo = t => { t = clamp(t); return 1 - Math.pow(1 - t, 3); };
  const eio = t => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const rng = seed => () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const cr = (p0, p1, p2, p3, u) => { const u2 = u * u, u3 = u2 * u; return 0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u3); };
  // cursor path through keys [t, x, y, down]
  function path(keys, t) {
    const n = keys.length;
    if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], down: !!keys[0][3] };
    for (let i = 1; i < n; i++) {
      const a = keys[i - 1], b = keys[i];
      if (t <= b[0]) {
        const u = (t - a[0]) / (b[0] - a[0] || 1), p0 = keys[Math.max(0, i - 2)], p3 = keys[Math.min(n - 1, i + 1)];
        return { x: cr(p0[1], a[1], b[1], p3[1], u), y: cr(p0[2], a[2], b[2], p3[2], u), down: !!a[3] };
      }
    }
    const z = keys[n - 1]; return { x: z[1], y: z[2], down: !!z[3] };
  }
  // scalar keyframes [t, v] with eased segments
  function track(keys, t) {
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) { const a = keys[i - 1], b = keys[i]; if (t <= b[0]) return lerp(a[1], b[1], eio((t - a[0]) / (b[0] - a[0] || 1))); }
    return keys[keys.length - 1][1];
  }
  // map a text's ink box onto a target box (non-uniform), for SVG <text> at origin
  const mctx = document.createElement('canvas').getContext('2d');
  function inkFit(txt, font, box) {
    mctx.font = font; const m = mctx.measureText(txt);
    const L = m.actualBoundingBoxLeft, R = m.actualBoundingBoxRight, As = m.actualBoundingBoxAscent, De = m.actualBoundingBoxDescent;
    const sx = box[2] / (L + R), sy = box[3] / (As + De);
    return [sx, 0, 0, sy, box[0] + L * sx, box[1] + As * sy];
  }
  const svgText = (txt, font, fill, box, cls = '') => {
    const m = inkFit(txt, font, box);
    return `<text class="${cls}" x="0" y="0" style="font:${font}" fill="${fill}" transform="matrix(${m.map(v => v.toFixed(4)).join(' ')})">${txt}</text>`;
  };

  /* 1 ─ Particle scatter: Musée Alba */
  function particles() {
    const s = el(`<div class="site alba"><canvas width="${DW}" height="${DH}"></canvas>
      <nav><b class="logo">Musée Alba</b><span><a>Collection</a><a>Visit</a><a>Journal</a><a class="btn">Tickets</a></span></nav>
      <h3 class="hl">Nothing is<br>set in <em>stone</em></h3>
      <p class="aside">90,000 points of light. Move<br>through her and watch her<br>come back.</p></div>`);
    const cv = s.querySelector('canvas'), g = cv.getContext('2d');
    const img = g.createImageData(DW, DH), px32 = new Uint32Array(img.data.buffer), cR = new Float32Array(DW * DH), cW = new Float32Array(DW * DH);
    const SD = window.STATUE_DENSITY, raw = Uint8Array.from(atob(SD.b64), c => c.charCodeAt(0));
    const den = (u, v) => { const i = Math.min(SD.w - 2, u | 0), j = Math.min(SD.h - 2, v | 0), fu = u - i, fv = v - j, o = j * SD.w + i;
      return (raw[o] * (1 - fu) + raw[o + 1] * fu) * (1 - fv) + (raw[o + SD.w] * (1 - fu) + raw[o + SD.w + 1] * fu) * fv; };
    const N = 140000, R = rng(11), WS = 90000 / N;
    const hx = new Float32Array(N), hy = new Float32Array(N), x = new Float32Array(N), y = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N);
    const ks = new Float32Array(N), kd = new Float32Array(N), wt = new Float32Array(N);
    const pack = (r, gg, b, a) => ((a << 24) | (b << 16) | (gg << 8) | r) >>> 0;
    let n = 0;
    for (let guard = 0; n < N && guard < 5e6; guard++) {
      const u = R() * (SD.w - 1), v = R() * (SD.h - 1), d = den(u, v) / 255;
      if (R() < d) {
        hx[n] = SD.x0 + u * SD.k + (R() - 0.5) * SD.k; hy[n] = SD.y0 + v * SD.k + (R() - 0.5) * SD.k;
        wt[n] = 16 * WS * Math.min(1, 0.3 + 0.8 * d); ks[n] = 0.55 + 0.9 * R(); kd[n] = 0.6 + 0.8 * R(); n++;
      }
    }
    let px = -999, py = -999;
    function reset() { x.set(hx); y.set(hy); vx.fill(0); vy.fill(0); px = py = -999; }
    const RAD = 60, DRAG = 0.6, PUSH = 0.8, SWIRL = 1.3, SPR = 0.0024, DAMP = 0.968;
    function sub(cx, cy, mvx, mvy) {
      const R2 = RAD * RAD, on = cx > -900;
      for (let i = 0; i < n; i++) {
        let X = x[i], Y = y[i], VX = vx[i], VY = vy[i];
        if (on) {
          const dx = X - cx, dy = Y - cy, d2 = dx * dx + dy * dy;
          if (d2 < R2) {
            const d = Math.sqrt(d2) + 0.01, w = 1 - d / RAD, w2 = w * w * kd[i], ux = dx / d, uy = dy / d;
            VX += (mvx * DRAG + ux * PUSH - uy * SWIRL) * w2; VY += (mvy * DRAG + uy * PUSH + ux * SWIRL) * w2;
          }
        }
        const k = SPR * ks[i];
        VX = (VX + (hx[i] - X) * k) * DAMP; VY = (VY + (hy[i] - Y) * k) * DAMP;
        x[i] = X + VX; y[i] = Y + VY; vx[i] = VX; vy[i] = VY;
      }
    }
    let acc = 0;
    function step(dt, inp) {
      const cx = inp.x ?? -999, cy = inp.y ?? -999;
      acc += dt; const steps = Math.min(6, Math.floor(acc * 60 + 1e-6)); acc -= steps / 60; if (acc > 0.1) acc = 0;
      for (let k = 0; k < steps; k++) {
        const f = (k + 1) / steps, qx = px > -900 && cx > -900 ? lerp(px, cx, f) : cx, qy = py > -900 && cy > -900 ? lerp(py, cy, f) : cy;
        const mvx = px > -900 && cx > -900 ? (cx - px) / steps : 0, mvy = px > -900 && cy > -900 ? (cy - py) / steps : 0;
        sub(qx, qy, mvx, mvy);
      }
      if (steps) { px = cx; py = cy; }
    }
    // a pixel's tone comes from the summed shade of the points on it (shadowed points weigh less), so lone points read dim and
    // packed bands glow; resting points are cream, displaced ones warm tan
    const CR = [244, 236, 222], CWm = [240, 202, 152], LUT = new Uint32Array(256 * 9);
    for (let v = 1; v < 256; v++) { const a = Math.round(255 * Math.min(1, Math.pow(v / 22, 0.85)));
      const q = Math.min(1, v / 34), wc = [lerp(150, CWm[0], q), lerp(106, CWm[1], q), lerp(68, CWm[2], q)];
      for (let f = 0; f < 9; f++) { const u = f / 8, m = j => Math.round(lerp(CR[j], wc[j], u)); LUT[v * 9 + f] = pack(m(0), m(1), m(2), a); } }
    function render() {
      cR.fill(0); cW.fill(0);
      for (let i = 0; i < n; i++) {
        const fx = x[i], fy = y[i];
        if (fx < 0 || fy < 0 || fx >= DW - 1 || fy >= DH - 1) continue;
        const X = fx | 0, Y = fy | 0, ax = fx - X, ay = fy - Y, o = Y * DW + X;
        const dx = fx - hx[i], dy = fy - hy[i], dd = dx * dx + dy * dy, warm = dd > 400 || (dd > 64 && (i & 1));
        const A = warm ? cW : cR, w = warm ? 21 * WS : wt[i];
        A[o] += w * (1 - ax) * (1 - ay); A[o + 1] += w * ax * (1 - ay); A[o + DW] += w * (1 - ax) * ay; A[o + DW + 1] += w * ax * ay;
      }
      for (let o = 0; o < DW * DH; o++) {
        const w = cW[o], c = cR[o] + w;
        if (!c) { px32[o] = 0; continue; }
        if (c < 0.5) { px32[o] = 0; continue; }
        px32[o] = LUT[(c > 255 ? 255 : c | 0) * 9 + (w ? Math.round((w / c) * 8) : 0)];
      }
      g.putImageData(img, 0, 0);
    }
    const keys = [[0, 476, 172], [0.1, 456, 198], [0.2, 428, 222], [0.3, 406, 240], [0.4, 378, 262], [0.5, 346, 288], [0.6, 302, 318], [0.7, 274, 342], [0.8, 258, 366],
      [0.9, 260, 382], [1.0, 288, 391], [1.1, 332, 408], [1.25, 403, 424], [1.4, 466, 432], [1.5, 484, 410], [1.6, 502, 384], [1.7, 515, 354], [1.8, 524, 314], [1.9, 526, 286],
      [2.0, 528, 262], [2.1, 512, 240], [2.2, 482, 216], [2.3, 452, 202], [2.4, 410, 190], [2.5, 372, 190], [2.65, 349, 202], [2.8, 318, 236], [2.9, 300, 264], [3.0, 292, 294],
      [3.1, 286, 318], [3.2, 300, 342], [3.35, 328, 360], [3.5, 372, 382], [3.7, 426, 392], [3.95, 476, 366], [4.02, 484, 360]];
    reset();
    return { site: s, dur: 4.02, cursor: 'arrow', reset, step, render, auto: t => path(keys, t) };
  }

  /* 2 ─ Blueprint reveal: Lindqvist & Moe */
  function blueprint() {
    const s = el(`<div class="site bpr"><img class="layer" src="${A}blueprint-drawing.jpg" alt=""><canvas width="${DW * 2}" height="${DH * 2}"></canvas>
      <h1 class="hl">We draw it.<br>You live in it.</h1>
      <nav><b class="logo">Lindqvist &amp; Moe</b><span><a>Houses</a><a>Studio</a><a class="btn">Start a build</a></span></nav></div>`);
    const g = s.querySelector('canvas').getContext('2d');
    const photo = new Image(); photo.src = A + 'blueprint-house-photo.jpg';
    const LIFE = 1.2, HOLD = 0.55; let trail = [], last = null, seed = 0;
    const mc = document.createElement('canvas'); mc.width = DW * 2; mc.height = DH * 2; const m = mc.getContext('2d');
    // Composite the trail in three passes, not a separate blur per point.
    const layer = document.createElement('canvas');
    layer.width = mc.width; layer.height = mc.height;
    const ink = layer.getContext('2d');
    ink.scale(2, 2);
    let painted = false;
    function step(dt, inp) {
      for (const p of trail) p.age += dt;
      trail = trail.filter(p => p.age < LIFE);
      if (inp.x > -900 && (!last || Math.hypot(inp.x - last.x, inp.y - last.y) > 4)) { trail.push({ x: inp.x, y: inp.y, age: 0, seed: seed++ }); last = { x: inp.x, y: inp.y }; }
    }
    function blob(c, p, grow) {
      const f = p.age < HOLD ? 1 : 1 - (p.age - HOLD) / (LIFE - HOLD), r = 84 * (0.82 + 0.18 * f) + grow;
      const N = 30; c.beginPath();
      for (let i = 0; i <= N; i++) {
        const a = (i / N) * Math.PI * 2, w = 1 + 0.1 * Math.sin(a * 3 + p.seed * 1.7) + 0.06 * Math.sin(a * 5 + p.seed * 0.9) + 0.04 * Math.sin(a * 8 + p.seed * 2.3);
        const X = p.x + Math.cos(a) * r * w, Y = p.y + Math.sin(a) * r * w;
        i ? c.lineTo(X, Y) : c.moveTo(X, Y);
      }
      c.globalAlpha = f * f * (3 - 2 * f); c.fill();
    }
    function pass(target, fading, blur, grow) {
      let left = DW, right = 0, top = DH, bottom = 0;
      for (const p of trail) {
        if ((p.age >= HOLD) !== fading) continue;
        left = Math.min(left, p.x); right = Math.max(right, p.x);
        top = Math.min(top, p.y); bottom = Math.max(bottom, p.y);
      }
      if (right < left || bottom < top) return;
      // Maximum radius including wobble, outline and filter padding.
      const x = Math.max(0, Math.floor(left) - 112), y = Math.max(0, Math.floor(top) - 112);
      const w = Math.min(DW, Math.ceil(right) + 112) - x, h = Math.min(DH, Math.ceil(bottom) + 112) - y;
      ink.clearRect(x, y, w, h);
      ink.fillStyle = grow ? 'rgba(236,242,255,0.8)' : '#fff';
      for (const p of trail) if ((p.age >= HOLD) === fading) blob(ink, p, grow);
      target.filter = 'blur(' + blur + 'px)';
      target.drawImage(layer, 2*x, 2*y, 2*w, 2*h, x, y, w, h);
      target.filter = 'none';
    }
    function render() {
      if (!trail.length && !painted) return;
      painted = trail.length > 0;
      for (const c of [g, m]) { c.setTransform(2, 0, 0, 2, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, DW, DH); }
      if (!painted) return;
      pass(m, true, 3, 0);
      pass(m, false, 1, 0);
      m.globalCompositeOperation = 'source-in';
      if (photo.naturalWidth) m.drawImage(photo, 0, 0, DW, DH);
      pass(g, false, 1.4, 2.6);
      g.drawImage(mc, 0, 0, DW, DH);
    }
    const keys = [[-0.5, 90, 262], [-0.25, 152, 272], [0, 220, 282], [0.23, 296, 316], [0.43, 368, 312], [0.63, 444, 294], [0.83, 508, 294], [1.03, 548, 330],
      [1.23, 570, 380], [1.43, 550, 416], [1.63, 488, 444], [1.83, 424, 460], [2.03, 350, 444], [2.23, 280, 420], [2.43, 234, 380], [2.63, 200, 334], [2.83, 208, 294],
      [3.03, 260, 270], [3.18, 326, 260], [3.3, 362, 256], [3.33, 368, 255]];
    function reset() { trail = []; last = null; seed = 0; for (let t = -0.5; t < 0; t += 1 / 60) step(1 / 60, path(keys, t)); }
    reset();
    const api = { site: s, dur: 3.33, cursor: 'arrow', reset, step, render, auto: t => path(keys, t) };
    photo.onload = () => render();
    return api;
  }

  /* 3 ─ Gravity page: pulp. */
  function gravity() {
    const cards = [['Orange', '#f7b04e', 'orange', 50, 481], ['Lime', '#cfe19b', 'lime', 236, 481], ['Grapefruit', '#f9c6ba', 'grapefruit', 421, 481], ['Lemon', '#f5e7a9', 'lemon', 597, 481]];
    const letters = (w, k) => [...w].map((c, i) => `<span class="b" data-l="${k}${i}">${c}</span>`).join('');
    const s = el(`<div class="site pulp">
      <div class="b logo" style="left:27px;top:14px">pulp.</div>
      <div class="b lnk" style="left:473px;top:20px">Juices</div><div class="b lnk" style="left:546px;top:20px">Story</div>
      <div class="b cart" style="left:651px;top:14px">Cart (2)</div>
      <div class="word w1" style="left:26px;top:76px">${letters('Fresh', 'f')}</div>
      <div class="word w2" style="left:27px;top:180px">${letters('squeezed', 's')}</div>
      <div class="b tag" style="left:28px;top:320px">Cold pressed every morning, gone by noon.</div>
      <div class="b btn dark" style="left:26px;top:371px;width:168px">Order a crate</div>
      <div class="b btn ghost" style="left:204px;top:371px;width:141px">See flavours</div>
      <div class="b badge" style="left:497px;top:350px"><span>20% off</span></div>
      <img class="b slice" src="${A}fruit/orange-macro.png" style="left:624px;top:97px;width:124px;height:124px" alt="">
      <img class="b slice" src="${A}fruit/lime-macro.png" style="left:620px;top:324px;width:88px;height:88px" alt="">
      ${cards.map(c => `<div class="b card" style="left:${c[3]}px;top:${c[4]}px;background:${c[1]}"><img src="${A}fruit/${c[2]}-macro.png" alt=""><b>${c[0]}</b><small>$6.50</small></div>`).join('')}
    </div>`);
    let B = null, fallen = false, grab = null, wasDown = false, R = rng(3), grabAt = null, fallT = 0;
    const G = 2800;
    function measure() {
      if (B) return true;
      if (!s.isConnected || !s.offsetWidth) return false;
      B = [...s.querySelectorAll('.b')].map(e => {
        // keep the look it inherited from its word/line before it is lifted out as a free body
        const cs = getComputedStyle(e); for (const k of ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'fontVariationSettings', 'lineHeight', 'letterSpacing', 'color', 'whiteSpace']) e.style[k] = cs[k];
        let l = 0, t = 0, n = e; while (n && n !== s) { l += n.offsetLeft; t += n.offsetTop; n = n.offsetParent; }
        const ew = e.offsetWidth, eh = e.offsetHeight;
        let w = ew, h = eh, ox = ew / 2, oy = eh / 2;
        if (e.dataset.l) {
          mctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; const m = mctx.measureText(e.textContent), fs = parseFloat(cs.fontSize);
          const fA = m.fontBoundingBoxAscent, fD = m.fontBoundingBoxDescent, base = (eh - (fA + fD)) / 2 + fA;
          const x0 = -m.actualBoundingBoxLeft, x1 = m.actualBoundingBoxRight, y0 = base - m.actualBoundingBoxAscent, y1 = base + m.actualBoundingBoxDescent;
          w = x1 - x0; h = y1 - y0; ox = (x0 + x1) / 2; oy = (y0 + y1) / 2; void fs;
        }
        return { e, w, h, ox, oy, hx: l + ox, hy: t + oy };
      });
      for (const b of B) { s.appendChild(b.e); b.e.style.left = '0px'; b.e.style.top = '0px'; b.e.style.transformOrigin = `${b.ox}px ${b.oy}px`; b.im = 900 / (b.w * b.h); b.I = (b.w * b.w + b.h * b.h) / 12; }
      s.querySelectorAll('.word').forEach(w => w.remove());
      B.grabE = B.find(b => b.e.dataset.l === 's6');
      reset(); return true;
    }
    function reset() {
      fallen = false; grab = null; wasDown = false; R = rng(3); grabAt = null; fallT = 0;
      if (B) for (const b of B) { b.x = b.hx; b.y = b.hy; b.a = 0; b.vx = b.vy = b.va = 0; }
    }
    function hit(x, y) {
      for (let i = B.length - 1; i >= 0; i--) {
        const b = B[i], c = Math.cos(-b.a), sn = Math.sin(-b.a), dx = x - b.x, dy = y - b.y;
        const lx = dx * c - dy * sn, ly = dx * sn + dy * c;
        if (Math.abs(lx) < b.w / 2 + 4 && Math.abs(ly) < b.h / 2 + 4) return b;
      }
      return null;
    }
    function sat(P, Q) {
      const ca = Math.cos(P.a), sa = Math.sin(P.a), cb = Math.cos(Q.a), sb = Math.sin(Q.a);
      const dx = Q.x - P.x, dy = Q.y - P.y; let best = 1e9, nx = 0, ny = 0;
      for (const [ax, ay] of [[ca, sa], [-sa, ca], [cb, sb], [-sb, cb]]) {
        const ra = (P.w / 2) * Math.abs(ca * ax + sa * ay) + (P.h / 2) * Math.abs(-sa * ax + ca * ay);
        const rb = (Q.w / 2) * Math.abs(cb * ax + sb * ay) + (Q.h / 2) * Math.abs(-sb * ax + cb * ay);
        const d = dx * ax + dy * ay, o = ra + rb - Math.abs(d);
        if (o <= 0) return null;
        if (o < best) { best = o; const sg = d < 0 ? -1 : 1; nx = ax * sg; ny = ay * sg; }
      }
      return [nx, ny, best];
    }
    function bounds(b, h, gNow) {
      const c = Math.cos(b.a), sn = Math.sin(b.a), hw = b.w / 2, hh = b.h / 2;
      const ex = Math.abs(hw * c) + Math.abs(hh * sn), ey = Math.abs(hw * sn) + Math.abs(hh * c);
      if (b.y + ey > DH) {
        b.y = DH - ey; let sx = 0, k = 0;
        for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          const cy = b.y + u * hw * sn + v * hh * c;
          if (cy > DH - 2) { sx += b.x + u * hw * c - v * hh * sn; k++; }
        }
        const pvx = k ? sx / k : b.x;
        if (b.vy > 0) b.vy *= -0.05;
        b.vx *= 0.85; b.va += ((b.x - pvx) * gNow * h) / b.I; b.va *= 0.93;
      }
      if (b.x - ex < 0) { b.x = ex; if (b.vx < 0) b.vx *= -0.3; }
      if (b.x + ex > DW) { b.x = DW - ex; if (b.vx > 0) b.vx *= -0.3; }
    }
    function step(dt, inp) {
      if (!measure()) return;
      if (inp.down && !wasDown) {
        if (!fallen) { fallen = true; for (const b of B) { b.va = (R() - 0.5) * 1.1; b.vx = (R() - 0.5) * 16; b.vy = -R() * 30; } }
        else grab = hit(inp.x, inp.y);
      }
      if (!inp.down && wasDown) grab = null;
      wasDown = !!inp.down;
      if (!fallen) return;
      fallT += dt; const gNow = G * sm(fallT / 0.5);
      const sub = 3, h = Math.min(dt, 1 / 30) / sub;
      for (let k = 0; k < sub; k++) {
        for (const b of B) {
          if (b === grab) { b.vx = (inp.x - b.x) * 16; b.vy = (inp.y - b.y) * 16; b.va *= 0.9; }
          else b.vy += gNow * h;
          b.x += b.vx * h; b.y += b.vy * h; b.a += b.va * h; b.va *= 0.993; b.vx *= 0.9995;
        }
        for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
          const P = B[i], Q = B[j], rr = (Math.hypot(P.w, P.h) + Math.hypot(Q.w, Q.h)) / 2;
          if (Math.abs(P.x - Q.x) > rr || Math.abs(P.y - Q.y) > rr) continue;
          const m = sat(P, Q); if (!m) continue;
          const ia = P === grab ? 0 : P.im, ib = Q === grab ? 0 : Q.im; if (ia + ib === 0) continue;
          const [nx, ny, d] = m, corr = (Math.max(0, d - 0.4) / (ia + ib)) * 0.7;
          P.x -= nx * corr * ia; P.y -= ny * corr * ia; Q.x += nx * corr * ib; Q.y += ny * corr * ib;
          const rvx = Q.vx - P.vx, rvy = Q.vy - P.vy, vn = rvx * nx + rvy * ny;
          if (vn < 0) {
            const j = (-1.04 * vn) / (ia + ib);
            P.vx -= j * ia * nx; P.vy -= j * ia * ny; Q.vx += j * ib * nx; Q.vy += j * ib * ny;
            const tx = -ny, ty = nx, vt = rvx * tx + rvy * ty, jt = clamp(-vt / (ia + ib), -0.65 * j, 0.65 * j);
            P.vx -= jt * ia * tx; P.vy -= jt * ia * ty; Q.vx += jt * ib * tx; Q.vy += jt * ib * ty;
            P.va -= jt * ia * 0.004; Q.va += jt * ib * 0.004;
          }
        }
        for (const b of B) bounds(b, h, gNow);
      }
    }
    function render() {
      if (!measure()) return;
      for (const b of B) b.e.style.transform = `translate(${(b.x - b.ox).toFixed(2)}px,${(b.y - b.oy).toFixed(2)}px) rotate(${b.a.toFixed(4)}rad)`;
    }
    // then grab the last "e" of "squeezed" (9.9 s), haul it up to the top right and let go (10.5 s)
    const keys = [[0, 262, 330], [0.15, 232, 359], [0.45, 179, 395], [0.72, 113, 399], [0.8, 128, 399, 1], [0.9, 141, 399], [1.6, 300, 560], [2.1, 417, 578], [2.3, 476, 544], [2.45, 520, 470]];
    function auto(t) {
      if (t < 2.45) return path(keys, t);
      const o = B && B.grabE ? B.grabE : { x: 540, y: 420 };
      if (t < 2.55) { const u = sm((t - 2.45) / 0.1); return { x: lerp(520, o.x, u), y: lerp(470, o.y, u), down: false }; }
      if (!grabAt) grabAt = { x: o.x, y: o.y };
      if (t < 3.15) { const p = path([[2.55, grabAt.x, grabAt.y], [2.7, 588, 337], [2.9, 576, 232], [3.1, 560, 190], [3.15, 556, 184]], t); p.down = true; return p; }
      return path([[3.15, 556, 184], [3.5, 540, 262], [3.83, 530, 300]], t);
    }
    return { site: s, dur: 3.83, cursor: 'hand', reset, step, render, auto, measure };
  }

  
  function exploded() {
    const parts = [[82, 104], [186, 104], [286, 90], [368, 94], [458, 62], [510, 84], [588, 96]];
    const labs = [['Solid case back', 173, 171, 185, 255], ['Automatic movement', 335, 171, 185, 240], ['Blued hands', 480, 171, 185, 228], ['Steel bezel', 630, 171, 185, 210],
      ['Steel case', 246, 615, 552, 600], ['Enamel dial', 416, 615, 552, 600], ['Sapphire glass', 558, 615, 550, 600]];
    const NA = 23, NB = 14, pad = i => String(i).padStart(2, '0');
    const FA = [...Array(NA)].map((_, i) => `${A}watch/seq/a${pad(i)}.jpg`), FB = [...Array(NB)].map((_, i) => `${A}watch/seq/b${pad(i)}.jpg`);
    [...FA, ...FB].forEach(u => { const im = new Image(); im.src = u; });
    const s = el(`<div class="site orr">
      <img class="seq" src="${FA[0]}" style="left:120px;top:118px;width:570px;height:570px" alt="">
      ${parts.map((p, i) => `<img class="part" src="${A}watch/part-${i + 1}.jpg" style="left:${p[0]}px;top:190px;width:${p[1]}px;height:400px" alt="">`).join('')}
      <div class="labels">${labs.map(l => `<i class="ln" style="left:${l[1]}px;top:${Math.min(l[3], l[4])}px;height:${Math.abs(l[4] - l[3])}px"></i><span class="lab" style="left:${l[1]}px;top:${l[2] - 9}px">${l[0]}</span>`).join('')}</div>
      <nav><b class="logo">ORRERY</b><span><a>Movement</a><a>Straps</a><a>Buy</a></span></nav>
      <h3 class="hl">Every part, on show</h3><div class="sbar"><i></i></div></div>`);
    const P = [...s.querySelectorAll('.part')], seq = s.querySelector('.seq'), labels = s.querySelector('.labels'), thumb = s.querySelector('.sbar i');
    let sv = 0, cur = '';
    // scroll position -> what is on screen
    const SA0 = 0.05, SA1 = 0.4, SH0 = 0.48, SH1 = 0.7, SB0 = 0.76, SB1 = 0.98;
    function reset() { sv = 0; }
    function step(dt, inp) { const tg = clamp(inp.s ?? 0); sv = inp.auto ? tg : sv + (tg - sv) * Math.min(1, dt * 9); }
    function show(src, op) { if (src !== cur) { seq.src = src; cur = src; } seq.style.opacity = op; }
    function render() {
      let partsOp = 0, e = 1, labOp = 0;
      if (sv < SA1) show(FA[Math.round(clamp((sv - SA0) / (SA1 - SA0)) * (NA - 1))], 1);
      else if (sv < SH0) { const u = (sv - SA1) / (SH0 - SA1); show(FA[NA - 1], 1 - sm(u / 0.6)); partsOp = sm(u / 0.6); e = lerp(0.95, 1, eo(u)); labOp = sm(u); }
      else if (sv < SH1) { partsOp = 1; labOp = 1; show(FB[0], 0); }
      else if (sv < SB0) { const u = (sv - SH1) / (SB0 - SH1); partsOp = 1 - sm((u - 0.3) / 0.7); e = lerp(1, 0.72, u); labOp = 1 - sm(u / 0.5); show(FB[0], sm((u - 0.3) / 0.7)); }
      else show(FB[Math.round(clamp((sv - SB0) / (SB1 - SB0)) * (NB - 1))], 1);
      P.forEach((im, i) => { const x0 = parts[i][0] + parts[i][1] / 2; im.style.transform = `translateX(${((407 - x0) * (1 - e)).toFixed(1)}px)`; im.style.opacity = partsOp.toFixed(3); });
      labels.style.opacity = labOp.toFixed(3);
      thumb.style.top = lerp(26, 470, sv).toFixed(1) + 'px';
    }
    const keys = [[0, 0], [1.12, SA0], [1.853, SA1], [2.1, SH0], [3.24, SH1], [3.34, SB0], [3.773, SB1], [3.9, 1]];
    const lin = t => { if (t <= 0) return 0; for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const a = keys[i - 1], b = keys[i]; return lerp(a[1], b[1], (t - a[0]) / (b[0] - a[0])); } return 1; };
    return { site: s, dur: 3.9, cursor: 'arrow', scroll: true, wheelK: 0.0009, getS: () => sv, reset, step, render, auto: t => ({ x: 538, y: 484, s: lin(t), auto: true }) };
  }

  /* 5 ─ Jelly scroll: Faraway */
  function jelly() {
    const C = [[['mallorca-card', 'Mallorca', 'Cala Figuera', 240], ['santorini', 'Santorini', 'Blue dome', 310], ['lofoten', 'Lofoten', 'Sea cabin', 205], ['bali', 'Bali', 'Pool deck', 165]],
      [['tatras-card', 'Tatras', 'Ridge hut', 95], ['sahara', 'Sahara', 'Dune camp', 180], ['hossegor-wave', 'Hossegor', 'Surf house', 130], ['saimaa', 'Saimaa', 'Lake sauna', 120]]];
    const cards = [];
    const HERO = 134; // the "Go further" hero sits above the grid (page top is shown at the start of the intro)
    C.forEach((col, ci) => col.forEach((c, i) => cards.push({ ci, top: HERO + 3 + ci * 68 + i * 414, x: ci ? 396 : 33, html: `<article class="fc"><div class="ph"><img src="${(window.JELLY_PHOTOS || {})[c[0]] || A + 'photos/' + c[0] + '.jpg'}" alt=""></div><footer><b>${c[1]}</b><small>${c[2]}</small><span>$${c[3]} / night</span></footer></article>` })));
    const s = el(`<div class="site far"><div class="vp"><h2 class="hero">Go further</h2>${cards.map(c => c.html).join('')}</div><canvas class="jgl" width="1544" height="1392"></canvas><nav><b class="logo">Faraway</b><span><a>Stays</a><a>Trips</a><a>Journal</a></span></nav></div>`);
    const vp = s.querySelector('.vp'), E = [...s.querySelectorAll('.fc')], hero = s.querySelector('.hero'), cv = s.querySelector('.jgl');
    E.forEach((e, i) => { e.style.left = cards[i].x + 'px'; e.style.transform = `translateY(${cards[i].top + 58}px)`; });
    const MAX = 1094 + HERO, PH = 1920, K = 2;
    // the centre gutter against still frames (seconds from the intro start at 15.08 s). The bend saturates during a fling and lets
    // go a beat before the scroll settles (Lenis-style ~0.1 s tail), with a small same-direction wobble afterwards.
    const ST = [[0, 0], [0.05, 0], [0.09, 24], [0.12, 69], [0.19, 136], [0.22, 168], [0.29, 235], [0.32, 265], [0.39, 331], [0.42, 360], [0.49, 406], [0.52, 423], [0.59, 443], [0.62, 449], [0.69, 454], [0.72, 456], [0.79, 458], [0.82, 459], [0.89, 460], [0.99, 461], [1.09, 461], [1.12, 528], [1.19, 629], [1.22, 698], [1.29, 812], [1.35, 885], [1.39, 943], [1.42, 989], [1.49, 1071], [1.52, 1100], [1.59, 1139], [1.62, 1151], [1.69, 1165], [1.72, 1169], [1.79, 1175], [1.82, 1178], [1.89, 1182], [1.92, 1184], [1.99, 1186], [2.22, 1186], [2.29, 1101], [2.32, 1058], [2.39, 950], [2.42, 898], [2.49, 826], [2.52, 790], [2.59, 700], [2.62, 667], [2.69, 619], [2.72, 603], [2.79, 586], [2.82, 582], [2.89, 578], [2.92, 576], [2.99, 574], [3.02, 572], [3.09, 570], [3.12, 569], [4.44, 569]];
    const DT = [[0, 0], [0.05, 0], [0.09, 0.08], [0.12, 0.31], [0.19, 0.85], [0.22, 0.98], [0.29, 1], [0.32, 0.96], [0.39, 0.6], [0.42, 0.41], [0.49, 0.11], [0.52, 0.05], [0.59, 0], [0.69, 0.02], [0.89, 0], [1.09, 0.03], [1.12, 0.31], [1.19, 1], [1.39, 1], [1.42, 0.82], [1.49, 0.36], [1.52, 0.19], [1.59, 0.045], [1.62, 0.04], [1.69, 0.06], [1.72, 0.08], [1.79, 0.085], [1.82, 0.065], [1.89, 0.015], [1.92, 0], [2.22, 0], [2.29, -0.46], [2.32, -0.8], [2.39, -1], [2.52, -1], [2.59, -0.56], [2.62, -0.36], [2.69, -0.065], [2.72, -0.01], [2.82, -0.01], [2.89, -0.04], [2.92, -0.05], [2.99, -0.035], [3.02, -0.01], [3.09, 0], [4.44, 0]];
    const tab = (T, t) => { if (t <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (t <= T[i][0]) { const a = T[i - 1], b = T[i]; return lerp(a[1], b[1], (t - a[0]) / (b[0] - a[0])); } return T[T.length - 1][1]; };
    let S = 0, V = 0, D = 0;
    function reset() { S = 0; V = 0; D = 0; }
    function step(dt, inp) {
      if (inp.tt != null) { const t = inp.tt + dt, S0 = S; S = tab(ST, t); D = tab(DT, t); V = dt > 0 ? (S - S0) / dt : 0; return; }
      const T = clamp(inp.s ?? 0) * MAX, S0 = S;
      S += (T - S) * (1 - Math.exp(-dt / 0.1)); V = dt > 0 ? (S - S0) / dt : 0;
      const Dt = Math.sign(V) * clamp((Math.abs(V) - 450) / 550);
      D += (Dt - D) * (1 - Math.exp(-dt / 0.05));
    }
    // ---- WebGL page warp: the scrolling page is drawn once into a texture (photos + text placed where the DOM lays them out)
    // pulls in toward the gutter (28% at full bend, a Gaussian pinch centred at y 340) and lifts against the scroll,
    // growing with the square of the distance from the gutter; the gutter itself stretches 5% about y 350.
    let gl = null, prog = null, nIdx = 0, uS, uD, ready = false, tried = 0;
    const VS = `attribute vec2 p; uniform float S, D; varying vec2 uv;
      void main() {
        uv = vec2(p.x / 772.0, (p.y + S) / ${PH}.0);
        float ad = abs(D), G = exp(-(p.y - 340.0) * (p.y - 340.0) / (2.0 * 318.0 * 318.0));
        float sg = p.x < 386.5 ? -1.0 : 1.0, xg = p.x < 386.5 ? 377.0 : 396.0;
        float u = max(0.0, sg * (p.x - xg) / 344.0);
        float w = clamp((p.y - 58.0) / 638.0, 0.0, 1.0);
        float b = D >= 0.0 ? 118.0 * (0.62 + 0.38 * w) : 88.0 * (0.62 + 0.38 * (1.0 - w));
        float x = p.x - sg * u * 344.0 * 0.281 * ad * G;
        float y = 350.0 + (p.y - 350.0) * (1.0 + 0.052 * ad) - D * b * (0.25 * u + 0.75 * u * u);
        gl_Position = vec4(x / 386.0 - 1.0, 1.0 - y / 348.0, 0.0, 1.0);
      }`;
    const FS = `precision mediump float; varying vec2 uv; uniform sampler2D tx; void main() { gl_FragColor = texture2D(tx, uv); }`;
    function fontsOk() { return ['800 74px Syne', '600 22.5px Syne', '500 15px Inter', '400 13px Inter'].every(f => document.fonts.check(f)); }
    function build() {
      const sr = s.getBoundingClientRect(), sc = sr.width / DW || 1;
      const pc = document.createElement('canvas'); pc.width = DW * K; pc.height = PH * K;
      const x = pc.getContext('2d'); x.scale(K, K); x.fillStyle = '#ecece7'; x.fillRect(0, 0, DW, PH);
      const vpr = vp.getBoundingClientRect();
      // every text node is drawn at its laid-out position: baseline = inline box top + font ascent
      const text = (node) => {
        const r = document.createRange(); r.selectNodeContents(node); const b = r.getBoundingClientRect();
        const cs = getComputedStyle(node.nodeType === 1 ? node : node.parentElement);
        x.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; x.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
        x.fillStyle = cs.color; x.textBaseline = 'alphabetic';
        const m = x.measureText(node.textContent);
        x.fillText(node.textContent, (b.left - vpr.left) / sc, (b.top - vpr.top) / sc + m.fontBoundingBoxAscent);
      };
      text(hero);
      E.forEach((e, i) => {
        const c = cards[i], top = c.top + 58, im = e.querySelector('img');
        x.fillStyle = '#fff'; x.fillRect(c.x, top, 344, 393);
        const iw = im.naturalWidth, ih = im.naturalHeight, k = Math.max(344 / iw, 326 / ih), sw = 344 / k, sh = 326 / k;
        x.drawImage(im, (iw - sw) / 2, (ih - sh) / 2, sw, sh, c.x, top, 344, 326);
        e.querySelectorAll('footer b, footer small, footer span').forEach(text);
      });
      gl = cv.getContext('webgl', { antialias: true, preserveDrawingBuffer: true, premultipliedAlpha: false });
      if (!gl) return false;
      const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); return o; };
      prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
      gl.useProgram(prog);
      // mesh over the content area with margin (bent rows can enter from above or below)
      const xs = [], ys = [];
      for (let v = 0; v <= 772; v += 8) xs.push(v); [33, 377, 396, 740].forEach(v => xs.push(v)); xs.sort((a, b) => a - b);
      for (let v = -200; v <= 900; v += 8) ys.push(v);
      const P = new Float32Array(xs.length * ys.length * 2); let n = 0;
      ys.forEach(yv => xs.forEach(xv => { P[n++] = xv; P[n++] = yv; }));
      const I = []; const W = xs.length;
      for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i; I.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
      const ib = new Uint16Array(I); nIdx = ib.length; // vertex ids stay below 65536; the index count may exceed it
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, P, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ib, gl.STATIC_DRAW);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pc);
      [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(([a, b]) => gl.texParameteri(gl.TEXTURE_2D, a, b));
      uS = gl.getUniformLocation(prog, 'S'); uD = gl.getUniformLocation(prog, 'D');
      return true;
    }
    function render() {
      if (!ready && s.isConnected && tried < 3 && fontsOk() && E.every(e => { const im = e.querySelector('img'); return im.complete && im.naturalWidth; })) {
        ready = build(); if (!ready) tried++; s.classList.toggle('gl', ready);
      }
      if (ready) {
        gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(236 / 255, 236 / 255, 231 / 255, 1); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uS, S); gl.uniform1f(uD, D); gl.drawElements(gl.TRIANGLES, nIdx, gl.UNSIGNED_SHORT, 0);
        return;
      }
      // DOM fallback (no WebGL yet): plain scroll
      vp.style.transform = `translateY(${(-S).toFixed(1)}px)`;
    }
    const CK = [[0.02, 431, 390], [0.22, 433, 386], [0.42, 435, 381], [0.62, 438, 376], [0.82, 439, 371], [1.02, 441, 369], [1.22, 442, 367], [1.42, 442, 368], [1.52, 442, 369], [1.62, 441, 372], [1.72, 440, 375], [1.82, 439, 379], [1.92, 437, 384], [2.02, 435, 388], [2.12, 434, 394], [2.22, 432, 399], [2.32, 430, 404], [2.42, 428, 409], [2.52, 426, 413], [2.62, 425, 417], [2.72, 424, 420], [2.82, 424, 422], [2.92, 424, 423], [3.02, 424, 423], [3.12, 425, 422], [3.22, 426, 419], [3.32, 428, 416], [3.42, 430, 412], [3.52, 432, 408], [3.62, 434, 403], [3.72, 437, 399], [3.82, 439, 394], [3.92, 441, 389], [4.02, 443, 385], [4.12, 445, 381], [4.22, 447, 378], [4.32, 448, 376], [4.42, 448, 374]];
    return { site: s, dur: 4.44, cursor: 'arrow', scroll: true, wheelK: 0.0012, getS: () => S / MAX, reset, step, render, auto: t => { const c = path(CK, t); return { x: c.x, y: c.y, s: tab(ST, t) / MAX, tt: t }; } };
  }

  function road() {
    const HB = 466;
    const s = el(`<div class="site dune"><div class="sky"><img src="${A}road/desert-sky.jpg" alt=""></div><div class="ground"></div>
      <div class="persp"><div class="page">
        <section class="finish"><b>FINISH</b></section>
        <section class="empty"><h4><i>02</i> THE EMPTY</h4><div class="row3"><img src="${A}road/empty-1.jpg" alt=""><img src="${A}road/empty-2.jpg" alt=""><img src="${A}road/empty-3.jpg" alt=""></div></section>
        <section class="km"><div class="kmh"><b>320</b><span>kilometres on day one</span></div><img src="${A}road/plane-wing.jpg" alt=""></section>
        <section class="start"><h4><i>01</i> THE START</h4><div class="row2"><img src="${A}road/runner.jpg" alt=""><img src="${A}road/walker.jpg" alt=""></div><p class="l1">Leave before sunrise.</p><p class="l2">Cold sand grips, hot sand swallows tyres.</p></section>
        <section class="hero"><svg viewBox="0 0 772 ${HB}" width="772" height="${HB}">${svgText('NINE DAYS', '400 200px Anton', '#1a120a', [18, 108, 712, 152])}${svgText('OF SAND', '400 200px Anton', '#e86120', [18, 268, 584, 157])}</svg></section>
      </div></div>
      <nav><b class="logo">DUNE/9</b><span><a>Route</a><a>Crew</a><a class="btn">Join</a></span></nav></div>`);
    const page = s.querySelector('.page'), nav = s.querySelector('nav');
    let sv = 0, PH = 0;
    function reset() { sv = 0; }
    function step(dt, inp) { sv += (clamp(inp.s ?? 0) - sv) * Math.min(1, dt * 7); }
    function render() {
      if (!PH) { PH = page.offsetHeight || 1660; page.style.top = 605 - PH + 'px'; }
      const tip = eio(sv / 0.34), drive = eio((sv - 0.3) / 0.7);
      const th = 49 * tip, lift = 80 * tip, D = drive * (PH - 625);
      page.style.transform = `translateY(${lift.toFixed(1)}px) rotateX(${th.toFixed(2)}deg) translateY(${D.toFixed(1)}px)`;
      nav.classList.toggle('light', sv > 0.1);
    }
    const keys = [[0, 0], [0.25, 0], [1.05, 0.33], [2.5, 0.92], [2.7, 0.95]];
    return { site: s, dur: 2.7, cursor: 'arrow', scroll: true, wheelK: 0.0008, getS: () => sv, reset, step, render, auto: t => ({ x: 468, y: 404, s: track(keys, t) }) };
  }

  /* 7 ─ Flavor spin: SCORCH */
  function flavor() {
    const F = [
      { k: 'mild', bg: '#fcc719', word: 'MILD', wc: '#fca302', box: [105, 183, 565, 277], dark: false, units: 1000, dot: '#f9c51c',
        pep: [[26, 96, 128, 148], [36, 248, 48, 160], [66, 404, 138, 150], [630, 52, 60, 182], [706, 204, 50, 166], [624, 340, 140, 214]], bot: [278, 60, 230, 580] },
      { k: 'hot', bg: '#fd6327', word: 'HOT', wc: '#fdb992', box: [155, 185, 478, 307], dark: false, units: 50000, dot: '#fd6327',
        pep: [[42, 92, 112, 186], [4, 272, 80, 160], [86, 424, 62, 82], [600, 70, 150, 156], [702, 208, 52, 166], [578, 346, 136, 168]], bot: [278, 68, 230, 580] },
      { k: 'reaper', bg: '#660110', word: 'REAPER', wc: '#a90f1f', box: [80, 222, 627, 208], dark: true, units: 1600000, dot: '#6a0712',
        pep: [[66, 102, 54, 172], [20, 266, 60, 162], [66, 370, 78, 164], [586, 46, 168, 172], [706, 204, 62, 160], [634, 350, 120, 192]], bot: [270, 58, 230, 560] }];
    const s = el(`<div class="site sco">
      ${F.map(f => `<div class="fl" style="background:${f.bg}"><svg viewBox="0 0 ${DW} ${DH}" width="${DW}" height="${DH}">${svgText(f.word, '400 200px Anton', f.wc, f.box)}</svg>
        ${f.pep.map((p, i) => `<img class="pep" src="${A}flavor/pepper-${f.k}-${i + 1}.png" style="left:${p[0]}px;top:${p[1]}px;width:${p[2]}px;height:${p[3]}px" alt="">`).join('')}</div>`).join('')}
      <div class="bot">${F.map(f => `<img src="${A}flavor/bottle-${f.k}.png" style="left:${f.bot[0]}px;top:${f.bot[1]}px;width:${f.bot[2]}px;height:${f.bot[3]}px" alt="">`).join('')}</div>
      <nav><b class="logo">SCORCH</b><span><a>Sauces</a><a>Heat scale</a><a class="btn">Cart 1</a></span></nav>
      <div class="units"><small>Scoville units</small><b>1,000</b></div>
      <div class="dots">${F.map(f => `<i style="background:${f.dot}"></i>`).join('')}</div></div>`);
    const L = [...s.querySelectorAll('.fl')], BT = [...s.querySelectorAll('.bot img')], num = s.querySelector('.units b'), dots = [...s.querySelectorAll('.dots i')];
    const PEPS = L.map(l => [...l.querySelectorAll('.pep')]);
    let cur = 0, from = 0, tt = 9, queue = [];
    const DUR = 0.85;
    function go(i) { i = (i + 3) % 3; if (tt < DUR) { queue = [i]; return; } if (i === cur) return; from = cur; cur = i; tt = 0; }
    function reset() { cur = 0; from = 0; tt = 9; queue = []; autoDone = 0; }
    let autoDone = 0;
    function step(dt, inp) {
      tt += dt;
      if (tt >= DUR && queue.length) go(queue.shift());
      if (inp.flav != null && inp.flav > autoDone) { autoDone = inp.flav; go(inp.flav); }
    }
    function render() {
      const u = clamp(tt / DUR), a = F[from], b = F[cur];
      L.forEach((l, i) => {
        let op = i === cur ? sm((u - 0.15) / 0.6) : i === from ? 1 : 0;
        if (u >= 1) op = i === cur ? 1 : 0;
        l.style.opacity = op; l.style.zIndex = i === cur ? 2 : i === from ? 1 : 0;
        PEPS[i].forEach((p, k) => {
          const lp = F[i].pep[k], side = lp[0] + lp[2] / 2 < 386 ? -1 : 1;
          const w = i === cur ? 1 - eo((u - 0.25) / 0.75) : i === from ? -eo(u / 0.6) * (u < 1 ? 1 : 0) : 0;
          p.style.transform = w ? `translate(${(side * 70 * Math.abs(w)).toFixed(1)}px,${(-40 * Math.abs(w)).toFixed(1)}px) rotate(${(side * 28 * w).toFixed(1)}deg)` : '';
        });
      });
      BT.forEach((im, i) => {
        let r = null;
        if (u >= 1) r = i === cur ? 0 : null;
        else if (u < 0.5 && i === from) r = (u / 0.5) * 90;
        else if (u >= 0.5 && i === cur) r = -90 + ((u - 0.5) / 0.5) * 90;
        im.style.visibility = r === null ? 'hidden' : '';
        if (r !== null) im.style.transform = `translateY(${(-14 * Math.sin(Math.PI * u)).toFixed(1)}px) rotateY(${r.toFixed(1)}deg)`;
      });
      num.textContent = fmt(lerp(a.units, b.units, eo(u)));
      s.classList.toggle('dark', (u > 0.5 ? b : a).dark);
      dots.forEach((d, i) => d.classList.toggle('on', i === (u > 0.5 ? cur : from)));
    }
    dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
    let wheelAcc = 0;
    function wheel(dy) { wheelAcc += dy; if (Math.abs(wheelAcc) > 60) { go(cur + (wheelAcc > 0 ? 1 : -1)); wheelAcc = 0; } return true; }
    function auto(t) { const p = path([[0, 560, 470], [1.4, 570, 470], [3.6, 565, 455]], t); p.flav = t > 2.15 ? 2 : t > 0.45 ? 1 : 0; return p; }
    return { site: s, dur: 3.6, cursor: 'arrow', reset, step, render, auto, wheel, wheelEdge: dy => (dy > 0 ? cur >= F.length - 1 : cur <= 0) };
  }

  /* 8 ─ Photo tunnel: rewind */
  function tunnel() {
    const PH = ['santorini', 'sahara', 'bali', 'saimaa', 'hossegor-wave', 'lofoten', 'mallorca', 'tatras', 'resort', 'bay', 'skier', 'runner', 'walker', 'dune'];
    const RN = 16, M = 12, RAD = 360, GAP = 232;
    let html = '';
    for (let k = 0; k < RN; k++) {
      let t = '';
      for (let j = 0; j < M; j++) t += `<div class="tile" style="transform:perspective(420px) translateZ(var(--distance,0px)) rotateZ(${j * 30 + (k % 2) * 15}deg) translateY(-${RAD}px) rotateX(-90deg)"><img src="${A}photos/${PH[(k * 5 + j * 3) % PH.length]}.jpg" alt=""></div>`;
      html += `<div class="ring">${t}</div>`;
    }
    const s = el(`<div class="site rew"><div class="t3d"><div class="cam">${html}</div></div><canvas width="${DW}" height="${DH}"></canvas>
      <nav><b class="logo">rewind</b><span><a>Albums</a><a>People</a><a>Share</a></span></nav>
      <div class="ttl">Every photo<br>you ever took</div><div class="yr">2026</div></div>`);
    const rings = [...s.querySelectorAll('.ring')], cv = s.querySelector('canvas'), g = cv.getContext('2d'), yr = s.querySelector('.yr'), t3d = s.querySelector('.t3d');
    let z = 0, v = 0, sv = 0;
    const SPAN = RN * GAP;
    function reset() { z = 0; v = 0; sv = 0; }
    function step(dt, inp) { sv += (clamp(inp.s ?? 0) - sv) * Math.min(1, dt * 5); v = 260 + sv * sv * 5200; z += v * dt; }
    function render() {
      rings.forEach((r, k) => {
        let zk = ((-k * GAP + z) % SPAN + SPAN) % SPAN; zk -= SPAN - GAP;
        r.style.setProperty('--distance',zk.toFixed(1)+'px');
        r.style.zIndex = Math.round(zk + SPAN);
        // Group opacity flattens the perpendicular photos into invisible edges in WebKit.
        r.style.setProperty("--depth", clamp(1 + zk / (SPAN * 0.78)).toFixed(3));
      });
      const warp = clamp((v - 1500) / 2600);
      t3d.style.filter = warp > 0.02 ? `blur(${(warp * 3.2).toFixed(2)}px)` : '';
      g.clearRect(0, 0, DW, DH);
      if (warp > 0.02) {
        const R = rng(Math.floor(z / 90)); g.strokeStyle = `rgba(255,255,255,${(0.75 * warp).toFixed(3)})`; g.lineWidth = 1.2; g.beginPath();
        for (let i = 0; i < 70; i++) { const a = R() * Math.PI * 2, r0 = 40 + R() * 150, r1 = r0 + 140 + R() * 420 * warp; g.moveTo(386 + Math.cos(a) * r0, 348 + Math.sin(a) * r0); g.lineTo(386 + Math.cos(a) * r1, 348 + Math.sin(a) * r1); }
        g.stroke();
      }
      yr.textContent = 2026 - Math.min(11, Math.floor(z / 2600));
    }
    const keys = [[0, 0.05], [0.5, 0.15], [1.4, 0.45], [2.2, 0.85], [2.6, 1]];
    return { site: s, dur: 2.6, cursor: 'arrow', scroll: true, wheelK: 0.0008, getS: () => sv, reset, step, render, auto: t => ({ x: 408, y: 390, s: track(keys, t) }) };
  }

  /* 9 ─ Spiral gallery: Odette Varga */
  function spiral() {
    const PH = ['skier', 'mallorca', 'sahara', 'tatras', 'saimaa', 'bay', 'santorini', 'resort', 'walker', 'hossegor-wave', 'dune', 'runner', 'bali', 'lofoten'];
    const N = 42, PER = 13, RAD = 318;
    let cards = '';
    for (let i = 0; i < N; i++) cards += `<div class="card"><img src="${A}photos/${PH[i % PH.length]}.jpg" alt=""></div>`;
    const s = el(`<div class="site ov"><div class="sp3d"><div class="helix"><div class="title">Field<br>notes</div>${cards}</div></div>
      <nav><b class="logo">Odette Varga</b><span><a>Work</a><a>Prints</a><a>Contact</a></span></nav><div class="hint">Drag to spin</div></div>`);
    const C = [...s.querySelectorAll('.card')];
    let rot = 0, vel = 18, drag = null;
    function reset() { rot = 0; vel = 18; drag = null; }
    function step(dt, inp) {
      if (inp.down) { if (drag != null) { const d = inp.x - drag; rot += d * 0.42; vel = (d * 0.42) / Math.max(dt, 1 / 120); } drag = inp.x; }
      else { drag = null; rot += vel * dt; vel += (18 - vel) * Math.min(1, dt * 1.2); }
    }
    function render() {
      C.forEach((c, i) => {
        const th = i * (360 / PER) + rot, y = -360 + i * 17.5, cs = Math.cos((th * Math.PI) / 180);
        c.style.transform = `translateY(${y.toFixed(1)}px) rotateY(${th.toFixed(2)}deg) translateZ(${RAD}px) rotateX(-6deg)`;
        c.style.opacity = (0.32 + 0.68 * (cs + 1) / 2).toFixed(3);
      });
    }
    const keys = [[0, 110, 400], [0.25, 112, 392, 1], [1.25, 520, 380, 1], [1.35, 540, 378], [2.2, 660, 365], [3.0, 668, 370]];
    return { site: s, dur: 3.0, cursor: 'grab', reset, step, render, auto: t => path(keys, t) };
  }

  /* 10 ─ Letter portal: outer */
  function portal() {
    const BOX = [38, 293, 717, 118];
    const s = el(`<div class="site out"><img class="photo" src="${A}photos/lofoten.jpg" alt="">
      <svg class="mask" viewBox="0 0 ${DW} ${DH}" width="${DW}" height="${DH}"><defs><mask id="pm${Math.random().toString(36).slice(2, 7)}" maskUnits="userSpaceOnUse" x="0" y="0" width="${DW}" height="${DH}">
        <rect width="${DW}" height="${DH}" fill="#fff"/><g class="zoom">${svgText('OUTSIDE', '900 200px Archivo', '#000', BOX)}</g></mask></defs>
        <rect class="cream" width="${DW}" height="${DH}" fill="#f1f0e8"/></svg>
      <div class="hero"><h2>Go get<br>lost</h2><div class="ctas"><a>Find a trail</a><a>Watch the film</a></div></div>
      <nav><b class="logo">outer</b><span><a>Trails</a><a>Huts</a><a>Gear</a></span></nav><div class="hint">Scroll to step in</div></div>`);
    const mask = s.querySelector('mask'), cream = s.querySelector('.cream'), zg = s.querySelector('.zoom'), hero = s.querySelector('.hero'), nav = s.querySelector('nav'), hint = s.querySelector('.hint');
    cream.setAttribute('mask', `url(#${mask.id})`);
    let sv = 0, cx = 517 - 10, cy = 352 - 10;
    function reset() { sv = 0; }
    function step(dt, inp) { sv += (clamp(inp.s ?? 0) - sv) * Math.min(1, dt * 8); }
    function render() {
      const zu = clamp(sv / 0.8), zm = Math.exp(Math.log(34) * Math.pow(zu, 1.6));
      zg.setAttribute('transform', `translate(${cx} ${cy}) scale(${zm.toFixed(4)}) translate(${-cx} ${-cy})`);
      cream.style.opacity = (1 - sm((sv - 0.7) / 0.1)).toFixed(3);
      const hv = sm((sv - 0.84) / 0.14);
      hero.style.opacity = hv; hero.style.transform = `translateY(${((1 - hv) * 24).toFixed(1)}px)`;
      nav.classList.toggle('light', sv > 0.74); hint.style.opacity = 1 - sm(sv / 0.06);
    }
    const keys = [[0, 0], [1.5, 0], [1.9, 0.1], [2.23, 0.64], [2.4, 0.8], [3.0, 1], [3.5, 1]];
    return { site: s, dur: 3.5, cursor: 'arrow', scroll: true, wheelK: 0.0008, getS: () => sv, reset, step, render, auto: t => ({ x: 438, y: 508, s: track(keys, t) }) };
  }

  window.FX_FACTORIES = [particles, blueprint, gravity, exploded, jelly, road, flavor, tunnel, spiral, portal];
  window.FX_UTIL = { clamp, lerp, sm, eo, eio };
})();
