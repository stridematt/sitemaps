import test from "node:test";
import assert from "node:assert/strict";
import * as W from "../src/index.js";
import { rfLinksHtml, rfLiveCities } from "../src/region-footer.js";
import { WK_CITIES } from "../src/wk-cities/index.js";

// Dec 9 2026 (Matt): the region guide ends with hotels, things to book and the rest of Virginia, before the nearby cities
const P = "/virginia-events/roanoke-blue-ridge/best-christmas-activities";
const G = { list: [{ hub: "warrenton-va", city: "Warrenton", n: 6 }, { hub: "roanoke-va", city: "Roanoke", n: 4 }, { hub: "raleigh-nc", city: "Raleigh", n: 9 }] };
const page = '<!doctype html><html lang="en-US"><head></head><body><article><p>guide</p><nav class="rtt-nb"><a href="/x">x</a></nav></article></body></html>';

test("region guide footer: map, Viator, Virginia links, before the nearby cities", () => {
  const o = W.regionFooterHtml(page, P, G);
  const i = o.indexOf('id="rtt-rf"'), n = o.indexOf('<nav class="rtt-nb"');
  assert.ok(i > 0 && i < n, "before the nearby cities strip");
  assert.ok(o.includes('class="rtt-rf__box rtt-wk__stay"') && o.includes('id="rtt-wk-stay22"'), "Stay22 map");
  assert.ok(o.includes('data-vi-search-term="Roanoke, Virginia"'), "Viator widget");
  for (const h of ["/blog/christmas-train-ride-virginia", "/museums/train-museums-virginia", "/museums/virginia-museum-of-transportation-roanoke", "/christmas-events/virginia"]) assert.ok(o.includes(`href="${h}"`), h);
  assert.ok(o.indexOf("city=roanoke-va") < o.indexOf("city=warrenton-va"), "the page's own city first");
  assert.ok(!o.includes("raleigh-nc"), "only Virginia cities");
  assert.ok(!/[\u2013\u2014!]/.test(o.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, "")), "no dashes or exclamation marks");
  assert.ok(o.includes('id="hotels"'), "the hotels section is #hotels, the cards link to it");
  assert.equal((o.match(/class="rtt-stay-go"/g) || []).length, 1, "one place-to-stay button on the page, copied into a card when it opens");
  assert.equal(W.regionFooterHtml(o, P, G), o, "added once");
  assert.equal(W.regionFooterHtml(page, "/virginia-events/richmond/best-christmas-activities", G), page, "only guides with a footer");
});

test("the weekend page's links skip the weekend page itself", () => {
  const C = WK_CITIES.find((c) => c.footer);
  const h = rfLinksHtml(C.footer, rfLiveCities(G, C.footer.state, C.hub), P + "/this-weekend");
  assert.ok(!h.includes(`href="${P}/this-weekend"`) && h.includes("/blog/christmas-train-ride-virginia"));
});

// Dec 9 2026 (live check): guide cards are <section class="rtt-pe-ride">; opening one adds the button once, after its details link
import { RF_STAY_BTN } from "../src/region-footer.js";
import { JSDOM } from "jsdom";
test("opening a card adds one place-to-stay button", () => {
  const card = (n) => `<section class="rtt-pe-ride"><details class="rtt-xd"><summary>tip</summary><p>t</p></details><a class="rtt-pe-ride__book" href="/e${n}">See</a></section>`;
  const dom = new JSDOM(card(1) + card(2) + RF_STAY_BTN, { runScripts: "dangerously" }), d = dom.window.document, ds = d.querySelectorAll("details");
  ds[0].open = true; ds[0].dispatchEvent(new dom.window.Event("toggle")); ds[0].dispatchEvent(new dom.window.Event("toggle"));
  assert.deepEqual([...d.querySelectorAll("section.rtt-pe-ride")].map((s) => s.querySelectorAll(".rtt-stay-go").length), [1, 0]);
  assert.equal(d.querySelector("a.rtt-pe-ride__book").nextElementSibling.getAttribute("href"), "#hotels");
});
// Dec 9 2026: Washington guides never list Western Australia's live cities (both use the "-wa" suffix)
{
  const W = { cities: [{ hub: "perth-wa", city: "Perth", n: 9 }, { hub: "seattle-wa", city: "Seattle", n: 4 }, { hub: "bunbury-wa", city: "Bunbury", n: 2 }, { hub: "spokane-wa", city: "Spokane", n: 1 }] };
  const got = rfLiveCities(W, "-wa", "seattle-wa").map((c) => c.hub);
  if (JSON.stringify(got) !== JSON.stringify(["seattle-wa", "spokane-wa"])) throw new Error("Western Australia in Washington live cities: " + got);
  console.log("ok   Washington live cities leave out Western Australia");
}
// Dec 9 2026: Colorado guides never list Colombia's live cities (both use the "-co" suffix)
{
  const W = { cities: [{ hub: "bogota-co", city: "Bogota", n: 9 }, { hub: "denver-co", city: "Denver", n: 4 }, { hub: "medellin-co", city: "Medellin", n: 3 }, { hub: "boulder-co", city: "Boulder", n: 1 }] };
  const got = rfLiveCities(W, "-co", "denver-co").map((c) => c.hub);
  if (JSON.stringify(got) !== JSON.stringify(["denver-co", "boulder-co"])) throw new Error("Colombia in Colorado live cities: " + got);
  console.log("ok   Colorado live cities leave out Colombia");
}
