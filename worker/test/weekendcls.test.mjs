// State weekend pages on a phone (Dec 9 2026, Ohio this-weekend QA: CLS 0.1 to 0.35). Two things moved the page:
// the header bar grew to 46px while the page kept 90px for the header, and the plan's "Add to my plan" button was
// put under the H1 with no room kept for it. Now the bar is always 46px, the page keeps 108px, and the page keeps a
// 44px box (.rpl-slot) that the plan core swaps its button into.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { PLAN_CORE_JS } from "../src/plan-core.js";

const ok = (m) => console.log("ok " + m);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`;
const src = (f) => readFileSync(new URL("../src/" + f, import.meta.url), "utf8");

{
  const tr = src("trains.js");
  assert.match(tr, /This Weekend<small>\$\{trEsc\(h1sub\)\}<\/small><\/h1>\n<div class="rpl-slot" data-rpl-slot aria-hidden="true"><\/div>/, "the state weekend page keeps a box under the H1");
  assert.match(tr, /\.rpl-slot\{display:block;max-width:380px;height:44px;margin:16px 0 8px\}/, "the box is the button's size");
  assert.match(src("plan-core.js"), /'\.rpl-add--pg\{max-width:380px;margin:16px 0 8px\}'/, "the button box the slot copies");
  assert.match(src("index.js"), /@media \(max-width:560px\)\{\.rtt-wk\{padding:calc\(var\(--header-height,108px\) \+ 16px\)/, "phones keep 108px for the header");
  assert.match(src("headnav.js"), /html\.rtt-hn #header \.rh-bar__in\{min-height:46px;/, "the phone bar is 46px, one line or two");
  ok("weekend page, header and bar sizes line up");
}

async function run(body) {
  const dom = new JSDOM(`<!doctype html><html lang="en-US"><head></head><body>${body}</body></html>`, { url: "https://www.rallytakesthetrain.com/christmas-train-rides/ohio/this-weekend", runScripts: "outside-only", pretendToBeVisual: true });
  const w = dom.window;
  w.gtag = () => {};
  w.RTT_PLAN_CONFIG = { email: false };
  w.eval(PLAN_CORE_JS);
  await wait(450);
  return w;
}
const head = `<div class="rtt-wk"><h1 class="rtt-wk__h1">Christmas Trains in Ohio This Weekend</h1><div class="rpl-slot" data-rpl-slot aria-hidden="true"></div><p class="rtt-ag__sum">Updated</p></div>`;
const ev = (name) => ({ "@context": "https://schema.org", "@type": "Event", name, startDate: "2099-12-12", location: { "@type": "Place", name: "Depot" } });
{
  const w = await run(head + ld({ "@context": "https://schema.org", "@graph": [ev("Polar Express"), ev("Santa Train")] }));
  const d = w.document;
  assert.equal(d.querySelector("[data-rpl-slot]"), null, "the slot is used up");
  const b = d.querySelector(".rtt-wk__h1").nextElementSibling;
  assert.ok(b && b.matches(".rpl-add.rpl-add--pg"), "the button sits where the slot was, right under the H1");
  assert.equal(d.querySelectorAll(".rpl-add--pg").length, 1, "one button");
  assert.ok(b.nextElementSibling.matches(".rtt-ag__sum"));
  ok("the plan button takes the slot's place");
}
{
  const w = await run(head + ld({ "@context": "https://schema.org", "@type": "Event", name: "Long gone", startDate: "2001-12-12", location: { "@type": "Place", name: "Depot" } }));
  assert.equal(w.document.querySelector("[data-rpl-slot]"), null, "nothing to add: the empty slot goes");
  assert.equal(w.document.querySelector(".rpl-add--pg"), null);
  ok("no events to add: no empty gap");
}
