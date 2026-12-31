import path from "node:path";
import fs from "node:fs";
import assert from "node:assert/strict";
const root = path.resolve("out");
const docs = fs
  .readdirSync(root, { recursive: true })
  .filter(
    (f) =>
      f.endsWith("index.html") &&
      !f.startsWith("404") &&
      !f.startsWith("_not-found"),
  );
assert.equal(docs.length, 14);
const external = new Set();
let count = 0;
for (const file of docs) {
  const html = fs.readFileSync(path.join(root, file), "utf8");
  for (const [, s] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^mailto:|^data:/.test(s)) continue;
    if (s.startsWith("https://")) {
      external.add(s);
      continue;
    }
    const u = new URL(s, "http://localhost/" + file);
    const filename =
      path.join(root, decodeURIComponent(u.pathname)) +
      (u.pathname.endsWith("/") ? "index.html" : "");
    assert.ok(fs.existsSync(filename), s);
    if (u.hash)
      assert.ok(
        fs
          .readFileSync(filename, "utf8")
          .includes('id="' + u.hash.slice(1) + '"'),
        s,
      );
    count++;
  }
}
console.log(docs.length, "documents,", count, "internal references checked.");
if (process.env.EXTERNAL) console.log([...external].join("\n"));
