import assert from "node:assert/strict";
import { chromium } from "playwright";

// Repeatable local lab comparison only. Not field data or an INP measurement.
const origin = new URL(process.argv[2] || "http://127.0.0.1:4197");
assert.ok(["localhost", "127.0.0.1"].includes(origin.hostname));
const browser = await chromium.launch();
try {
  for (const width of [390,1440]) {
    const mobile = width === 390;
    const page = await browser.newPage({viewport:{width,height:mobile ? 844 : 900},
      isMobile:mobile, hasTouch:mobile, reducedMotion:"no-preference"});
    await page.route("**/*", r => new URL(r.request().url()).origin === origin.origin ? r.continue() : r.abort());
    const cdp = await page.context().newCDPSession(page);
    if (mobile) {
      await cdp.send("Network.enable");
      await cdp.send("Network.emulateNetworkConditions", {offline:false, latency:150, downloadThroughput:200000, uploadThroughput:93000});
      await cdp.send("Emulation.setCPUThrottlingRate", {rate:4});
    }
    await page.addInitScript(() => {
      window.sample = {paint:null, longMs:0, maxFrame:0, events:[]};
      const observe = (type, fn) => new PerformanceObserver(list => list.getEntries().forEach(fn))
        .observe({type, buffered:true, durationThreshold:16});
      observe("largest-contentful-paint", e => window.sample.paint = Math.round(e.startTime));
      observe("longtask", e => window.sample.longMs += Math.round(e.duration));
      observe("event", e => { if (e.interactionId) window.sample.events.push(e.duration); });
      let last;
      function frame(t) {
        if (last) window.sample.maxFrame = Math.max(window.sample.maxFrame, Math.round(t-last));
        last = t;
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
    await page.goto(new URL("/engineering",origin).href, {waitUntil:"domcontentloaded",timeout:60000});
    await page.getByRole("button",{name:/Engineering depth/}).first().waitFor();
    await page.waitForTimeout(5000);
    const snapshot = await page.evaluate(() => {
      const resources = performance.getEntriesByType("resource");
      const scripts = resources.filter(r => r.name.includes(".js"));
      return {scripts:scripts.length,jsKiB:Math.round(scripts.reduce((n,r)=>n+r.encodedBodySize,0)/1024),
        fonts:resources.filter(r=>/\.(woff2?|ttf)/.test(r.name)).length,
        canvas:Boolean(document.querySelector("canvas")), ...window.sample};
    });
    await page.getByRole("button",{name:/Engineering depth/}).first().click();
    await page.waitForSelector("html[data-depth=deep]");
    await page.waitForTimeout(500);
    const interactionMs = await page.evaluate(() => window.sample.events.length ? Math.max(...window.sample.events) : null);
    console.log({width,...snapshot,interactionMs});
    await page.close();
  }
} finally { await browser.close(); }
