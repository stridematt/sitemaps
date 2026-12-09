// The events hub's main search opens the header search (src/hubpill.js). Run: node test/hubpill.test.mjs
import assert from "node:assert/strict";
import { hubPill } from "../src/hubpill.js";

const HUB = `<html><head></head><body><div class="rtt-lp"><div class="xn-ticket" role="search" id="find"><div class="xn-ticket__main">
<label class="xn-label" for="xn-q">Where are you celebrating Christmas?</label>
<div class="xn-field"><svg></svg><input class="xn-in" id="xn-q" type="search" placeholder="Town, city, state or ZIP code"><button type="button" class="xn-clear" id="xn-clear" aria-label="Clear search" hidden></button></div>
<ul class="xn-hints" id="xn-hints" role="list"><li><button type="button" class="xn-hint xn-hint--near" data-xn-near>Near me</button></li><li>or try</li><li><button type="button" class="xn-hint" data-xn-try="London">London</button></li><li><button type="button" class="xn-hint" data-xn-try="Texas">Texas</button></li></ul>
</div></div></div></body></html>`;
const out = hubPill(HUB);
assert.ok(out.includes('id="hp-open"') && /id="hp-open"[^>]*data-rtt-ss-open/.test(out), "the pill opens the header search");
assert.ok(out.indexOf('id="hp-open"') < out.indexOf('id="xn-q"'), "the pill sits where the text box was");
assert.ok(out.includes('id="xn-q"') && out.includes('class="xn-field hp-hid" aria-hidden="true"'), "the finder keeps its text box, hidden");
assert.match(out, /id="xn-q" tabindex="-1"/, "the hidden box is out of the tab order");
assert.ok(!out.includes('for="xn-q"'), "no label points at the hidden box");
assert.ok(out.includes('data-xn-near'), "Near me still sorts the list below");
assert.ok(out.includes('data-rtt-ss-how="hub_try" data-rtt-ss-q="London"') && !out.includes("data-xn-try"), "the try cities open the search on that city");
assert.ok(out.includes('id="rtt-hp-css"') && out.includes('id="rtt-hp-js"'));
assert.equal(hubPill(out), out, "running twice changes nothing");
const other = HUB.replace('<div class="xn-field">', '<div class="xn-box">');
assert.equal(hubPill(other), other, "a changed ticket in Squarespace: nothing replaced");
new Function(out.match(/<script id="rtt-hp-js">([\s\S]*?)<\/script>/)[1]);
assert.ok(!/magical|[–—]/i.test(out), "voice");
console.log("hubpill: ok");
