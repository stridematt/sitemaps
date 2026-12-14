// Event pages: shared scripts and styles in cached files (Dec 14 2026). Run: node test/evext.test.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const M = await import("../src/index.js");
const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok  ", name); };
await t("event pages are matched, other addresses are not", () => {
  const re = new RegExp(src.match(/var EV_PAGE_RE = \/(.+?)\/;/)[1]);
  assert.ok(re.test("/christmas-events/winter-wonderland-and-merry-mean-one-meet-and-greet-at-the-shoppes-ca"));
  for (const p of ["/christmas-events/los-angeles-ca/this-weekend", "/christmas-events", "/california-events/los-angeles/best-christmas-activities", "/christmas-events/x?y=1"]) assert.ok(!re.test(p), p);
});
await t("wired after the event page additions, only for article#rvx, never twice for a flagship guide", () => {
  const blk = src.slice(src.indexOf("{ const evp = normPath(new URL(req.url).pathname);"), src.indexOf("// the hub: the finder's data in its own file"));
  assert.match(blk, /if \(!EXT_PAGES\.has\(evp\) && EV_PAGE_RE\.test\(evp\) && out\.includes\('id="rvx"'\) && env && env\.RTT_ASSETS\)/);
  assert.match(blk, /await spriteIcons\(out\)/); assert.match(blk, /await externalize\(out, env\.RTT_ASSETS\)/);
  assert.ok(src.indexOf("{ const evp = normPath(new URL(req.url).pathname);") > src.indexOf('out.includes(\'id="rvx"\') && !out.includes(\'id="rtt-ev-back"\')'), "after the back link is added, so it moves too");
});
await t("an event page shrinks and still runs its scripts in order", async () => {
  const store = new Map(), kv = { get: async (k) => store.get(k) ?? null, put: async (k, v) => { store.set(k, v); } };
  const big = (c) => c.repeat(2000);
  const page = `<html><head><style>${big("a{b:c}")}</style><script>window.o=[];o.push(1);/*${big("x")}*/</script><script type="application/ld+json">{"@type":"Event","name":"${big("y")}"}</script></head><body><article id="rvx"><script>o.push(2);/*${big("z")}*/</script><script>o.push(3)</script></article></body></html>`;
  const x = await M.externalize(page, kv);
  assert.ok(x.html.length < page.length / 3, "much smaller");
  assert.equal(x.moved, 3, "two scripts and the style moved; the structured data and the small script stay");
  assert.ok(x.html.includes('application/ld+json') && x.html.includes("o.push(3)"));
  const srcs = [...x.html.matchAll(/<script src="\/rtt\/s\/([0-9a-f]+)\.js"><\/script>/g)].map((m) => m[1]);
  assert.equal(srcs.length, 2); assert.ok(x.html.indexOf(srcs[0]) < x.html.indexOf(srcs[1]) && x.html.indexOf(srcs[1]) < x.html.indexOf("o.push(3)"), "same order as inline");
});
console.log(`${n} passed`);
