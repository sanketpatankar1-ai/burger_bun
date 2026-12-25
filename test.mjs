import { build } from "esbuild";
import { createRequire } from "node:module";
import assert from "node:assert/strict";
import fs from "node:fs";
const require = createRequire(import.meta.url);
const { JSDOM } = require("jsdom");
const { window: w } = new JSDOM('<div id="root"></div>', {
  runScripts: "outside-only",
  pretendToBeVisual: true,
  url: "http://localhost/",
});
w.matchMedia = () => ({
  matches: false,
  addListener() {},
  removeListener() {},
});
w.scrollTo = () => {};
w.IntersectionObserver = class {
  observe() {}
  disconnect() {}
};
w.HTMLElement.prototype.scrollIntoView = () => {};
const res = await build({
  entryPoints: ["main.tsx"],
  bundle: true,
  write: false,
  loader: { ".css": "empty" },
});
w.eval(res.outputFiles[0].text);
const wait = (t = 40) => new Promise((r) => setTimeout(r, t));
const el = (s) => w.document.querySelector(s);
async function click(s) {
  assert(el(s), s);
  el(s).click();
  await wait();
}
await wait(180);
assert.equal(w.document.querySelectorAll("section").length, 10);
assert.equal(w.document.querySelectorAll(".assembly img").length, 11);
await click(".story li:first-child button");
assert.equal(
  el(".story li:first-child button").getAttribute("aria-pressed"),
  "false",
);
await click(".story li:first-child button");
await click(".foods button");
await click(".drop button");
assert.equal(el(".drop"), null);
await click(".hero .buy button");
assert.match(el(".orderLink").textContent, /1,036/);
await click(".hero .choices button:last-child");
assert.match(el(".hero h1").textContent, /WHEEL/);
await click(".categories button:nth-child(2)");
await click(".grid button");
assert.match(el(".slip").textContent, /Cone to Go/);
await click(".paper button");
assert.match(el(".paper").parentElement.textContent, /Added/);
for (const n of [3, 4, 5, 6, 7])
  await click(".foods button:nth-child(" + n + ")");
assert.match(el(".weight").textContent, /186/);
await click(".scale .buy button:last-child");
await click(".toppings button:nth-child(3)");
await click(".pizza .buy button");
await click(".rip");
assert.match(el(".offers .description").textContent, /Wheel Deal/);
await click(".blocks button");
assert.match(el(".bites h2").textContent, /Just one/);
await click(".slip div:nth-child(2) button");
const rows = Array.from(w.document.querySelectorAll(".slip span")).map(
  (n) => n.textContent,
);
console.log("Receipt", rows, el(".slip strong").textContent);
assert.deepEqual(rows, [
  "The Double",
  "Cone to Go",
  "The Crunch",
  "Burnt Edge",
]);
assert.equal(el(".slip strong").textContent, "₹2,216");
el("form").dispatchEvent(
  new w.Event("submit", { bubbles: true, cancelable: true }),
);
await wait(2400);
assert.match(el(".slip").textContent, /All packed/);
await click(".slip>button");
assert.match(el(".orderLink").textContent, /Order/);
for (const img of w.document.images)
  assert(fs.existsSync("public/" + img.getAttribute("src")));
console.log("DOM interaction tests passed");
w.close();
process.exit();
