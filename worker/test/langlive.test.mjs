import test from "node:test";
import assert from "node:assert/strict";
import { langLive, eveLive, LIVE_WORDS, STREAMS, LIVE_END, LIVE_JS } from "../src/lang-live.js";
import { HP_END, hpBox } from "../src/hp-box.js";
import { PASSPOP_TRIAL } from "../src/passpop.js";
import { HP_WORDS } from "../src/hp-words.js";
import { HP_END as END2 } from "../src/hp-box.js";
const HUB = "/merry-christmas-in-different-languages", NOW = LIVE_END - 1e6;
const doc = '<html><head></head><body><main id="page"><section class="mc-hero"><h1>x</h1></section><aside class="rtt-ad"></aside><p>keep</p></main><script>p.appendChild(a); top.appendChild(p);</script></body></html>';
const first = (h) => (h.match(/class="lv-p" data-id="([^"]+)"/) || [])[1];
test("the row goes, the Harry Potter box sits between the hero and the ad", () => {
  const o = langLive(doc, HUB, NOW);
  assert.ok(!o.includes("top.appendChild(p)")); assert.ok(o.includes('id="rtt-lv-row"')); assert.ok(o.includes("<p>keep</p>"));
  assert.ok(o.indexOf('id="rtt-lv"') > o.indexOf("</h1>") && o.indexOf('id="rtt-lv"') < o.indexOf('<aside class="rtt-ad"'));
  for (const x of STREAMS) assert.ok(!o.includes(x[2]), "no live stream: " + x[0]);
  assert.equal(langLive(o, HUB, NOW), o);
});
test("every language page gets it too", () => {
  for (const k of ["spanish", "welsh", "japanese"]) { const o = langLive(doc, "/merry-christmas/" + k, NOW); assert.equal(o.split('id="rtt-lv"').length, 2, k); assert.ok(o.includes("5wUzpKCAD6k"), k); }
});
test("after the last episode the box is gone and so is the row; other pages are untouched", () => {
  const o = langLive(doc, HUB, HP_END);
  assert.ok(!o.includes('id="rtt-lv"')); assert.ok(!o.includes("top.appendChild(p)"));
  assert.equal(langLive(doc, "/christmas-eve-tracker", NOW), doc); assert.equal(langLive("<p>x</p>", HUB, NOW), "<p>x</p>");
  new Function(LIVE_JS.replace(/^<script[^>]*>|<\/script>$/g, ""));
});
test("Christmas Eve pages: the Harry Potter box, in the page's language", () => {
  const o = eveLive("de-CH", NOW); assert.match(o, /lang="de"/); assert.match(o, /Harry Potter und der Stein der Weisen/); assert.match(o, /data-aff="eve_page_box"/); assert.doesNotMatch(o, /Rally|Christmas Day|new subscribers/);
  assert.match(eveLive("nn-NO", NOW), /de vises stein/); assert.match(eveLive(undefined, NOW), /premieres Christmas Day/); assert.match(eveLive("ko", NOW), /premieres Christmas Day/); assert.equal(eveLive("de", HP_END), ""); assert.equal(END2, HP_END);
  assert.deepEqual(Object.keys(HP_WORDS).sort(), Object.keys(LIVE_WORDS).filter((k) => k !== "en").sort());
  for (const [k, w] of Object.entries(HP_WORDS)) { assert.equal(w.length, 23, k); assert.ok(w.every(Boolean), k); assert.doesNotMatch(w.join(" "), /[!"<>\u2013\u2014]/, k); assert.equal(hpBox(k).includes(w[15]), PASSPOP_TRIAL, k + ": the trial terms are there only while the offer is on"); }
  for (const [k, w] of Object.entries(LIVE_WORDS)) { assert.equal(w.length, 8, k); assert.equal(w[4].length, STREAMS.length, k); assert.ok(w[7].includes("{n}"), k); assert.doesNotMatch(w.flat().join(" "), /[!"<>–—]/, k); }
});
