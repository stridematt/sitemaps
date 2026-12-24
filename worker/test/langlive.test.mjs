import test from "node:test";
import assert from "node:assert/strict";
import { langLive, eveLive, LIVE_WORDS, STREAMS, LIVE_END, LIVE_JS } from "../src/lang-live.js";
const HUB = "/merry-christmas-in-different-languages", NOW = LIVE_END - 1e6;
const doc = '<html><head></head><body><main id="page"><section class="mc-hero"><h1>x</h1></section><aside class="rtt-ad"></aside><p>keep</p></main><script>p.appendChild(a); top.appendChild(p);</script></body></html>';
const first = (h) => (h.match(/class="lv-p" data-id="([^"]+)"/) || [])[1];
test("the row goes, the live box sits between the hero and the ad", () => {
  const o = langLive(doc, HUB, NOW);
  assert.ok(!o.includes("top.appendChild(p)")); assert.ok(o.includes('id="rtt-lv-row"')); assert.ok(o.includes("<p>keep</p>"));
  assert.ok(o.indexOf('id="rtt-lv"') > o.indexOf("</h1>") && o.indexOf('id="rtt-lv"') < o.indexOf('<aside class="rtt-ad"'));
  for (const x of STREAMS) assert.ok(o.includes(`href="https://www.youtube.com/watch?v=${x[2]}"`), x[0]);
  assert.equal(langLive(o, HUB, NOW), o);
});
test("each page starts on its own language when there is a stream for it", () => {
  assert.equal(first(langLive(doc, HUB, NOW)), "vcYo67UEvMc");
  for (const x of STREAMS) assert.equal(first(langLive(doc, "/merry-christmas/" + x[0], NOW)), x[2]);
  assert.equal(first(langLive(doc, "/merry-christmas/welsh", NOW)), "vcYo67UEvMc");
});
test("after Christmas the box is gone and so is the row; other pages are untouched", () => {
  const o = langLive(doc, HUB, LIVE_END);
  assert.ok(!o.includes('id="rtt-lv"')); assert.ok(!o.includes("top.appendChild(p)"));
  assert.equal(langLive(doc, "/christmas-eve-tracker", NOW), doc); assert.equal(langLive("<p>x</p>", HUB, NOW), "<p>x</p>");
  new Function(LIVE_JS.replace(/^<script[^>]*>|<\/script>$/g, ""));
});
test("Christmas Eve pages: the box is written in the page's language and starts on its stream", () => {
  const o = eveLive("de-CH", NOW); assert.match(o, /Live ansehen auf<\/small> <b>Französisch/); assert.equal(first(o), "sArJD6OyT5I"); assert.doesNotMatch(o, /Watch live in|Tap a language/);
  assert.equal(first(eveLive("sv-SE", NOW)), "vcYo67UEvMc"); assert.match(eveLive("nn-NO", NOW), /DIREKTE/); assert.match(eveLive(undefined, NOW), /Tap a language/); assert.equal(eveLive("de", LIVE_END), "");
  for (const [k, w] of Object.entries(LIVE_WORDS)) { assert.equal(w.length, 8, k); assert.equal(w[4].length, STREAMS.length, k); assert.ok(w[7].includes("{n}"), k); assert.doesNotMatch(w.flat().join(" "), /[!"<>–—]/, k); }
});
