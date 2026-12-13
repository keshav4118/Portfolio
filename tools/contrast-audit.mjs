/*
 * WCAG AA contrast audit for a page whose backdrop is a live WebGL scene.
 *
 * A static colour check is useless here: what sits behind a line of text is a
 * moving particle field composited under a scrim. So this measures the pixels
 * a person actually sees —
 *
 *   1. scroll to a section and let the chapter settle
 *   2. freeze requestAnimationFrame so two captures are comparable
 *   3. screenshot, then screenshot again with every glyph made transparent
 *   4. pixels that changed between the two ARE the glyphs; the strongest-delta
 *      quarter are glyph cores rather than antialiased edges
 *   5. contrast = rendered glyph colour vs the backdrop at those same pixels
 *
 * Usage:  node tools/contrast-audit.mjs [url]
 * Needs:  npx playwright install chromium   (one time)
 */
import { chromium } from 'playwright';
import fs from 'node:fs';

const auditUrl = new URL('/engineering', process.argv[2] || 'http://localhost:3000').href;

const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
const lum = ([r, g, b]) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
const ratio = (a, b) => { const [L1, L2] = [lum(a), lum(b)].sort((x, y) => y - x); return (L1 + 0.05) / (L2 + 0.05); };

const HIDE = `*, *::before, *::after { color: transparent !important;
  -webkit-text-fill-color: transparent !important; text-shadow: none !important; }`;

async function auditSection(page, scratch, label, sectionId, dpr) {
  await page.evaluate((id) => document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' }), sectionId);
  await page.waitForTimeout(2600);

  // freeze every animation so the two captures are pixel-comparable
  await page.evaluate(() => { window.requestAnimationFrame = () => 0; });
  await page.waitForTimeout(250);

  const targets = await page.evaluate((id) => {
    const sec = document.getElementById(id);
    if (!sec) return [];
    const out = [];
    const walk = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    let n;
    while ((n = walk.nextNode())) {
      const t = n.textContent.trim();
      if (t.length < 8) continue;
      const el = n.parentElement;
      if (!el || seen.has(el)) continue;
      seen.add(el);
      const r = el.getBoundingClientRect();
      if (r.width < 12 || r.height < 6) continue;
      if (r.bottom < 4 || r.top > innerHeight - 4) continue;
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) continue;
      const size = parseFloat(cs.fontSize);
      const weight = parseInt(cs.fontWeight, 10) || 400;
      out.push({
        text: t.slice(0, 44), size,
        large: size >= 24 || (size >= 18.66 && weight >= 700),
        box: { x: r.x, y: Math.max(r.y, 0), w: r.width, h: Math.min(r.height, innerHeight - Math.max(r.y, 0)) },
      });
    }
    return out;
  }, sectionId);
  if (!targets.length) return [];

  const withText = await page.screenshot();
  const tag = await page.addStyleTag({ content: HIDE });
  await page.waitForTimeout(200);
  const noText = await page.screenshot();
  await page.evaluate((el) => el.remove(), tag);

  const measured = await scratch.evaluate(async ({ a64, b64, targets, dpr }) => {
    const load = (b64) => new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.src = 'data:image/png;base64,' + b64; });
    const [A, B] = await Promise.all([load(a64), load(b64)]);
    const mk = (img) => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0); return x; };
    const ca = mk(A), cb = mk(B);

    return targets.map((t) => {
      const x = Math.round(t.box.x * dpr), y = Math.round(t.box.y * dpr);
      const w = Math.max(1, Math.min(Math.round(t.box.w * dpr), A.width - x));
      const h = Math.max(1, Math.min(Math.round(t.box.h * dpr), A.height - y));
      if (w <= 0 || h <= 0) return null;
      const da = ca.getImageData(x, y, w, h).data;
      const db = cb.getImageData(x, y, w, h).data;

      // pixels that changed when the glyphs were hidden ARE the glyphs
      const deltas = [];
      for (let i = 0; i < da.length; i += 4) {
        const d = Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]);
        if (d > 12) deltas.push([i, d]);
      }
      if (deltas.length < 6) return null;
      // the strongest-delta pixels are glyph cores, not antialiased edges
      deltas.sort((p, q) => q[1] - p[1]);
      const core = deltas.slice(0, Math.max(4, Math.floor(deltas.length * 0.25)));
      const avg = (data) => {
        const s = [0, 0, 0];
        for (const [i] of core) { s[0] += data[i]; s[1] += data[i + 1]; s[2] += data[i + 2]; }
        return s.map((v) => v / core.length);
      };
      return { fg: avg(da), bg: avg(db), px: core.length };
    });
  }, { a64: withText.toString('base64'), b64: noText.toString('base64'), targets, dpr });

  return targets.map((t, i) => {
    const m = measured[i];
    if (!m) return null;
    return { label, section: sectionId, text: t.text, size: Math.round(t.size), large: t.large,
      ratio: +ratio(m.fg, m.bg).toFixed(2), need: t.large ? 3 : 4.5,
      fg: m.fg.map(Math.round), bg: m.bg.map(Math.round) };
  }).filter(Boolean);
}

(async () => {
  const b = await chromium.launch();
  const results = [];
  for (const [label, vp] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 2 });
    const p = await ctx.newPage();
    const scratch = await ctx.newPage();
    await scratch.setContent('<body></body>');
    await p.goto(auditUrl, { waitUntil: 'load' });
    await p.waitForTimeout(3500);
    for (const id of ['home', 'impact', 'experience', 'flagship', 'expansion', 'systems', 'writing', 'skills', 'certifications', 'contact']) {
      results.push(...(await auditSection(p, scratch, label, id, 2)));
      await p.reload({ waitUntil: 'load' });   // restore rAF
      await p.waitForTimeout(2200);
    }
    await ctx.close();
  }
  await b.close();

  const fails = results.filter((r) => r.ratio < r.need).sort((a, c) => a.ratio - c.ratio);
  console.log(`measured ${results.length} text runs (8 sections x 2 viewports)`);
  console.log(`below WCAG AA: ${fails.length}\n`);
  for (const f of fails.slice(0, 22)) {
    console.log(`  ${String(f.ratio).padStart(5)}:1 need ${f.need}  ${f.label.padEnd(7)} ${f.section.padEnd(14)} ${String(f.size).padStart(2)}px  fg=${f.fg} bg=${f.bg}  "${f.text}"`);
  }
  const worstPass = results.filter(r => r.ratio >= r.need).sort((a,c)=>a.ratio-c.ratio).slice(0,5);
  console.log('\nclosest passes:');
  worstPass.forEach(f => console.log(`  ${String(f.ratio).padStart(5)}:1 need ${f.need}  ${f.label.padEnd(7)} ${f.section.padEnd(14)} "${f.text}"`));
  fs.mkdirSync('reports', { recursive: true });
  fs.writeFileSync('reports/contrast.json', JSON.stringify(results, null, 1));
  console.log('\nfull results → reports/contrast.json');
  process.exit(fails.length ? 1 : 0);
})();
