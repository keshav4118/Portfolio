import assert from "node:assert/strict";
import { chromium } from "playwright";

// Run against a local production build. Never visit the shop or open a mail client.
const baseURL = process.argv[2] || "http://127.0.0.1:4176";
const browser = await chromium.launch();
const rajat = "https://rajat-rathore-portfolio.netlify.app/";
const software = [
  ["Generic QA Automation Tool", "qa-platform"],
  ["Autonomous AI Development Pipeline", "agents"],
  ["AuditReady HRMS", "hrms"],
  ["DevSecOps Pipeline", "devsecops"],
];

const galleries = {
  "qa-platform": ["Overview:qa-overview.png", "Test runs:qa-runs.png", "Bugs:qa-bugs.png"],
  agents: ["Plan:ai-plan.svg", "Files:ai-guard.svg", "Guide:ai-guide.svg"],
  hrms: ["Payroll:hrms-payroll.png", "Approvals:hrms-approvals.png", "Audit:hrms-audit.png"],
  devsecops: ["Checks:release-checks.svg", "Decision:release-gate.svg", "Reports:release-reports.svg"],
};

async function checkScreens(container, id) {
  const gallery = container.getByRole("figure", { name: /screenshots|illustrations/ });
  for (const view of galleries[id]) {
    const [name, asset] = view.split(":");
    const button = gallery.getByRole("button", { name, exact: true });
    await button.click();
    await gallery.locator(`img[src="/${asset}"]`).evaluate(img => img.decode());
    assert.equal(await button.getAttribute("aria-pressed"), "true");
    assert.equal(await gallery.getByRole("link").getAttribute("href"), "/" + asset);
    assert.match(await gallery.innerText(), asset.endsWith(".png") ? /Demo data/ : /Illustrated example/);
    assert.ok(await gallery.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
  }
}

async function checkSoftware(page, width) {
  const cards = page.locator("#software article");
  assert.equal(await cards.count(), software.length);
  assert.match(await page.locator("#software").innerText(), /prototype/i);
  for (const [name, id] of software) {
    const card = cards.filter({ has: page.getByRole("heading", { name, exact: true }) });
    const kind = ["hrms", "qa-platform"].includes(id) ? "screenshots" : "illustrations";
    const image = card.getByRole("img");
    assert.equal(await image.getAttribute("src"), "/" + galleries[id][0].split(":")[1]);
    assert.ok(await image.isVisible());
    assert.ok(await image.evaluate(img => {
      const frame = img.parentElement.getBoundingClientRect();
      const box = img.getBoundingClientRect();
      return box.top >= frame.top && box.bottom <= frame.bottom;
    }), name + " cover is clipped");
    const preview = card.getByRole("link", { name: "View " + name + " " + kind });
    if (width < 1000) await preview.tap();
    else await preview.click();
    const popup = page.getByRole("dialog", { name: name + " " + kind });
    await checkScreens(popup, id);
    if (width < 1000) await popup.getByRole("button", { name: /Close/ }).tap();
    else await page.keyboard.press("Escape");
    await popup.waitFor({ state: "hidden" });
    const link = card.locator('a[href^="/engineering#"]');
    assert.equal(await link.getAttribute("href"), "/engineering#" + id);
    if (width !== 390 && width !== 1440) continue;
    if (width === 390) await link.tap();
    else await link.click();
    await page.waitForURL("**/engineering#" + id);
    const target = page.locator("#" + id);
    await target.getByRole("heading", { name, exact: true }).waitFor();
    await page.waitForFunction(key => {
      const rect = document.getElementById(key).querySelector("h3").getBoundingClientRect();
      return rect.top >= 0 && rect.bottom <= innerHeight;
    }, id, { timeout: 5000 });
    await target.getByRole("button", { name: /case study/i }).click();
    const dialog = page.getByRole("dialog", { name: name + " case study" });
    await dialog.getByRole("heading", { name: "Outcome" }).waitFor();
    await checkScreens(dialog, id);
    if (id === "agents") assert.doesNotMatch(await dialog.innerText(), /self-healing|ChromaDB|Git checkpoint|Eight agent/i);
    if (id === "qa-platform") {
      assert.match(await dialog.innerText(), /246 passing backend tests/);
      assert.doesNotMatch(await dialog.innerText(), /61\/61|ZAP|sqlmap|Ollama/);
    }
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.goBack();
    await page.waitForURL(new URL("/", baseURL).href);
  }
  console.log(`Software project links${width === 390 || width === 1440 ? " and case studies" : ""} passed at ${width}px`);
}

async function checkPreviews(page, width) {
  for (const name of ["Rajat Rathore", "Keshav Sharma"]) {
    const preview = page.getByRole("group", { name: name + " portfolio preview" });
    const desktop = preview.getByRole("radio", { name: "Desktop" });
    const phone = preview.getByRole("radio", { name: "Phone" });
    assert.ok(await desktop.isChecked());
    assert.equal(await preview.getByRole("img").count(), 1);
    if (width < 1000) await phone.tap();
    else await phone.click();
    assert.ok(await phone.isChecked());
    assert.ok(await preview.getByRole("img", { name: /on a phone/ }).isVisible());
    await preview.getByRole("img").evaluate(img => img.decode());
    assert.equal(await preview.getByRole("img", { name: /on desktop/ }).count(), 0);
    if (width === 1440) {
      await phone.press("ArrowLeft");
      assert.ok(await desktop.isChecked());
      await desktop.press("ArrowRight");
    }
  }
  assert.equal(await page.getByRole("radio", { name: "Phone", checked: true }).count(), 2);
  await page.locator("#portfolios").screenshot({ path: `reports/phones-${width}.png` });
}

try {
  for (const width of [320, 390, 768, 1440]) {
    const page = await browser.newPage({
      baseURL, viewport: { width, height: 900 }, hasTouch: width < 1000,
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => {
      if (m.type() === "error") errors.push(m.text());
    });

    async function review(name) {
      await page.evaluate(() => document.fonts.ready);
      const photo = page.getByRole("img", { name: /HIM&I/ });
      await photo.evaluate(img => img.decode());
      await page.screenshot({ path: `reports/${name}-${width}.png`, fullPage: true });
      assert.doesNotMatch(await page.locator("body").innerText(), /leados|find(ing)? businesses/i);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.getByRole("link", { name: "Visit the store" }).getAttribute("href"), "https://www.himandi.in/");
      const overflow = await page.evaluate(() => [...document.querySelectorAll("main *, header *, footer *")]
        .filter(el => !el.classList.contains("pointer-events-none") && el.getBoundingClientRect().right > innerWidth + 1)
        .map(el => el.tagName));
      assert.deepEqual(overflow, [], name + " overflows at " + width);
    }

    await page.goto("/");
    assert.doesNotMatch(await page.locator("#work").innerText(), /bancapp|reconsyde/i);
    assert.match(await page.locator("#previous-employment").innerText(), /ReconSyde/);
    for (const [name, url] of [["Visit BancApp", "https://bancapp.in/"], ["Visit ReconSyde", "https://www.reconsyde.io/"]]) {
      assert.equal(await page.getByRole("link", { name }).getAttribute("href"), url);
    }
    assert.equal(await page.getByRole("link", { name: "Visit Rajat’s portfolio" }).getAttribute("href"), rajat);
    assert.equal(await page.locator("main img").count(), 7 + software.length);
    for (const img of await page.locator("main img").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(el => el.decode());
    }
    assert.equal(await page.locator("script[type='application/ld+json']").first().evaluate(el => "worksFor" in JSON.parse(el.textContent)), false);
    await review("home");
    await checkPreviews(page, width);
    await checkSoftware(page, width);
    await page.getByRole("link", { name: "Read the case study", exact: true }).click();
    await page.waitForURL("**/work/himandi");
    await review("himandi");
    await page.getByText("Technical notes and release tests", { exact: true }).click();
    assert.ok(await page.getByText(/718 backend tests and 63 browser tests/).isVisible());
    await page.getByRole("link", { name: /Back to my work/ }).click();
    await page.waitForURL("**/#work");
    await page.getByRole("link", { name: "Get in touch" }).click();
    await page.waitForURL("**/#contact");
    const contact = page.locator("#contact");
    assert.equal(await contact.count(), 1);
    await page.getByRole("button", { name: "Copy draft" }).waitFor();
    assert.ok(await contact.getByRole("heading", { name: "Get in touch" }).isVisible());
    assert.ok(await contact.getByLabel("Project description").isVisible());
    assert.equal(await page.locator("footer").getAttribute("id"), "site-footer");
    assert.deepEqual(errors, []);
    if (width === 390 || width === 1440) {
      await page.getByRole("link", { name: "Review my contribution", exact: true }).click();
      await page.waitForURL("**/engineering#flagship");
      const gallery = page.locator("#flagship figure");
      assert.equal(await gallery.locator("img").count(), 2);
      await gallery.locator("img").evaluateAll(imgs => Promise.all(imgs.map(img => img.decode())));
      assert.equal(await gallery.locator("a").getAttribute("href"), "https://www.reconsyde.io/reconcilation.html");
      assert.equal(await page.locator("#experience").getByText("Current", { exact: true }).count(), 0);
      assert.equal(await page.locator('#impact a[href="https://bancapp.in/"]').count(), 1);
      assert.doesNotMatch(await page.locator("#systems").innerText(), /bancapp|reconsyde/i);
      assert.match(await page.locator("#flagship").innerText(), /previous employment/i);
      assert.equal(await page.locator(`#systems a[href="${rajat}"]`).count(), 1);
      assert.doesNotMatch(await page.locator("main").innerText(), /leados|find(ing)? businesses/i);
      assert.ok(await gallery.evaluate(el => el.getBoundingClientRect().right <= innerWidth));
      await gallery.screenshot({ path: `reports/reconsyde-${width}.png` });
      assert.deepEqual(errors, []);
      console.log(`BancApp, ReconSyde and previous role passed at ${width}px`);
    }
    await page.close();
    console.log(`Home, shop story and contact passed at ${width}px`);
  }

  const page = await browser.newPage({ baseURL, reducedMotion: "reduce" });
  page.setDefaultTimeout(12000);
  await page.goto("/");
  await page.getByRole("link", { name: "Explore the engineering side" }).click();
  await page.waitForURL("**/engineering");
  await page.locator("#systems").waitFor();
  await page.getByRole("link", { name: "Read the case study", exact: true }).click();
  await page.waitForURL("**/work/himandi");
  await page.goto("/?view=engineer");
  await page.waitForURL("**/engineering?view=engineer");
  assert.doesNotMatch(await page.locator("main").innerText(), /leados|find(ing)? businesses/i);
  await page.getByRole("link", { name: "Back to portfolio" }).click();
  await page.waitForURL(new URL("/", baseURL).href);
  console.log("Engineering links and legacy view redirect passed");

  const motion = await browser.newPage({ baseURL, reducedMotion: "no-preference" });
  motion.setDefaultTimeout(8000);
  await motion.goto("/");
  const eyes = motion.locator("h1 svg g").last();
  await motion.locator("h1").hover();
  await motion.waitForFunction(() => document.querySelector("h1 svg g:last-child").style.transform);
  await motion.mouse.move(0, 0);
  assert.equal(await eyes.evaluate(el => el.style.transform), "");
  const controls = motion.locator("#portfolios fieldset").first();
  const small = controls.getByRole("radio", { name: "Phone" });
  const large = controls.getByRole("radio", { name: "Desktop" });
  await small.click();
  await large.click();
  await small.click();
  await controls.evaluate(el => Promise.all(el.getAnimations({ subtree: true }).map(a => a.finished)));
  assert.ok(await controls.getByRole("img", { name: /on a phone/ }).isVisible());
  await small.press("ArrowLeft");
  assert.ok(await large.isChecked());
  assert.equal(await controls.evaluate(el => el.getAnimations({ subtree: true }).length), 0);
  await motion.emulateMedia({ reducedMotion: "reduce" });
  await motion.locator("h1").hover();
  assert.equal(await eyes.evaluate(el => el.style.transform), "");
  console.log("Pointer feedback, rapid switching, keyboard and reduced motion passed");

  const plain = await browser.newPage({ baseURL, javaScriptEnabled: false, reducedMotion: "reduce" });
  await plain.goto("/");
  await plain.getByRole("radio", { name: "Phone" }).first().click();
  assert.ok(await plain.getByRole("img", { name: "Rajat Rathore’s portfolio on a phone" }).isVisible());
  await plain.getByRole("link", { name: "Projects", exact: true }).click();
  await plain.waitForURL("**/#work");
  await plain.getByRole("link", { name: "Software & automation" }).click();
  await plain.waitForURL("**/#software");
  for (const [name, id] of software) {
    const preview = plain.getByRole("link", { name: "View " + name, exact: false });
    assert.equal(await preview.getAttribute("href"), "/" + galleries[id][0].split(":")[1]);
  }
  await plain.locator("#software article").first().waitFor();
  assert.equal(await plain.locator("#software img").count(), software.length);
  console.log("Preview and project navigation without JavaScript passed");
} finally {
  await browser.close();
}
