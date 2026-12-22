import assert from "node:assert/strict";
import { chromium } from "playwright";

const local = new URL(process.argv[2] || "http://127.0.0.1:4176");
assert.ok(["localhost", "127.0.0.1"].includes(local.hostname));
const baseURL = local.origin;
const production = "https://buildwithkeshav.com";
const services = ["web-development", "python-development", "business-software", "ecommerce", "qa-automation"];
const stories = ["qa-automation", "auditready-hrms", "devsecops", "ai-development"];
const routes = ["/", "/engineering", "/work/himandi", "/services", "/faq",
  "/examples", "/examples/websites", "/agencies", "/guides", "/guides/inventory", "/guides/duplicate-payments",
  "/guides/when-to-use-a-crm", "/guides/excel-automation", "/guides/online-booking", "/guides/ai-or-automation",
  ...services.map(s => "/services/" + s), ...stories.map(s => "/work/" + s)];
const browser = await chromium.launch();

try {
  const plain = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await plain.route("**/*", route => new URL(route.request().url()).origin === baseURL
    ? route.continue() : route.abort());
  const robots = await plain.request.get("/robots.txt");
  assert.ok((await robots.text()).includes("Sitemap: " + production + "/sitemap.xml"));
  const sitemap = await plain.request.get("/sitemap.xml");
  const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(urls.sort(), routes.map(path => new URL(path, production).href.replace(/\/$/, "")).sort());
  const guide = await plain.request.get("/llms.txt");
  assert.equal(guide.status(), 200);
  assert.match(guide.headers()["content-type"], /^text\/plain/);
  const guideText = await guide.text();
  const guideLinks = Array.from(guideText.matchAll(/\]\((https:[^)]+)\)/g), m => new URL(m[1]));
  assert.ok(guideLinks.every(url => url.origin === production && routes.includes(url.pathname)));
  assert.deepEqual(new Set(guideLinks.map(url => url.pathname)), new Set(routes));
  assert.match(guideText, /Prototype/);
  const titles = new Set(), descriptions = new Set(), ids = new Map(), links = new Map();
  const cards = new Set();
  for (const path of routes) {
    const response = await plain.goto(path);
    assert.equal(response.status(), 200, path);
    assert.doesNotMatch(response.headers()["x-robots-tag"] || "", /noindex/i);
    assert.equal(await plain.locator('meta[name=robots]').getAttribute("content"), "index, follow");
    assert.equal(await plain.locator("h1").count(), 1);
    const canonical = await plain.locator("link[rel=canonical]").getAttribute("href");
    assert.equal(new URL(canonical).href, new URL(path, production).href);
    assert.equal(new URL(await plain.locator('meta[property="og:url"]').getAttribute("content")).href, new URL(canonical).href);
    const og = name => plain.locator('meta[property="og:image' + name + '"]').getAttribute("content");
    const twitter = name => plain.locator('meta[name="twitter:image' + name + '"]').getAttribute("content");
    const image = new URL(await og(""));
    assert.equal(image.origin, production);
    assert.equal(await twitter(""), image.href);
    const alt = await og(":alt");
    assert.ok(alt && alt.includes("Keshav Sharma"), path);
    assert.equal(await twitter(":alt"), alt);
    assert.equal(await og(":width"), "1200");
    assert.equal(await og(":height"), "630");
    assert.ok(!cards.has(image.pathname), path);
    cards.add(image.pathname);
    const preview = await plain.request.get(image.pathname + image.search, {maxRedirects:0});
    assert.equal(preview.status(), 200, path);
    assert.match(preview.headers()["content-type"], /^image\/png/);
    const bytes = await preview.body();
    assert.ok(bytes.length < 5_000_000 && bytes.length > 1000);
    assert.equal(bytes.subarray(1,4).toString(), "PNG");
    assert.equal(bytes.readUInt32BE(16), 1200);
    assert.equal(bytes.readUInt32BE(20), 630);
    const title = await plain.title();
    const description = await plain.locator("meta[name=description]").getAttribute("content");
    assert.ok(title && description && !titles.has(title) && !descriptions.has(description), path);
    titles.add(title);
    descriptions.add(description);
    ids.set(path, new Set(await plain.locator("[id]").evaluateAll(nodes => nodes.map(n => n.id))));
    links.set(path, await plain.locator("a[href]").evaluateAll(nodes => nodes.map(a => a.href)));
    const content = await plain.locator("main").innerText();
    assert.equal(await plain.locator("footer summary").filter({ hasText: "Privacy and enquiries" }).count(), 1, path);
    if (path === "/") {
      assert.match(content, /freelance full-stack developer/i);
      assert.match(content, /front end.*Python back end.*deployment/is);
      const schema = await plain.locator('script[type="application/ld+json"]').evaluateAll(
        nodes => nodes.map(node => JSON.parse(node.textContent)));
      assert.equal(schema.find(s => s["@type"] === "WebSite").creator["@id"],
        schema.find(s => s["@type"] === "Person")["@id"]);
      assert.equal(await plain.locator('link[type="text/plain"]').getAttribute("href"), production + "/llms.txt");
    }
    if (path.startsWith("/services/")) {
      const schema = JSON.parse(await plain.locator('script[type="application/ld+json"]').textContent());
      assert.equal(schema["@type"], "Service");
      assert.equal(schema.name, await plain.locator("h1").innerText());
      assert.equal(schema.url, canonical);
      assert.equal(await plain.locator("main details").count(), 2);
    }
    if (path === "/services/python-development") {
      const check = plain.locator("#checkout-check");
      assert.match(await check.innerText(), /one paid order/);
      assert.match(await check.innerText(), /No live charges/);
      assert.equal(await check.locator("a").getAttribute("href"), "/work/himandi");
      assert.match(alt, /Django/);
    }
    if (path === "/work/qa-automation") assert.match(alt, /Excel/);
    if (path === "/examples") assert.equal(await plain.locator("main select:disabled").count(), 10);
    assert.doesNotMatch(content, /10M\+|10 million transactions|70%|80% reduction|tripled throughput/i);
    if (path === "/faq") {
      assert.equal(await plain.locator("main details").count(), 17);
      const answers = await plain.locator("main details p").allTextContents();
      assert.ok(answers.every(answer => answer.trim().length > 40));
      for (const example of ["Django", "Cashfree", "Excel", "HRMS", "remote freelance"]) {
        assert.ok(answers.some(answer => answer.includes(example)), example);
      }
    }
    if (path.startsWith("/work/") && path !== "/work/himandi") {
      assert.match(content, /The problem/);
      assert.match(content, /How I built it/);
    }
  }
  const reachable = new Set(["/"]);
  for (const path of reachable) {
    for (const link of links.get(path)) {
      const { origin, pathname, hash } = new URL(link);
      if (origin !== baseURL || !routes.includes(pathname)) continue;
      if (hash) assert.ok(ids.get(pathname).has(hash.slice(1)), path + " -> " + link);
      reachable.add(pathname);
    }
  }
  assert.equal(reachable.size, routes.length, "orphan sitemap page");
  for (const path of ["/services/nonexistent", "/work/nonexistent", "/guides/nonexistent"]) {
    assert.equal((await plain.request.get(path)).status(), 404, path);
  }
  for (const path of ["/demos/apex-finish", "/demos/apex-finish/estimate", "/demos/dar-and-dune"]) {
    assert.match((await plain.request.get(path)).headers()["x-robots-tag"], /noindex/);
  }
  console.log(routes.length + " sitemap pages: links, metadata, project evidence and services readable without JavaScript");
  await plain.close();

  for (const width of [320, 390, 768, 1440]) {
    const page = await browser.newPage({ baseURL, viewport: { width, height: 860 }, hasTouch: width < 800 });
    await page.route("**/*", route => new URL(route.request().url()).origin === baseURL
      ? route.continue() : route.abort());
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.setDefaultTimeout(8000);
    await page.goto("/");
    await page.getByRole("link", { name: "Services", exact: true }).click();
    await page.waitForURL("**/services");
    await page.getByRole("link", { name: /Python development/ }).click();
    await page.waitForURL("**/services/python-development");
    await page.getByText("Can you work with an existing app?").click();
    assert.ok(await page.getByText(/I can review how it works/).isVisible());
    await page.getByRole("link", { name: /Inside the FastAPI tool/ }).click();
    await page.waitForURL("**/work/qa-automation");
    await page.getByRole("button", { name: "Bugs", exact: true }).click();
    await page.locator('img[src="/qa-bugs.png"]').evaluate(img => img.decode());
    await page.getByRole("link", { name: "Project FAQs" }).click();
    await page.waitForURL("**/faq");
    await page.locator("main summary").first().click();
    assert.ok(await page.locator("main details[open] p").isVisible());
    await page.getByText("Ask about your project").click();
    await page.waitForURL("**/faq#contact");
    for (const path of routes.filter(p => p !== "/engineering")) {
      await page.goto(path);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.querySelectorAll("main img")].map(img => {
          img.loading = "eager";
          return img.decode();
        }));
      });
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), path + " overflows at " + width);
    }
    assert.deepEqual(errors, []);
    console.log(width + "px: service > FAQ > project gallery > contact, images and layout passed");
    await page.close();
  }
} finally {
  await browser.close();
}
