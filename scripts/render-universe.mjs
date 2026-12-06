// Render fallback assets from the real scene (start the local app first).
import { chromium } from "playwright";
import sharp from "sharp";
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
});
await page.goto("http://localhost:3000/");
await page.locator(".hero .scene-ready").waitFor({ timeout: 30000 });
await page.addStyleTag({
  content:
    ".navbar,.hero-copy,.hero-bottom,.scene-bottom,nextjs-portal{visibility:hidden!important}.hero-universe:after{display:none!important}",
});
await page.waitForTimeout(600);
await page
  .locator(".hero canvas")
  .screenshot({ path: "/tmp/neto-universe-clean.png" });
await sharp("/tmp/neto-universe-clean.png")
  .resize(1600)
  .webp({ quality: 90 })
  .toFile("public/images/universe/universe-cinematic.webp");
await page.locator("#ecosystem").scrollIntoViewIfNeeded();
await page.locator(".ecosystem-art.scene-ready").waitFor();
for (const [id, name] of [
  ["technology", "Neto Tech"],
  ["digital", "Neto Digital"],
  ["platform", "Neto Group App"],
]) {
  await page.getByRole("tab", { name }).click();
  await page.waitForTimeout(3000);
  await page
    .locator(".ecosystem-scene canvas")
    .screenshot({ path: `/tmp/neto-${id}-clean.png` });
  await sharp(`/tmp/neto-${id}-clean.png`)
    .resize(1100)
    .webp({ quality: 90 })
    .toFile(`public/images/universe/${id}-cinematic.webp`);
}
await sharp("public/images/universe/universe-cinematic.webp")
  .png()
  .toFile("public/images/universe/social-universe.png");
await browser.close();
console.log("Rendered four scene fallback assets");
