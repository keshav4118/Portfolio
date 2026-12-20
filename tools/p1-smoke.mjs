import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const local = new URL(process.argv[2] || "http://127.0.0.1:4197");
assert.ok(["127.0.0.1", "localhost"].includes(local.hostname));
const baseURL = local.origin;
const browser = await chromium.launch();
const address = "keshav@buildwithkeshav.com";
const role = "Python Backend Engineer · Applied AI · Full-Stack Development";
const errors = [];
const requests = [];
const sizes = [
  {width:1440, height:900},
  {width:390, height:844},
];
await mkdir("reports", {recursive:true});
async function open(viewport, options = {}) {
  const mobile = viewport.width < 600;
  const page = await browser.newPage({ baseURL, viewport, isMobile:mobile, hasTouch:mobile,
    reducedMotion:"reduce", ...options });
  page.setDefaultTimeout(12000);
  page.on("pageerror", e => errors.push(e.message));
  await page.route("**/*", route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.protocol === "file:") return route.continue();
    requests.push(request.url(), request.postData() || "");
    return url.origin === baseURL ? route.continue() : route.abort();
  });
  return page;
}

async function readable(page) {
  for (const selector of ["header nav", "#home h1", "#home h2", "#impact h2", "#systems .glass",
    "#experience h2", "#contact h2", "#contact a[href^='mailto:']"]) {
    const el = page.locator(selector).first();
    await el.waitFor({state:"attached"});
    assert.ok(await el.isVisible(), selector);
    assert.ok(await el.evaluate(node => {
      for (; node; node = node.parentElement) {
        if (Number(getComputedStyle(node).opacity) < 0.1) return false;
      }
      return true;
    }), "Hidden by CSS: " + selector);
  }
  assert.equal(await page.locator("#home h2").textContent(), role);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
}
async function destinations(page) {
  const email = await page.getByRole("link", { name:"Open email app" }).getAttribute("href");
  assert.equal(email, "mailto:" + address);
  const url = new URL(await page.getByRole("link", { name:"Open Gmail" }).getAttribute("href"));
  assert.equal(url.origin + url.pathname, "https://mail.google.com/mail/");
  assert.deepEqual([...url.searchParams], [["view","cm"],["fs","1"],["to",address]]);
  return page.locator("a").evaluateAll(links => links.map(el => el.href));
}

async function staticPage(viewport, delayed) {
  const page = await open(viewport, {javaScriptEnabled:delayed});
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  if (delayed) {
    await page.route(/\/_next\/.*\.js(\?.*)?$/, async route => {
      await gate;
      await route.fallback();
    });
  }
  try {
    await page.goto("/engineering", {waitUntil:delayed ? "commit" : "load"});
    await readable(page);
    await destinations(page);
    assert.equal(await page.locator("#draft-message").count(), 0);
    if (!delayed) {
      await page.screenshot({path:"reports/engineering-no-js-" + viewport.width + ".png"});
      await page.getByRole("link", {name:"Talk to me"}).click();
      assert.ok(page.url().endsWith("#contact"));
      await page.locator("footer summary").click();
      assert.ok(await page.getByText(/I don’t receive your draft/).isVisible());
    }
  } finally {
    release();
  }
  if (delayed) {
    await page.locator("#draft-message").waitFor();
    await readable(page);
  }
  await page.close();
}

async function contact(viewport) {
  const page = await open(viewport);
  // Don't modify the user's clipboard or open a mail client.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {value: {
      writeText: async text => {
        if (window.denyCopy) throw new Error("Blocked");
        window.copiedText = text;
      },
    }});
  });
  await page.goto("/engineering");
  const name = page.getByLabel("Name (optional)", {exact:true});
  const reply = page.getByLabel("Reply email (optional)", {exact:true});
  const message = page.getByLabel("Project description", {exact:true});
  const copy = page.getByRole("button", {name:"Copy draft"});
  const status = page.locator("#contact [role=status]");
  const copyAddress = page.getByRole("button", {name:"Copy email address"});
  await message.waitFor();
  await readable(page);
  const links = await destinations(page);
  await copy.click();
  assert.ok(await message.evaluate(el => el === document.activeElement));
  assert.match(await status.innerText(), /description first/);
  await name.fill("Avery Tester");
  await page.keyboard.press("Tab");
  assert.ok(await reply.evaluate(el => el === document.activeElement && getComputedStyle(el).outlineStyle !== "none"));
  await reply.fill("avery@example.test");
  await page.keyboard.press("Tab");
  assert.ok(await message.evaluate(el => el === document.activeElement));
  const body = "Can you help me track stock across two shops?\nI’m using a spreadsheet now.";
  await message.fill(body);
  for (const field of [name,reply,message]) {
    assert.ok(await field.evaluate(el => el.labels.length === 1 && el.labels[0].getClientRects().length > 0));
  }
  await page.keyboard.press("Tab");
  assert.ok(await copy.evaluate(el => el === document.activeElement));
  await page.keyboard.press("Enter");
  await status.getByText(/Draft copied/).waitFor();
  const expected = body + "\n\nAvery Tester\navery@example.test";
  assert.equal(await page.evaluate(() => window.copiedText), expected);
  assert.deepEqual(await destinations(page), links);
  assert.equal(await page.locator("#contact form").count(), 0);
  const card = page.getByRole("heading",{name:"Write a project enquiry"}).locator("..");
  await card.evaluate(el => el.scrollIntoView({behavior:"instant",block:"start"}));
  await card.screenshot({path:"reports/draft-" + viewport.width + ".png"});
  await copyAddress.click();
  assert.equal(await page.evaluate(() => window.copiedText), address);
  await page.evaluate(() => { window.denyCopy = true; });
  await copy.click();
  const manual = page.getByLabel("Text to copy manually");
  assert.equal(await manual.inputValue(), expected);
  await manual.focus();
  assert.ok(await manual.evaluate(el => el.readOnly && el.selectionEnd - el.selectionStart === el.value.length));
  await name.fill("");
  assert.equal(await manual.count(), 0);
  await reply.fill("");
  await copy.click();
  assert.equal(await manual.inputValue(), body);
  await copyAddress.click();
  assert.equal(await manual.inputValue(), address);
  assert.deepEqual(await destinations(page), links);
  assert.equal(await page.evaluate(() => document.documentElement.classList.contains("lenis")), false);
  await page.emulateMedia({reducedMotion:"no-preference"});
  await page.waitForSelector("html.lenis");
  const toggle = page.getByRole("button", {name:/3D background/});
  await toggle.waitFor();
  assert.equal(await page.locator("canvas").count(), 0);
  if (viewport.width > 1000) {
    await toggle.click();
    await page.locator("canvas").first().waitFor({timeout:30000});
    assert.equal(await toggle.getAttribute("aria-pressed"),"true");
    await toggle.click();
    await page.locator("canvas").first().waitFor({state:"detached"});
  }
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.waitForSelector("html.lenis", {state:"detached"});
  assert.equal(await toggle.count(), 0);
  await readable(page);
  assert.equal(await page.evaluate(() => JSON.stringify([localStorage,sessionStorage]).includes("Avery")), false);
  await page.close();
}

async function worksheet(viewport, paths) {
  const page = await open(viewport);
  const remote = [];
  page.on("request", r => {
    if (!r.url().startsWith("file:")) remote.push(r.url());
  });
  await page.goto(new URL("search-review.html", import.meta.url).href);
  assert.deepEqual((await page.locator("#pages th").allTextContents()).sort(), [...paths].sort());
  assert.match(await page.locator("#summary").innerText(), /23 unknown/);
  const end = page.locator("#end");
  await end.fill("2026-03-01");
  assert.equal(await page.locator("#previous").innerText(), "5 Jan 2026 – 1 Feb 2026");
  assert.equal(await page.locator("#latest").innerText(), "2 Feb 2026 – 1 Mar 2026");
  const count = label => page.getByLabel(label, { exact:true });
  const metric = name => page.locator("#metrics tr").filter({hasText:name}).first().locator("td").last();
  assert.equal(await metric("Qualified enquiries").innerText(), "Unknown");
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await end.blur();
  await page.screenshot({path:"reports/search-review-" + viewport.width + ".png",fullPage:true});
  const impressions = count("Latest Non-brand searches Impressions");
  await impressions.fill("100");
  await count("Previous Non-brand searches Impressions").fill("200");
  await count("Previous Non-brand searches Clicks").fill("10");
  await count("Latest Non-brand searches Clicks").fill("8");
  assert.equal(await metric("Click-through rate").innerText(), "+3 pp");
  await impressions.fill("4");
  assert.ok(await page.locator("#print").isDisabled());
  await impressions.fill("100");
  await count("Previous business Qualified enquiries").fill("0");
  await count("Latest business Qualified enquiries").fill("1");
  assert.equal(await metric("Qualified enquiries").innerText(), "+1");
  assert.equal(await metric("Service page visits").innerText(), "Unknown");
  const status = count("Inspection result /services/python-development");
  const date = count("Checked on /services/python-development");
  await status.selectOption("indexed");
  assert.ok(await page.locator("#print").isDisabled());
  assert.match(await page.locator("#summary").innerText(), /23 unknown/);
  await date.fill("2026-03-02");
  assert.ok(await page.locator("#print").isEnabled());
  assert.equal(await page.locator("#summary").innerText(), "1 indexed · 0 not indexed · 22 unknown");
  await status.selectOption("excluded");
  assert.equal(await page.locator("#summary").innerText(), "0 indexed · 1 not indexed · 22 unknown");
  await count("Latest business Qualified enquiries").fill("-1");
  assert.ok(await page.locator("#print").isDisabled());
  await count("Latest business Qualified enquiries").fill("1");
  await page.reload();
  assert.equal(await metric("Qualified enquiries").innerText(), "Unknown");
  assert.deepEqual(remote, []);
  await page.close();
}

async function noGraphics() {
  const page = await open(sizes[0], { reducedMotion:"no-preference" });
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type,...args) {
      if (type === "webgl2") {
        window.checkedGraphics = true;
        return null;
      }
      return get.call(this,type,...args);
    };
  });
  await page.goto("/engineering");
  await page.waitForFunction(() => window.checkedGraphics);
  assert.equal(await page.locator("canvas").count(),0);
  await readable(page);
  await page.close();
  console.log("No WebGL: static engineering page passed.");
}

async function run() {
  const api = await browser.newContext({baseURL});
  const sitemap = await (await api.request.get("/sitemap.xml")).text();
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
  assert.equal(paths.length,23);
  assert.equal((await api.request.get("/tools/search-review.html")).status(),404);
  await api.close();
  for (const size of sizes) {
    await staticPage(size,false);
    await staticPage(size,true);
    console.log(size.width + "px: no JS and delayed JS readability passed");
    await contact(size);
    console.log(size.width + "px: labels, keyboard, copy, fallback, stable links & live motion preference passed");
    await worksheet(size,paths);
    console.log(size.width + "px: private worksheet, sitemap parity, unknowns, deltas and date validation passed");
  }
  await noGraphics();
  assert.deepEqual(errors, []);
  for (const item of requests) {
    assert.doesNotMatch(item, /Avery|avery(@|%40)|example\.test|track(\+|%20| )stock|googletagmanager|google-analytics|cdn\.jsdelivr/i);
  }
  console.log("No observed draft or GA requests; private worksheet not served.");
}
try { await run(); } finally { await browser.close(); }
