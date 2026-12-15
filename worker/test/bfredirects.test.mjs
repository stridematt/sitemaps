// The Black Friday and Cyber Week guides 301 to their Christmas pages (Dec 14 2026). Run: node test/bfredirects.test.mjs
import assert from "node:assert/strict";
const M = await import("../src/index.js");
const { BF_REDIRECTS } = await import("../src/bf-redirects.js");
assert.equal(Object.keys(BF_REDIRECTS).length, 26, "all 26 pages");
for (const [k, v] of Object.entries(BF_REDIRECTS)) {
  assert.equal(M.RTT_REDIRECTS[k], v, k);
  assert.ok(!/black-friday|cyber/.test(v) && !M.RTT_REDIRECTS[v], "target is final: " + v);
  assert.ok(M.redirectLinks(`<a href="${k}">x</a>`).includes(`href="${v}"`), "link rewritten: " + k);
}
assert.equal(M.RTT_REDIRECTS["/gift-guides/best-cyber-week-christmas-decoration-deals"], "/gift-guides/best-christmas-decorations");
assert.equal(M.RTT_REDIRECTS["/gift-guides/best-black-friday-gifts-for-7-year-olds"], "/gift-guides/best-christmas-gifts-for-7-year-olds");
assert.equal(M.RTT_REDIRECTS["/gift-guides/best-christmas-wreaths"], undefined, "Christmas guides stay");
console.log("ok bf redirects");
