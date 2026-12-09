// The train hub's search sheet (src/trainsheet.js): the page transform keeps the finder working, and the sheet puts
// rides Rally earns on (FareHarbor, bk) first, with Book buttons the FareHarbor tracker counts.
// Run: node test/trainsheet.test.mjs
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { trSheet, TF_JS } from "../src/trainsheet.js";

// a stand-in for the hub as trHubNight leaves it: the ticket, the finder's list heading and the finder's script anchors
const FINDER = `<script>(function(){ var R = [], T = [], G = {}, state = {}, input = null; function pick(){} function submit(){} function suggestions(){} function tsIntent(){} function tsFilters(){} function tsTown(){} function tsPlace(){} function tsNear(){} function tsAt(){} var TS_Z3 = {}, TS_ALIAS = {}, TS_ST = {}; function render(){} function norm(){} function miles(){}
  window.rttTrainState = function (st) { };
})();</script>`;
const TICKET = `<article class="rtt-lp rtt-xm" id="rtt-christmas-train-rides"><div class="xn-ticket" role="search" id="find"><div class="xn-ticket__main">
<label class="xn-label" for="xm-q">Where are you starting from?</label>
<div class="xn-fw"><div class="xn-field"><input class="xn-in" id="xm-q" type="text"><ul class="xm-sug" id="xm-sug" role="listbox" hidden></ul></div><button type="button" class="xn-go" id="xm-go">Find trains</button></div>
<ul class="xn-hints" id="xn-hints" role="list"><li><button type="button" class="xn-hint xn-hint--near" id="xm-loc"><span>Near me</span></button></li><li>or try</li><li><button type="button" class="xn-hint" data-metro="Chicago">Chicago</button></li></ul>
</div></div><h2 id="xm-head">Book a Christmas train instantly</h2><ul class="xm-filters"><li><button type="button" data-f="bk" aria-pressed="true">Book instantly</button></li><li><button type="button" data-f="lic" aria-pressed="false">Polar Express</button></li></ul></article>`;
const PAGE = `<html><head></head><body>${TICKET}${FINDER.replace("function tsIntent(){}", "function tsIntent(){} /* function tsIntent( */")}</body></html>`;

// 1. the transform
const out = trSheet(PAGE);
assert.ok(out.includes('id="tf-open"'), "the pill replaces the text box");
assert.ok(out.includes('id="xm-q"') && out.includes('id="xm-go"') && out.includes('id="xm-sug"'), "the finder keeps its text box, button and suggestions");
assert.ok(out.includes('id="xm-loc"'), "Near me keeps its id (the finder's handler)");
assert.ok(!out.includes('for="xm-q"'), "no label points at the hidden text box");
assert.equal(out.split("window.rttTF = {").length, 2, "the finder hook is added once");
assert.ok(out.indexOf("window.rttTF = {") < out.indexOf("window.rttTrainState = function (st)"), "the hook sits inside the finder, before the state menu hook");
for (const q of ["bk", "states", "wk", "trains", "lic"]) assert.ok(out.includes(`data-tfq="${q}"`), `quick selector ${q}`);
assert.ok(!out.includes("data-metro"), "the city tries are replaced by the quick selectors");
assert.equal(trSheet(out), out, "running twice changes nothing");
assert.equal(trSheet(PAGE.replace("window.rttTrainState = function (st)", "x")), PAGE.replace("window.rttTrainState = function (st)", "x"), "no finder hook, no change");
assert.equal(trSheet(PAGE.replace('<div class="xn-fw"><div class="xn-field">', '<div class="xn-field">')), PAGE.replace('<div class="xn-fw"><div class="xn-field">', '<div class="xn-field">'), "ticket changed in Squarespace: the old search stays whole");
// the client parses, and the copy keeps the site's voice (no exclamation marks, no long dashes, never "magical")
const js = TF_JS.replace(/^<script[^>]*>|<\/script>$/g, "");
new Function(js);
// the deployed build (wrangler, keepNames) adds __name(...) calls inside the client's functions: the page script must run anyway
{ const kept = js.replace(/function tfClient\(([^)]*)\) \{/, (m) => m + ' __name(tfClient, "tfClient");'); assert.notEqual(kept, js, "the client function is found"); const sb = new JSDOM("<!doctype html><body></body>", { runScripts: "outside-only" }); sb.window.eval(kept); }
const words = (out.match(/<style id="rtt-tf-css">[\s\S]*?<\/style>/) ? out.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<script[\s\S]*?<\/script>/g, "") : out) + js.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "");
assert.ok(!/magical/i.test(words), "never the word magical");
assert.ok(!/[–—]/.test(words), "no long dashes");
assert.ok(!/[a-z]!\s/i.test(out.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "")), "no exclamation marks in the ticket");

// 2. the sheet, in a browser-like page, against a small finder
const today = new Date(); const ymd = (t) => t.toISOString().slice(0, 10);
const plus = (n) => ymd(new Date(today.getTime() + n * 864e5));
const ride = (i, o) => ({ i, ev: "Ride " + i, town: "Town " + i, st: "OH", lat: 40 + i / 10, lon: -83, start: plus(-3), end: plus(20), when: "", price: "", low: 25, tags: [], op: "Railroad " + i, pg: "/christmas-train-rides/ohio/ride-" + i, nx: [plus(2)], stt: "wk", fr: "From $25", bk: "", rid: "oh-" + i, ...o });
const R = [
  ride(0, { ev: "The Polar Express Train Ride", tags: ["lic"], lat: 40.0 }),
  ride(1, { ev: "North Pole Express", bk: "https://fareharbor.com/embeds/book/lmm/items/1/?asn=fhdn&asn-ref=rallytakesthetrain-usd", tags: ["santa", "bk"], lat: 40.5 }),
  ride(2, { ev: "Santa Train", st: "IN", lat: 41, bk: "https://fareharbor.com/embeds/book/hv/items/2/?asn=fhdn&asn-ref=rallytakesthetrain-usd", tags: ["santa", "bk"] }),
  ride(3, { ev: "Old Season Train", stt: "ended" })
];
const dom = new JSDOM(out.replace(/<script>[\s\S]*?<\/script>/, ""), { runScripts: "outside-only", pretendToBeVisual: true, url: "https://www.rallytakesthetrain.com/christmas-train-rides" });
const w = dom.window, d = w.document, picked = [], events = [];
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
w.gtag = (e, n, p) => events.push([n, p]);
w.matchMedia = () => ({ matches: true });
w.HTMLElement.prototype.scrollIntoView = function () {};
w.rttTF = {
  R, T: [], G: { s: { OH: "Ohio", IN: "Indiana" } }, state: { origin: null, label: "", filters: { bk: true } },
  pick: (s) => picked.push(s), submit: () => picked.push("submit"), suggestions: (q) => (norm("Ohio").startsWith(norm(q)) ? [{ type: "state", st: "OH", label: "Ohio" }] : []),
  tsIntent: (v) => { const n = " " + norm(v) + " ", I = { kinds: [], near: false, zip: null, q: "" }; let r = n; if (/ polar express /.test(r)) { I.kinds.push("lic"); r = r.replace(" polar express ", " "); } I.q = r.trim(); return I; },
  tsFilters: () => {}, tsTown: () => null, tsPlace: (a, b, cb) => cb(null), tsNear: (cb) => cb({ lat: 40, lng: -83, where: "Columbus", st: "Ohio" }), tsAt: () => {},
  TS_Z3: {}, TS_ALIAS: {}, TS_ST: { ohio: "OH", oh: "OH", indiana: "IN" }, render: () => {}, norm,
  miles: (a, b, c, e) => Math.hypot(c - a, e - b) * 69, input: d.getElementById("xm-q")
};
w.eval(js);
const wait = () => new Promise((r) => setTimeout(r, 30));
await wait();
d.getElementById("tf-open").click(); await wait();
const sheet = d.getElementById("tf-r");
assert.equal(sheet.hidden, false, "the pill opens the sheet");
const hero = sheet.querySelector(".tf-hero");
assert.ok(hero && /North Pole Express/.test(hero.textContent), "the top pick is the closest ride Rally earns on");
assert.match(hero.querySelector(".tf-hk").textContent, /near Columbus/, "the top pick names the visitor's town");
const bk = sheet.querySelector(".tf-hero .tf-bk");
assert.equal(bk.getAttribute("target"), "_blank");
assert.match(bk.getAttribute("rel"), /sponsored/);
assert.equal(bk.getAttribute("data-buy-go"), "train_sheet", "the FareHarbor tracker counts it (from: train_sheet)");
assert.ok(bk.hasAttribute("data-ke-skip") && bk.hasAttribute("data-no-rbo"), "no email gate or boarding pass pop-up on Book");
assert.match(bk.getAttribute("href"), /asn=fhdn/, "Rally's referral link");
assert.ok(!/Old Season Train/.test(sheet.textContent), "finished rides are never offered");
const oh = sheet.querySelector('.tf-st[data-a="st:OH"]');
assert.ok(oh && /1/.test(oh.querySelector(".tf-sbk").textContent), "the state grid counts the rides to book instantly");
assert.ok(events.some(([n, p]) => n === "train_sheet_open"), "train_sheet_open is sent");
// a kind with nothing to book (the Polar Express): the matches, then partner rides to book anyway
const qi = d.getElementById("tf-q");
qi.value = "polar express"; qi.dispatchEvent(new w.Event("input")); await wait();
assert.ok(/The Polar Express Train Ride/.test(sheet.textContent), "the Polar Express is listed");
const alt = [...sheet.querySelectorAll(".tf-gx .tf-h")].map((x) => x.textContent);
assert.ok(alt.some((t) => /^Or book instantly/.test(t)), "partner rides follow when the matches have none to book");
// a state from the sheet goes through the finder's own pick
qi.value = "ohio"; qi.dispatchEvent(new w.Event("input")); await wait();
assert.ok(/Book instantly in Ohio/.test(sheet.textContent), "a state lists its partner rides first");
sheet.querySelector('[data-a="st:OH"]').click(); await wait();
assert.deepEqual(JSON.parse(JSON.stringify(picked.at(-1))), { type: "state", st: "OH", label: "Ohio" }, "the finder picks the state");
assert.equal(sheet.hidden, true, "the sheet closes on a pick");
// keyboard: Escape closes, and focus goes back to what opened it
d.querySelector('[data-tfq="states"]').click(); await wait();
assert.equal(sheet.hidden, false);
assert.ok(sheet.querySelectorAll(".tf-st").length === 2, "the state picker lists every state with rides");
sheet.dispatchEvent(new w.KeyboardEvent("keydown", { key: "Escape", bubbles: true })); await wait();
assert.equal(sheet.hidden, true, "Escape closes the sheet");
console.log("trainsheet: ok");
