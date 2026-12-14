// Dec 14 2026: originDiet (src/index.js) drops, as soon as a page is read from Squarespace, the SITE_DIET blocks that
// siteDietOnly would drop at the end anyway, so the heal's passes never copy them. The served page must not change.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SITE_DIET, siteDietOnly, originDiet, ORIGIN_DIET_SIGS } from "../src/index.js";

const SIGS = new Map(SITE_DIET.map(([sig, keep]) => [sig, keep]));
// every early signature is one of siteDietOnly's own, so the keep test is the same object
for (const sig of ORIGIN_DIET_SIGS) assert.ok(SIGS.has(sig), "early signature is a SITE_DIET signature: " + sig);

// addresses that can be built from another address's read (a moved guide's old and new address, its weekend and
// event pages, the hub, train and event pages): no early block may be kept on any of them, so dropping it early,
// whatever the address the page was read from, is what siteDietOnly does at the end
const SECTION = ["/", "/christmas-events-for-kids", "/christmas-events/los-angeles-ca", "/christmas-events/los-angeles-ca/this-weekend",
  "/california-events/los-angeles/best-christmas-activities", "/california-events/los-angeles/best-christmas-activities/this-weekend",
  "/texas-events/best-christmas-activities", "/christmas-events/noel-avec-les-enfants-rouen", "/christmas-events/dublin-ie",
  "/christmas-events/the-nutcracker-sacramento-ca", "/new-york-events/new-york-city/wollman-rink-new-york-ny",
  "/christmas-train-rides", "/christmas-train-rides/polar-express-durango-co", "/museums/steamtown", "/churches/trinity-church-new-york-ny",
  "/christmas-eve-services/new-york-ny", "/weihnachten-mit-kindern/frankfurt"];
for (const sig of ORIGIN_DIET_SIGS) { const keep = SIGS.get(sig); if (keep) for (const p of SECTION) assert.ok(!keep.test(p), `early block ${sig.slice(0, 30)} is not kept on ${p}`); }

// a page with one block per SITE_DIET signature (and a few that must stay whatever happens)
const blocks = SITE_DIET.map(([sig], i) => sig.startsWith(".") ? `<style>\n${sig} color:red }\n/* ${i} */</style>` : `<script>/* ${i} */ ${sig} </script>`);
const page = `<!doctype html><html><head><script type="application/ld+json">{"x":"window.RTT_TG=(function(){"}</script>
<script src="/x.js">window.RTT_TG=(function(){</script>
${blocks.slice(0, 10).join("\n")}
<!-- RTT auto ad note v6 -->${blocks[SITE_DIET.findIndex(([s]) => s === "var CSS='.rtt-aan{")]}<!-- /RTT auto ad note v6 -->
</head><body><main id="page"><p>Café ’s</p>${blocks.slice(10).join("\n")}<script>var keep=1;</script></main></body></html>`;

const PATHS = [...SECTION, "/blog/thanksgiving-without-family-after-loss", "/blog/halloween-train-rides", "/ad-free", "/verify-your-christmas-event",
  "/list-your-christmas-event", "/thanksgiving", "/blog/some-post"];
for (const p of PATHS) {
  const early = originDiet(page, p);
  assert.ok(early.length <= page.length, "never adds: " + p);
  assert.equal(originDiet(early, p), early, "once is enough: " + p);
  assert.equal(siteDietOnly(early, p), siteDietOnly(page, p), "the served page is the same: " + p);
  // and the pages built from that read at the same address plus a suffix (weekend, today, event pages)
  for (const sfx of ["/this-weekend", "/today", "/wollman-rink-new-york-ny"]) if (p !== "/") assert.equal(siteDietOnly(early, p + sfx), siteDietOnly(page, p + sfx), "the same at " + p + sfx);
  assert.ok(early.includes("var keep=1;") && early.includes('{"x":"window.RTT_TG=(function(){"}') && early.includes('<script src="/x.js">'), "structured data, src scripts and other scripts stay");
}
// what goes on a guide: every early block (none is kept there)
{
  const p = "/california-events/los-angeles/best-christmas-activities", early = originDiet(page, p);
  for (const sig of ORIGIN_DIET_SIGS) assert.equal(early.split(sig).length - 1, sig === "window.RTT_TG=(function(){" ? 2 : 0, "gone on a guide: " + sig.slice(0, 30));
  for (const [sig] of SITE_DIET) if (!ORIGIN_DIET_SIGS.has(sig)) assert.ok(early.includes(sig), "a section block waits for the end: " + sig.slice(0, 30));
}
// where they run, they stay
assert.ok(originDiet(page, "/ad-free").includes("!=='/ad-free')return;"));
assert.ok(originDiet(page, "/blog/thanksgiving-without-family-after-loss").includes("window.RTT_TG=(function(){ </script>"));
// Squarespace's own admin pages are never touched
assert.equal(originDiet(page, "/config/pages"), page);
assert.equal(originDiet("", "/x"), "");
assert.equal(originDiet(null, "/x"), null);

// wired in where a page is first read for the heal (healed0), fresh and saved copies alike
{
  const src = readFileSync(new URL("../src/index.js", import.meta.url), "utf8");
  assert.ok(src.includes("html = originDiet(await resText(origin), new URL(request.url).pathname);"), "fresh read");
  assert.ok(src.includes("html = originDiet(saved, new URL(request.url).pathname);"), "saved copy");
}
console.log("origindiet ok");
