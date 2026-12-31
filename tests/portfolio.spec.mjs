import { test, expect } from "@playwright/test";
import { mount, baseURL } from "./browser.mjs";
const sizes = [
  [1440, 900],
  [390, 844],
  [1920, 1080],
  [1366, 768],
  [768, 1024],
  [360, 800],
];
const issues = new WeakMap();
test.beforeEach(async ({ page, context }) => {
  await mount(context);
  const errors = [];
  issues.set(page, errors);
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text().slice(0, 220));
  });
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + r.url());
  });
  page.on("requestfailed", (r) => {
    if (!r.failure()?.errorText.includes("ABORTED")) errors.push(r.url());
  });
});
test.afterEach(async ({ page }) => expect(issues.get(page)).toEqual([]));
async function shot(page, label) {
  if (!process.env.QA_DIR) return;
  await page.screenshot({
    path: process.env.QA_DIR + "/" + label + ".png",
    timeout: 10000,
  });
}
async function open(p, s = "") {
  await p.goto(baseURL + s);
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(550);
}
async function visit(p, selector, progress = 0) {
  await p.locator(selector).evaluate(
    (e, x) =>
      window.scrollTo({
        top:
          window.scrollY +
          e.getBoundingClientRect().top +
          (e.offsetHeight - innerHeight) * x -
          (e.matches(".duo,.awards,.index") ? 100 : 0),
        behavior: "instant",
      }),
    progress,
  );
  await p.waitForTimeout(550);
}
const widthOK = (p) =>
  p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2);
for (const [width, height] of sizes)
  test("layout " + width, async ({ page: p }) => {
    await p.setViewportSize({ width, height });
    await open(p);
    await expect(p.getByRole("heading", { level: 1 })).toHaveText(
      "Daffa Aditya Pratama",
    );
    expect(await widthOK(p)).toBe(true);
    await shot(p, "home-" + width);
    const full = [1440, 390].includes(width);
    if (full) {
      for (const a of [0, 0.34, 0.69, 1]) {
        await visit(p, ".depth", a);
        if (!a) await p.waitForTimeout(850);
        if (!a)
          console.log(
            width,
            "graphics",
            await p.locator(".depth").getAttribute("data-ready"),
            await p.locator("canvas").getAttribute("data-quality"),
          );
        await shot(p, "scene-" + width + "-" + Math.round(a * 3));
      }
      for (const s of [
        "work",
        "duo",
        "index",
        "lab",
        "profile",
        "awards",
        "sign",
      ]) {
        await visit(p, "." + s);
        if (s === "index" && width >= 900)
          await p.locator(".row").nth(2).hover();
        await p.waitForTimeout(380);
        await shot(p, s + "-" + width);
      }
      await p.locator("summary").click();
      await expect(p.locator("details")).toHaveAttribute("open", "");
    }
    await p.locator(".langs a").click();
    await expect(p.locator("html")).toHaveAttribute("lang", "id");
    await p.waitForTimeout(450);
    expect(await widthOK(p)).toBe(true);
    if (width < 720) await p.locator(".menu").click();
    await p.locator("nav a").first().click();
    await expect(p).toHaveURL(/#project$/);
    await p.locator(".feature a").click();
    await expect(p.locator("h1")).toHaveText("DappsQL");
    await p.waitForTimeout(300);
    expect(await widthOK(p)).toBe(true);
    await p.locator(".options button").last().click();
    await expect(p.locator(".slots")).toBeVisible();
    await p.goBack();
    await expect(p).toHaveURL(/#project$/);
  });
test("network, audio, chess and terminal", async ({ page: p }) => {
  await open(p);
  expect(await p.locator("audio").evaluate((a) => a.paused)).toBe(true);
  await p.locator(".sound").click();
  await expect(p.locator(".sound")).toHaveAttribute("aria-pressed", "true");
  await p.locator(".sound").click();
  await expect(p.locator(".sound")).toHaveAttribute("aria-pressed", "false");
  await p.locator("#lab .controls input").first().fill("0.25");
  await p.locator("g[role=button]").last().click();
  await expect(p.locator(".readout")).toContainText("y =");
  await p.locator(".controls .pill").click();
  await expect(p.locator("output")).toContainText("ms");
  await p.locator("#chess").click();
  await p.locator(".game .pill").click();
  await expect(p.locator(".game [role=status]")).toContainText("Your move", {
    timeout: 10000,
  });
  for (const square of ["e2", "e4"])
    await p.locator("[data-square=" + square + "]").click();
  await expect(p.locator(".game output")).toContainText("depth");
  await p
    .locator(".board")
    .evaluate((el) => el.scrollIntoView({ block: "center" }));
  await shot(p, "chess");
  await p.locator(".game .pill").click();
  await expect(p.locator(".game [role=status]")).toContainText("Your move");
  await p.locator("#terminal").click();
  await p.locator("form input").fill("awards");
  await p.locator("form input").press("Enter");
  await expect(p.getByRole("log")).toContainText("Technocup");
  await p.locator("form input").press("ArrowUp");
  await expect(p.locator("form input")).toHaveValue("awards");
});
for (const id of [true, false])
  test("case studies " + id, async ({ page: p }) => {
    await p.setViewportSize(
      id ? { width: 360, height: 800 } : { width: 1440, height: 900 },
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    for (const slug of [
      "dappsql",
      "axonai",
      "nola",
      "knight",
      "locus",
      "bahasa",
    ]) {
      await open(p, (id ? "id/" : "") + "work/" + slug + "/");
      expect(await widthOK(p), slug).toBe(true);
      await expect(p.locator("article h1")).toBeVisible();
      if (!id || slug === "bahasa")
        await shot(p, slug + "-" + (id ? "id" : "en"));
      if (slug === "nola") await p.locator(".options button").last().click();
      await p.evaluate(() =>
        Promise.all(
          [...document.images].map((img) => {
            img.loading = "eager";
            return img.decode();
          }),
        ),
      );
    }
  });
test("reduced motion, language preference, no WebGL", async ({ page: p }) => {
  await p.emulateMedia({ reducedMotion: "reduce" });
  await open(p);
  await visit(p, ".depth");
  await expect(p.locator("li").first()).toHaveCSS("opacity", "1");
  await expect(p.locator(".layers li").last()).toHaveCSS("opacity", "1");
  await p.locator(".langs a").click();
  await p.waitForURL("**/id/");
  await open(p);
  await expect(p.locator("html")).toHaveAttribute("lang", "id");
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.addInitScript(() => {
    const c = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      return type === "webgl2" ? null : c.apply(this, [type, ...args]);
    };
  });
  await open(p, "id/");
  await visit(p, ".depth", 0.6);
  await expect(p.locator(".volume img")).toHaveCSS("opacity", "1");
  await expect(p.locator(".depth")).toHaveAttribute("data-ready", "no");
});
