import { chromium } from "playwright";
import fs from "node:fs/promises";
const browser = await chromium.launch();
const report = {
  measuredAt: "2026-12-06",
  environment:
    "Local production build, headless Chromium on this workstation; no mobile CPU/network throttling. Not field performance.",
  pages: [],
  links: [],
};
for (const [width, height] of [
  [390, 844],
  [1440, 900],
]) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [],
    warnings = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
    if (m.type() === "warning") warnings.push(m.text());
  });
  await page.addInitScript(() => {
    window.__netoVitals = { lcp: 0, cls: 0 };
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) window.__netoVitals.lcp = e.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });
    new PerformanceObserver((list) => {
      for (const e of list.getEntries())
        if (!e.hadRecentInput) window.__netoVitals.cls += e.value;
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle" });
  if (width > 700)
    await page.locator(".hero .scene-ready").waitFor({ timeout: 20000 });
  const frames = await page.evaluate(
    () =>
      new Promise((resolve) => {
        const intervals = [];
        let last = 0;
        function frame(t) {
          if (last) intervals.push(t - last);
          last = t;
          if (intervals.length < 120) requestAnimationFrame(frame);
          else {
            intervals.sort((a, b) => a - b);
            resolve({
              medianMs: intervals[60],
              p95Ms: intervals[114],
              over50ms: intervals.filter((n) => n > 50).length,
              samples: intervals.length,
            });
          }
        }
        requestAnimationFrame(frame);
      }),
  );
  const metrics = await page.evaluate(() => ({
    ...window.__netoVitals,
    resources: performance.getEntriesByType("resource").map((r) => ({
      name: r.name.replace(location.origin, ""),
      bytes: r.transferSize,
      type: r.initiatorType,
    })),
    canvases: [...document.querySelectorAll("canvas")].map((c) => ({
      width: c.width,
      height: c.height,
      cssWidth: c.clientWidth,
      cssHeight: c.clientHeight,
    })),
    heroHeight: document.querySelector(".hero").clientHeight,
  }));
  report.pages.push({ width, height, metrics, frames, errors, warnings });
  if (width === 1440) {
    const urls = await page
      .locator('main a[href^="https://"]')
      .evaluateAll((nodes) => [...new Set(nodes.map((n) => n.href))]);
    const checks = await Promise.all(
      urls.map(async (url) => {
        try {
          const r = await page.request.get(url, { timeout: 20000 });
          return { url, status: r.status(), final: r.url() };
        } catch (e) {
          return { url, error: e.message };
        }
      }),
    );
    report.links = checks;
  }
  await page.close();
}
const page = await browser.newPage();
for (const path of ["/robots.txt", "/sitemap.xml", "/opengraph-image"]) {
  const r = await page.request.get(`http://localhost:3000${path}`);
  await fs.writeFile(
    `artifacts/redesign/${path === "/opengraph-image" ? "social-preview.png" : path.slice(1)}`,
    await r.body(),
  );
}
await fs.writeFile(
  "artifacts/redesign/performance-and-links.json",
  JSON.stringify(report, null, 2),
);
console.log(
  JSON.stringify(
    {
      pages: report.pages.map((p) => ({
        width: p.width,
        lcp: p.metrics.lcp,
        cls: p.metrics.cls,
        frames: p.frames,
        errors: p.errors,
        warnings: p.warnings,
      })),
      links: report.links,
    },
    null,
    2,
  ),
);
await browser.close();
