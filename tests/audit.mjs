import puppeteer from "puppeteer-core";
import lighthouse, { desktopConfig } from "lighthouse";
import fs from "node:fs";
import path from "node:path";
import { baseURL } from "./browser.mjs";
const args = [
  "--no-sandbox",
  "--disable-dev-shm-usage",
  "--enable-unsafe-swiftshader",
];
const dir = process.env.QA_DIR || "test-results";
fs.mkdirSync(dir, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_BIN,
  args,
  headless: true,
});
try {
  for (const mode of ["desktop", "mobile"]) {
    const p = await browser.newPage();
    if (!process.env.SITE_URL) {
      await p.setRequestInterception(true);
      p.on("request", (req) => {
        const u = new URL(req.url());
        if (u.origin !== new URL(baseURL).origin) return req.abort();
        const file = path.resolve(
          "out",
          "." +
            decodeURIComponent(u.pathname) +
            (u.pathname.endsWith("/") ? "index.html" : ""),
        );
        if (!file.startsWith(path.resolve("out") + "/") || !fs.existsSync(file))
          return req.respond({ status: 404 });
        const types = {
          html: "text/html",
          txt: "text/plain",
          js: "application/javascript",
          css: "text/css",
          woff2: "font/woff2",
          svg: "image/svg+xml",
          png: "image/png",
          webp: "image/webp",
          jpg: "image/jpeg",
          mp3: "audio/mpeg",
        };
        const body = fs.readFileSync(file);
        return req.respond({
          status: 200,
          contentType:
            types[file.split(".").at(-1)] || "application/octet-stream",
          body,
        });
      });
    }
    const { lhr } = await lighthouse(
      baseURL,
      {
        onlyCategories: ["performance", "accessibility", "seo"],
        output: "json",
        logLevel: "error",
        maxWaitForLoad: 25000,
      },
      mode === "desktop" ? desktopConfig : undefined,
      p,
    );
    const a = lhr.audits;
    const results = {
      mode,
      browser: lhr.userAgent,
      lighthouse: lhr.lighthouseVersion,
      settings: lhr.configSettings.throttling,
      method: lhr.configSettings.throttlingMethod,
      source: process.env.SITE_URL
        ? "HTTP"
        : "local static export via request interception",
      scores: Object.fromEntries(
        Object.entries(lhr.categories).map(([k, v]) => [
          k,
          Math.round(v.score * 100),
        ]),
      ),
      metrics: Object.fromEntries(
        [
          "first-contentful-paint",
          "largest-contentful-paint",
          "cumulative-layout-shift",
          "total-blocking-time",
          "speed-index",
        ].map((k) => [k, a[k].numericValue]),
      ),
      errors: lhr.runtimeError,
      notes: lhr.runWarnings,
      failed: Object.values(a)
        .filter((v) => v.score === 0)
        .map((v) => v.id),
    };
    fs.writeFileSync(
      dir + "/" + mode + ".json",
      JSON.stringify(results, null, 2),
    );
    console.log(results);
    console.log(
      a["label-content-name-mismatch"]?.details,
      a["robots-txt"]?.details,
      a["largest-contentful-paint-element"]?.details,
    );
    await p.close();
  }
} finally {
  await browser.close();
}
