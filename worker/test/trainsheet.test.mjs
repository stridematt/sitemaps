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

// 3. the state guides' hero search (trSheetHero) and its data (trSheetData)
import { trSheetHero } from "../src/trainsheet.js";
import * as TR from "../src/trains.js";
{
  const GUIDE = `<html><head></head><body><div class="blog-item-top-wrapper rtt-gh"><nav class="rtt-tr__bc"></nav><p class="rtt-gh__eb">Updated</p><div class="blog-item-title"><h1>Christmas Train Rides in Ohio</h1></div><a class="rtt-gh__live" href="/christmas-live-around-the-world">Live</a></div><main></main></body></html>`;
  const g = trSheetHero(GUIDE, { st: "OH", sn: "Ohio", nbk: 2, nwk: 3 });
  assert.ok(g.indexOf('class="tf-gh"') > g.indexOf("</h1></div>") && g.indexOf('class="tf-gh"') < g.indexOf("rtt-gh__live"), "the search sits between the title and the live link");
  assert.match(g, /data-tfq="bk"[\s\S]*?Book instantly[\s\S]*?<b class="tf-qn">2<\/b>/, "Book instantly first, with the state's count");
  assert.ok(g.includes('data-tfq="states"') && g.includes('data-tfq="trains"') && g.includes('data-tfq="near"'), "pick a train, other states and near me");
  assert.equal(trSheetHero(g, { st: "OH", sn: "Ohio" }), g, "running twice changes nothing");
  assert.equal(trSheetHero("<html><head></head><body><h1>x</h1></body></html>", { st: "OH" }), "<html><head></head><body><h1>x</h1></body></html>", "no guide hero, no change");
  const pj = (g.match(/<script id="rtt-tf-js">([\s\S]*?)<\/script>/) || [])[1]; assert.ok(pj, "the page script is added"); new Function(pj);

  // the data: every ride that can be served, partner links only where Rally's FareHarbor link has seats
  const day = new Date(); const ymd2 = (n) => new Date(day.getTime() + n * 864e5).toISOString().slice(0, 10);
  const base = { state: "ohio", st: "OH", guide: "/blog/christmas-train-ride-ohio", tz: "-05:00", about: [], included: "", length: "1 hour", minutes: 60, best_ages: "", ages: [], times: [], dates: [], exact: false, licensed: false, santa: true, steam: false, evening: false, dinner: false, sensory: false, free: false, sold_out: false, few_left: false, lat: 40, lng: -83, museum: null, event: null, railroad: "Railroad", station: "Depot", season: "", price_low: 20, price_high: 20, start: ymd2(-2), end: ymd2(20) };
  const DATA = { generated: "x", season: 2026, total: { trains: 3 }, states: {}, city_pages: [], city_near: {}, trains: [
    { ...base, id: "oh-a", anchor: "ride-a", name: "North Pole Express at A Railroad", town: "Lebanon", book: "https://example.test/a", page: "/christmas-train-rides/ohio/a" },
    { ...base, id: "oh-b", anchor: "ride-b", name: "Sold Train at B Railroad", town: "Findlay", sold_out: true, book: "https://example.test/b", page: "/christmas-train-rides/ohio/b" },
    { ...base, id: "oh-c", anchor: "ride-c", name: "Old Train at C Railroad", town: "Orrville", start: ymd2(-30), end: ymd2(-5), book: "https://example.test/c", page: "/christmas-train-rides/ohio/c" }] };
  const J = TR.trSheetData(TR.trIndex(DATA, null));
  assert.deepEqual(J.r.map((x) => x[16]), ["oh-a"], "sold-out and finished rides are left out");
  assert.equal(J.r[0][15], "", "no Book link without seats through Rally's FareHarbor link");
  assert.equal(J.g.OH, "/blog/christmas-train-ride-ohio"); assert.equal(J.s.OH, "Ohio");
  assert.ok(J.a.dfw && J.z["441"], "nicknames and ZIP areas for the search");

  // the sheet on a state page, from that data shape
  const row = (i, o) => [o.ev, o.town, o.st, o.lat, -82, ymd2(-2), ymd2(20), "", 25, o.tags, "Railroad", "/christmas-train-rides/x/" + i, [ymd2(2)], "wk", "From $25", o.bk || "", "id-" + i];
  const SJ = { r: [row(0, { ev: "Ohio Partner Ride", town: "Lebanon", st: "OH", lat: 39.4, tags: "santa,bk", bk: "https://fareharbor.com/embeds/book/x/items/1/?asn=fhdn" }), row(1, { ev: "Ohio Railroad Ride", town: "Findlay", st: "OH", lat: 41, tags: "santa" }), row(2, { ev: "Indiana Partner Ride", town: "Hesston", st: "IN", lat: 41.6, tags: "bk", bk: "https://fareharbor.com/embeds/book/y/items/2/?asn=fhdn" })],
    s: { OH: "Ohio", IN: "Indiana" }, g: { OH: "/blog/christmas-train-ride-ohio", IN: "/blog/christmas-train-ride-indiana" }, a: {}, z: {} };
  const dom2 = new JSDOM(g.replace(/<script id="rtt-tf-js">[\s\S]*?<\/script>/, ""), { runScripts: "outside-only", pretendToBeVisual: true, url: "https://www.rallytakesthetrain.com/blog/christmas-train-ride-ohio" });
  const w2 = dom2.window, d2 = w2.document;
  w2.fetch = (u) => Promise.resolve({ ok: true, json: () => Promise.resolve(/sheet\.json/.test(u) ? SJ : { lat: null }) });
  w2.matchMedia = () => ({ matches: true }); w2.HTMLElement.prototype.scrollIntoView = function () {}; w2.requestIdleCallback = () => {};
  w2.eval(pj);
  d2.getElementById("tf-open").click();
  await new Promise((r) => setTimeout(r, 60));
  const sh = d2.getElementById("tf-r");
  assert.ok(sh && !sh.hidden, "a tap before the data loads opens the sheet once it has");
  assert.match(sh.querySelector(".tf-hk").textContent, /Top pick in Ohio/);
  assert.match(sh.querySelector(".tf-hero .tf-on").textContent, /Ohio Partner Ride/, "the state's partner ride leads");
  assert.equal(sh.querySelector(".tf-hero .tf-bk").getAttribute("data-buy-go"), "state_search", "counted as fareharbor_paid_click from state_search");
  assert.ok(/Ohio Railroad Ride/.test(sh.textContent) && !/Indiana Partner Ride/.test(sh.querySelector(".tf-g:not(.tf-sts)") ? "" : ""), "every Ohio train is listed");
  sh.dispatchEvent(new w2.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  d2.querySelector('[data-tfq="bk"]').click(); await new Promise((r) => setTimeout(r, 30));
  assert.ok(/Book instantly in Ohio/.test(sh.textContent), "Book instantly opens the state's partner rides");
  sh.dispatchEvent(new w2.KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
  assert.equal(sh.hidden, true);
  w2.close();
}
w.close();
console.log("trainsheet (state pages): ok");
