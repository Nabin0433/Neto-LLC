import { chromium } from "playwright";
import fs from "node:fs/promises";
const base = process.env.QA_BASE_URL || "http://localhost:3000";
const out = "artifacts/redesign/after";
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch();
const report = [];
for (const [width, height] of [
  [390, 844],
  [768, 1024],
  [1440, 900],
  [1920, 1080],
]) {
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: "reduce",
  });
  const errors = [],
    failed = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) failed.push({ url: r.url(), status: r.status() });
  });
  await page.goto(`${base}/?visual=static`, { waitUntil: "networkidle" });
  await page.screenshot({ path: `${out}/hero-${width}.png` });
  for (const section of [
    "about",
    "ecosystem",
    "products",
    "work",
    "capabilities",
    "vision",
    "contact",
  ]) {
    await page.locator(`#${section}`).scrollIntoViewIfNeeded();
    await page.screenshot({ path: `${out}/${section}-${width}.png` });
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  const style = await page.addStyleTag({
    content:
      ".navbar{position:absolute!important}.phone-sticky{position:relative!important;top:0!important}.skip-link{display:none!important}",
  });
  await page.screenshot({ path: `${out}/home-${width}.png`, fullPage: true });
  await style.evaluate((e) => e.remove());
  const routes = [];
  for (const route of [
    "about",
    "ecosystem",
    "products",
    "work",
    "contact",
    "privacy",
    "legal",
  ]) {
    const r = await page.goto(`${base}/${route}?visual=static`, {
      waitUntil: "networkidle",
    });
    // Load all lazy images before taking an overview.
    await page.evaluate(async () => {
      for (const img of document.images) {
        img.loading = "eager";
      }
      await Promise.all(
        [...document.images].map((i) => i.decode().catch(() => {})),
      );
      window.scrollTo(0, 0);
    });
    const style = await page.addStyleTag({
      content:
        ".navbar{position:absolute!important}.phone-sticky{position:relative!important;top:0!important}.skip-link{display:none!important}",
    });
    await page.screenshot({
      path: `${out}/${route}-page-${width}.png`,
      fullPage: true,
    });
    await style.evaluate((e) => e.remove());
    routes.push({
      route,
      status: r.status(),
      h1: await page.locator("h1").innerText(),
      overflow: await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      canonical: await page
        .locator('link[rel="canonical"]')
        .getAttribute("href"),
    });
  }
  report.push({ width, height, errors, failed, routes });
  await page.close();
}
const scene = await browser.newPage({ viewport: { width: 1440, height: 900 } });
const errors = [];
scene.on("pageerror", (e) => errors.push(e.message));
await scene.goto(base);
await scene.locator(".hero .scene-ready").waitFor({ timeout: 30000 });
await scene.screenshot({ path: `${out}/hero-webgl-1440.png` });
await scene.locator("#ecosystem").scrollIntoViewIfNeeded();
for (const name of ["Neto Tech", "Neto Digital", "Neto Group App"]) {
  await scene.getByRole("tab", { name }).click();
  await scene.waitForTimeout(2000);
  await scene.screenshot({
    path: `${out}/world-${name.toLowerCase().replaceAll(" ", "-")}.png`,
  });
}
await fs.writeFile(
  "artifacts/redesign/visual-qa.json",
  JSON.stringify({ viewports: report, webglErrors: errors }, null, 2),
);
console.log(
  JSON.stringify(
    {
      screenshots: 4 * 16 + 4,
      viewports: report.map((r) => ({
        width: r.width,
        errors: r.errors,
        failed: r.failed,
        overflow: r.routes.filter((p) => p.overflow),
      })),
      webglErrors: errors,
    },
    null,
    2,
  ),
);
await browser.close();
