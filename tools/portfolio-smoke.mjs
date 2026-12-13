import assert from "node:assert/strict";
import { chromium } from "playwright";

// Run against a local production build. Never visit the shop or open a mail client.
const baseURL = process.argv[2] || "http://127.0.0.1:4176";
const browser = await chromium.launch();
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
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.getByRole("link", { name: "Visit the store" }).getAttribute("href"), "https://www.himandi.in/");
      const overflow = await page.evaluate(() => [...document.querySelectorAll("main *, header *, footer *")]
        .filter(el => el.getBoundingClientRect().right > innerWidth + 1)
        .map(el => el.tagName));
      assert.deepEqual(overflow, [], name + " overflows at " + width);
    }

    await page.goto("/");
    await review("home");
    await page.getByRole("link", { name: "Read the case study", exact: true }).click();
    await page.waitForURL("**/work/himandi");
    await review("himandi");
    await page.locator("summary").click();
    assert.ok(await page.getByText(/718 backend tests and 63 browser tests/).isVisible());
    await page.getByRole("link", { name: /Back to my work/ }).click();
    await page.waitForURL("**/#work");
    await page.getByRole("link", { name: "Get in touch" }).click();
    await page.waitForURL("**/#contact");
    assert.match(await page.locator("footer a").first().getAttribute("href"), /^mailto:/);
    assert.deepEqual(errors, []);
    await page.close();
    console.log(`Home, shop story and contact passed at ${width}px`);
  }

  const page = await browser.newPage({ baseURL, reducedMotion: "reduce" });
  page.setDefaultTimeout(12000);
  await page.goto("/");
  await page.getByRole("link", { name: "More about LeadOS" }).click();
  await page.waitForURL("**/engineering#leados");
  await page.locator("#leados").waitFor();
  await page.getByRole("link", { name: "Read the case study", exact: true }).click();
  await page.waitForURL("**/work/himandi");
  await page.goto("/?view=engineer");
  await page.waitForURL("**/engineering?view=engineer");
  await page.getByRole("link", { name: "Back to portfolio" }).click();
  await page.waitForURL(new URL("/", baseURL).href);
  console.log("Engineering links and legacy view redirect passed");
} finally {
  await browser.close();
}
