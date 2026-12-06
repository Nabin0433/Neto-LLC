import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("neto-entered", "1"));
});
test("homepage content, metadata, local assets and no runtime errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const broken: string[] = [];
  page.on("response", (r) => {
    if (r.status() >= 400) broken.push(r.url());
  });
  await page.goto("/?visual=static");
  await expect(page).toHaveTitle(
    "Neto LLC | Technology, Creativity & Digital Innovation",
  );
  await expect(page.locator("h1")).toHaveCount(1);
  for (const id of [
    "home",
    "about",
    "ecosystem",
    "products",
    "capabilities",
    "vision",
    "contact",
  ])
    await expect(page.locator(`#${id}`)).toBeAttached();
  await page.locator("#contact").scrollIntoViewIfNeeded();
  await expect(page.locator(".contact-form")).toBeVisible();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://netollc.com",
  );
  expect(errors).toEqual([]);
  expect(broken).toEqual([]);
});
test("planet tabs support selection and keyboard navigation without WebGL", async ({
  page,
}) => {
  await page.goto("/?visual=static#ecosystem");
  const digital = page.getByRole("tab", { name: "Neto Digital" });
  await digital.click();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Turning Creativity Into Growth.",
  );
  await digital.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Neto Group App" })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Your World. Connected.",
  );
  await page.getByRole("tab", { name: "Neto Group App" }).press("Home");
  await expect(page.getByRole("tabpanel")).toContainText(
    "Engineering the Digital Future.",
  );
});
test("hero world buttons select the matching ecosystem venture", async ({
  page,
}) => {
  await page.goto("/?visual=static");
  await page
    .locator(".hero-worlds")
    .getByRole("button", { name: "Neto Digital" })
    .click();
  await expect(page.getByRole("tab", { name: "Neto Digital" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page).toHaveURL(/visual=static/);
});
for (const width of [320, 390, 768, 1440, 2560])
  test(`responsive layout has no horizontal overflow at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/?visual=static");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    await page.locator("#contact").scrollIntoViewIfNeeded();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
    if (width === 390) {
      await page.screenshot({ path: "test-results/mobile-contact.png" });
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: "test-results/mobile-home.png" });
    }
    if (width === 1440) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: "test-results/desktop-home.png" });
    }
  });
test("mobile menu locks scroll, traps focus and closes with Escape", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/?visual=static");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe(
    "hidden",
  );
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link", { name: "06 Contact" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(toggle).toBeFocused();
  expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
  await toggle.click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: "02 About" })
    .click();
  await expect(dialog).toHaveCount(0);
  await expect(page).toHaveURL(/#about/);
});
test("reduced motion skips intro and WebGL", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".intro")).toHaveCount(0);
  await expect(page.locator(".webgl-layer")).toHaveCount(0);
  await expect(page.locator(".hero .universe-fallback")).toBeVisible();
  expect(
    await page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    ),
  ).toBe("auto");
});
test("WebGL failure preserves the fallback and venture controls", async ({
  page,
}) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = (() =>
      null) as typeof HTMLCanvasElement.prototype.getContext;
  });
  await page.goto("/");
  await expect(page.locator(".hero .universe-fallback")).toBeVisible();
  await page.getByRole("tab", { name: "Neto Digital" }).click();
  await expect(page.getByRole("tabpanel")).toContainText(
    "Turning Creativity Into Growth.",
  );
});
test("WebGL scene initializes without shader or hydration errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/");
  await expect(page.locator(".hero .webgl-layer canvas")).toBeVisible({
    timeout: 20000,
  });
  await expect(page.locator(".hero .scene-ready")).toHaveCount(1);
  await expect(page.locator(".hero .universe-fallback")).toHaveCSS(
    "opacity",
    "0",
  );
  await page.screenshot({
    path: "test-results/desktop-webgl.png",
    fullPage: true,
  });
  expect(errors).toEqual([]);
});
test("form validates fields and focuses the first invalid field", async ({
  page,
}) => {
  await page.goto("/contact?visual=static");
  await page.getByRole("button", { name: "Start a Conversation" }).click();
  await expect(page.getByLabel("Name", { exact: true })).toBeFocused();
  await expect(page.locator("#name-error")).toBeVisible();
  await expect(page.locator("#email-error")).toBeVisible();
  await expect(page.locator("#message-error")).toBeVisible();
});
async function fillContact(page: import("@playwright/test").Page) {
  await page.getByLabel("Name", { exact: true }).fill("Website Test");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page
    .getByLabel("Organization", { exact: true })
    .fill("Test Organization");
  await page.getByLabel("I'm interested in").selectOption("technology");
  await page
    .getByLabel("Tell us about your idea")
    .fill("A synthetic test inquiry for the website contact form.");
}
test("form displays real unavailable response without fake success", async ({
  page,
}) => {
  await page.goto("/contact?visual=static");
  await fillContact(page);
  await page.getByRole("button", { name: "Start a Conversation" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Contact is temporarily unavailable.",
  );
  await expect(page.getByRole("status")).not.toContainText("delivered");
});
test("form loading, provider failure and successful delivery UI", async ({
  page,
}) => {
  await page.goto("/contact?visual=static");
  await page.route("**/api/contact", async (route) => {
    await route.fulfill({
      status: 502,
      json: {
        error: "Your message could not be delivered. Please try again later.",
      },
    });
  });
  await fillContact(page);
  await page.getByRole("button", { name: "Start a Conversation" }).click();
  await expect(page.getByRole("status")).toContainText(
    "could not be delivered",
  );
  await page.unroute("**/api/contact");
  await page.route("**/api/contact", async (route) => {
    await route.fulfill({ status: 200, json: { success: true } });
  });
  await page.getByRole("button", { name: "Start a Conversation" }).click();
  await expect(page.getByRole("status")).toContainText(
    "Your message has been delivered",
  );
  await expect(page.getByLabel("Name", { exact: true })).toHaveValue("");
});
test("contact API rejects cross-origin, invalid types and oversized bodies", async ({
  request,
}) => {
  expect(
    (
      await request.post("/api/contact", {
        headers: { origin: "https://untrusted.example" },
        data: {},
      })
    ).status(),
  ).toBe(403);
  expect(
    (
      await request.post("/api/contact", {
        headers: {
          origin: "http://localhost:3000",
          "content-type": "text/plain",
        },
        data: "bad",
      })
    ).status(),
  ).toBe(415);
  expect(
    (
      await request.post("/api/contact", {
        headers: { origin: "http://localhost:3000" },
        data: { message: "x".repeat(21000) },
      })
    ).status(),
  ).toBe(413);
});
for (const route of [
  "/",
  "/about",
  "/ecosystem",
  "/products",
  "/work",
  "/contact",
  "/privacy",
  "/legal",
])
  test(`route ${route} is accessible and has one H1`, async ({ page }) => {
    const response = await page.goto(`${route}?visual=static`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
test("SEO endpoints, social image, legal pages and not-found", async ({
  request,
}) => {
  for (const path of [
    "/robots.txt",
    "/sitemap.xml",
    "/opengraph-image",
    "/icon.svg",
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
  }
  expect((await request.get("/nonexistent")).status()).toBe(404);
  expect((await request.get("/privacy")).status()).toBe(200);
  expect((await request.get("/legal")).status()).toBe(200);
});
test("venture URLs, verified Google Play link and no unverified content", async ({
  page,
}) => {
  await page.goto("/?visual=static");
  for (const url of [
    "https://netotech.net/",
    "https://netodigital.co/",
    "https://netogroup.ai/",
  ])
    expect(await page.locator(`a[href="${url}"]`).count()).toBeGreaterThan(0);
  await expect(page.locator('a[href*="apps.apple.com"]')).toHaveCount(0);
  await expect(page.locator('a[href*="play.google.com"]')).toHaveAttribute(
    "href",
    "https://play.google.com/store/apps/details?id=com.netogroupnp.app",
  );
  await expect(page.locator(".project-grid")).toHaveCount(0);
});

test("scrolling the product story changes the authentic sticky product imagery", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/?visual=static");
  await page.locator('[data-feature="2"]').scrollIntoViewIfNeeded();
  await expect(page.locator(".product-stage")).toHaveAttribute(
    "data-active-product",
    "rewards",
  );
  await expect(page.locator(".product-stage img")).toHaveAttribute(
    "alt",
    "Official Neto Group earnings and rewards product showcase",
  );
});

test("WebGL context loss restores the static scene", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero .scene-ready")).toHaveCount(1, {
    timeout: 20000,
  });
  await page
    .locator(".hero canvas")
    .evaluate((canvas: HTMLCanvasElement) =>
      canvas
        .getContext("webgl2")
        ?.getExtension("WEBGL_lose_context")
        ?.loseContext(),
    );
  await expect(page.locator(".hero .webgl-layer")).toHaveCount(0);
  await expect(page.locator(".hero .universe-fallback")).toHaveCSS(
    "opacity",
    "1",
  );
});
test("primary narrative remains readable without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://localhost:3000/");
  await expect(
    page.getByRole("heading", { name: "Independent worlds. Shared ambition." }),
  ).toBeVisible();
  await expect(
    page.getByText(
      "A product needs more than code. A brand needs more than a campaign. And opportunity needs a way to reach people.",
    ),
  ).toBeVisible();
  await expect(page.locator(".hero .universe-fallback")).toBeVisible();
  await context.close();
});
