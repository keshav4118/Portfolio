import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = new URL(process.argv[2] || "http://127.0.0.1:4197").origin;
const publicSite = "https://buildwithkeshav.com";
const www = "https://www.buildwithkeshav.com";
const local = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);
assert.ok(local || [publicSite, www].includes(origin));
const browser = await chromium.launch();
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({viewport:{width, height:900}, hasTouch:width<500, serviceWorkers:"block"});
    const issues = [];
    page.on("pageerror", e => issues.push(e.message));
    await page.route("**/*", route => {
      const r = route.request(), url = new URL(r.url());
      if ((local ? url.origin===origin : [publicSite,www].includes(url.origin)) && r.method()==="GET") return route.continue();
      issues.push(r.method()+" "+url.origin);
      return route.abort();
    });
    page.setDefaultTimeout(12500);
    const visit = async path => {
      const res = await page.goto(origin+path, {waitUntil:"load"});
      assert.equal(res.status(),200,path);
      assert.equal(new URL(page.url()).origin,local ? origin : publicSite);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),true,path);
    };
    await visit("/");
    await page.getByRole("link",{name:"Try the examples →"}).click();
    await page.waitForURL("**/examples");
    await visit("/examples");
    for(const id of ["salon","gym","restaurant","enquiries","store"]){
      const card = page.locator("#"+id);
      const changedFrom = text => page.waitForFunction(([key,before]) =>
        document.querySelector("#"+key+" output").textContent !== before,[id,text]);
      const initial = await card.locator("output").textContent();
      await card.locator("select").first().selectOption({index:1});
      await changedFrom(initial);
      const changed = await card.locator("output").textContent();
      assert.notEqual(initial,changed,id);
      await card.locator("select").last().selectOption({index:1});
      await changedFrom(changed);
      assert.notEqual(changed,await card.locator("output").textContent(),id);
    }
    await page.locator("#store select").first().selectOption("0");
    await page.getByText("Check quantity").waitFor();
    assert.match(await page.locator("#store output").textContent(),/Check quantity/);
    assert.equal(await page.locator("main form").count(),0);
    await page.locator("#salon").scrollIntoViewIfNeeded();
    await page.screenshot({path:"reports/examples-"+(local?"local":new URL(origin).hostname)+"-"+width+".png"});
    await page.locator("#automotive a").click();
    await page.waitForURL("**/demos/apex-finish/estimate");
    const price=await page.locator("#price").innerText();
    await page.locator("label[for=extra],label:has(#extra)").first().click();
    assert.equal(price,"$210");
    assert.equal(await page.locator("#price").innerText(),"$240");
    await visit("/examples#property");
    await page.locator("#property a").click();
    await page.waitForURL("**/demos/dar-and-dune#neighbourhoods");
    await page.locator("#minA").fill("55");
    await page.locator("#minB").fill("22");
    await page.locator("#days").selectOption({label:"5"});
    assert.equal(await page.locator("#saving").textContent(),"5 hr 30 min a week");
    await visit("/agencies");
    await page.getByText("Start with a paid trial").waitFor();
    await visit("/guides");
    const links=await page.locator("main li a").evaluateAll(a=>a.map(l=>l.pathname));
    assert.equal(new Set(links).size,6);
    for (const path of links) {
      await visit(path);
      assert.equal(await page.locator("article h2").count(),3);
    }
    assert.deepEqual(issues,[]);
    console.log(origin,width,"passed: examples, calculator, commute, agencies, 6 guides; GET only");
    await page.close();
  }
} finally { await browser.close(); }
