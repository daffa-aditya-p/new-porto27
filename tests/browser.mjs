import fs from "node:fs";
import path from "node:path";
export const baseURL = process.env.SITE_URL || "http://127.0.0.1:4173/";
export async function mount(context) {
  if (process.env.SITE_URL) return;
  const root = path.resolve("out");
  await context.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== new URL(baseURL).origin) return route.abort();
    let file = path.resolve(root, "." + decodeURIComponent(url.pathname));
    if (file !== root && !file.startsWith(root + path.sep)) return route.abort();
    if (url.pathname.endsWith("/")) file = path.join(file, "index.html");
    if (!fs.existsSync(file))
      return route.fulfill({ status: 404, body: "Not found" });
    return route.fulfill({ path: file });
  });
}
