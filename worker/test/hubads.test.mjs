import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { hubAdsLean, HUB_ADS_JS, ADS_LOAD_OLD, ADS_LOAD_NEW } from "../src/hubads.js";
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok", name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await t("lean: banners and promos out, the header line points to Christmas Live, AdSense waits", () => {
  const src = `<html><head><!-- RTT ad speed-up v1 (x) --><script>pre()</script><!-- /RTT ad speed-up v1 --><script>(function(w,d){var s=1;${ADS_LOAD_OLD} if(p==='/train-museums'||p==='/christmas-events-for-kids')SLOT='7180670681';})(window,document)</script>`
    + `<!-- Rally house ad (Dec 1, 2026): x --><style>a{}</style><script src="https://rally-house-ad.billowing-wave-c5de.workers.dev/ad.js" data-after="aside.rtt-ad--ftop" defer type="d7c5-text/javascript"></script><script>keep2()</script></head>`
    + `<body><p class="xn-live" data-no-subnote><span>Live on Christmas Eve</span> <a href="#">Subscribe</a></p><p>keep</p></body></html>`;
  const o = hubAdsLean(src);
  assert.ok(!o.includes("pre()")); assert.ok(!o.includes("rally-house-ad")); assert.ok(!o.includes("Subscribe")); assert.match(o, /<p class="xn-live"[^>]*>[\s\S]*Christmas Live[\s\S]*href="\/christmas-live-around-the-world"/); assert.ok(o.includes("<p>keep</p>")); assert.ok(o.includes("<script>keep2()</script>"));
  assert.ok(o.includes(ADS_LOAD_NEW) && !o.includes(ADS_LOAD_OLD)); assert.ok(o.includes("if(p==='/train-museums')SLOT="));
  assert.equal(hubAdsLean(o), o);
});
async function page(search) {
  const dom = new JSDOM(`<!doctype html><html><head></head><body><input id="xn-q"><button data-xn-try="London">London</button><div id="xn-out"><ul class="xn-list"><li>a</li><li>b</li><li>c</li><li>d</li></ul></div><div id="xn-find"></div><script>${HUB_ADS_JS.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "")}</script></body></html>`,
    { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/christmas-events-for-kids" + (search || "") });
  const w = dom.window; w.__loads = 0; w.__push = 0; w.rttHubAdLoad = () => { w.__loads++; }; w.rttAdPush = () => { w.__push++; };
  await sleep(30);
  return w;
}
const render = (w, k) => { w.document.getElementById("xn-out").innerHTML = '<h3 class="xn-grp">x</h3><ul class="xn-list">' + "<li>e</li>".repeat(k) + "</ul>"; };
await t("first view: no ad script, no ad", async () => {
  const w = await page(); render(w, 6); await sleep(800);
  assert.equal(w.__loads, 0); assert.equal(w.document.querySelectorAll("aside.rtt-ad--feed").length, 0);
});
await t("a tap loads Google's script; results get one in-feed ad; a re-render keeps the same ad", async () => {
  const w = await page(); w.document.querySelector("[data-xn-try]").dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
  assert.equal(w.__loads, 1);
  render(w, 5); await sleep(800);
  const a = w.document.querySelectorAll("#xn-out aside.rtt-ad--feed"); assert.equal(a.length, 1); assert.equal(w.__push, 1);
  assert.equal(a[0].querySelector("ins").getAttribute("data-ad-slot"), "8923300643"); assert.equal(a[0].querySelector("ins").getAttribute("data-ad-format"), "fluid");
  assert.equal(a[0].previousElementSibling.className, "xn-list");
  // Dec 12 2026: the ad sits after every result, so no card moves when it arrives (results with more than one group)
  w.document.getElementById("xn-out").innerHTML = '<h3 class="xn-grp">x</h3><ul class="xn-list">' + "<li>e</li>".repeat(5) + '</ul><a class="xn-more">See all</a><h3 class="xn-grp">y</h3><ul class="xn-list"><li>f</li></ul><p class="xn-tail">more</p>'; await sleep(800);
  { const out = w.document.getElementById("xn-out"), ad = out.querySelectorAll("aside.rtt-ad--feed");
    assert.equal(ad.length, 1); assert.equal(out.lastElementChild, ad[0], "the ad is the last thing in the results"); assert.equal(w.__push, 1); }
  render(w, 5); await sleep(800);
  assert.equal(w.document.querySelectorAll("#xn-out aside.rtt-ad--feed").length, 1); assert.equal(w.__push, 1);   // no new request
  render(w, 2); await sleep(800);
  assert.equal(w.document.querySelectorAll("#xn-out aside.rtt-ad--feed").length, 0);   // too few results for an ad
});
await t("typing two letters counts; a shared search link counts", async () => {
  const w = await page(); const q = w.document.getElementById("xn-q"); q.value = "h"; q.dispatchEvent(new w.Event("input")); assert.equal(w.__loads, 0);
  q.value = "ho"; q.dispatchEvent(new w.Event("input")); assert.equal(w.__loads, 1);
  const w2 = await page("?q=houston"); await sleep(50); assert.equal(w2.__loads, 1);
});
await t("pass holders get none", async () => {
  const w = await page(); w.document.documentElement.classList.add("rtt-adfree"); w.document.querySelector("[data-xn-try]").dispatchEvent(new w.MouseEvent("click", { bubbles: true }));
  render(w, 6); await sleep(800); assert.equal(w.document.querySelectorAll("aside.rtt-ad--feed").length, 0);
});
// Dec 9 2026 (Matt): one in-feed ad between the night scene and the search ticket, on the first view
const HUBSRC = `<html><head></head><body><article id="rtt-christmas-events-kids"><div class="xn-night" id="xn-night"><p class="xn-live" data-no-subnote>x</p></div>\n  <div class="xn-ticket" role="search" aria-label="Find Christmas events by city, state or country" id="find"><input id="xn-q"></div><div id="xn-out"></div></article></body></html>`;
await t("top ad: placed between the night scene and the search, once, with no <ins> waiting in the page", () => {
  const o = hubAdsLean(HUBSRC);
  assert.match(o, /id="xn-night">[\s\S]*<\/div>\s*<style id="rtt-hub-top-css">[\s\S]*?<\/style><aside class="rtt-ad rtt-ad--hub" id="rtt-hub-top" aria-label="Advertisement"><p class="rtt-ad__label">Advertisement<\/p><\/aside><div class="xn-ticket"/);
  assert.equal(o.split('id="rtt-hub-top"').length, 2); assert.equal(hubAdsLean(o), o);
  assert.ok(!/<ins/.test(o.slice(0, o.indexOf('id="rtt-hub-ads"'))), "the <ins> is added when the ad is asked for");
  assert.ok(!hubAdsLean("<html><body><div class=\"xn-ticket\"></div></body></html>").includes('id="rtt-hub-top"'), "not without the night scene before the ticket");
  assert.ok(!o.includes("rtt-ad--top"), "not the class the site's 728px banner uses");
  assert.ok(o.includes("aside.rtt-ad--hub{min-height:170px}@media (min-width:760px){aside.rtt-ad--hub{min-height:130px}}"), "its space is kept on phones too (Dec 12)");
});
async function hub(setup, cls) {
  const dom = new JSDOM(hubAdsLean(HUBSRC).replace("<html>", cls ? `<html class="${cls}">` : "<html>"), { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/christmas-events-for-kids", pretendToBeVisual: true,
    beforeParse(w) { w.__loads = 0; w.__push = []; w.rttHubAdLoad = () => { w.__loads++; }; w.rttAdPush = (b) => { w.__push.push(b.id); }; w.gtag = (a, name) => { (w.__ev = w.__ev || []).push(name); }; setup && setup(w); } });
  const w = dom.window; await sleep(150);
  return w;
}
await t("top ad: filled after the page has loaded (no IntersectionObserver in this browser: at once), once", async () => {
  const w = await hub(); const b = w.document.getElementById("rtt-hub-top");
  assert.equal(w.__loads, 1, "Google's script is asked for"); assert.deepEqual(w.__push, ["rtt-hub-top"]);
  const ins = b.querySelector("ins.adsbygoogle");
  assert.ok(ins && ins.getAttribute("data-ad-slot") === "8923300643" && ins.getAttribute("data-ad-format") === "fluid" && ins.getAttribute("data-ad-layout-key") === "-hh+z+68-1u-8p" && ins.getAttribute("data-ad-client") === "ca-pub-9969492367151468");
  assert.ok(w.__ev.includes("hub_top_ad"));
  // it does not switch on the in-feed ad: the first view's list still gets none
  w.document.getElementById("xn-out").innerHTML = '<ul class="xn-list">' + "<li>e</li>".repeat(6) + "</ul>"; await sleep(800);
  assert.equal(w.document.querySelectorAll("aside.rtt-ad--feed").length, 0);
});
await t("top ad: waits until it is near the screen", async () => {
  let cb = null;
  const w = await hub((x) => { x.IntersectionObserver = function (f, o) { cb = f; x.__io = o; this.observe = () => {}; this.disconnect = () => { x.__off = 1; }; }; });
  assert.equal(w.__loads, 0); assert.ok(!w.document.querySelector("#rtt-hub-top ins")); assert.equal(w.__io.rootMargin, "600px 0px");
  cb([{ isIntersecting: false }]); assert.equal(w.__loads, 0);
  cb([{ isIntersecting: true }]); assert.equal(w.__loads, 1); assert.equal(w.__off, 1); assert.ok(w.document.querySelector("#rtt-hub-top ins"));
});
await t("top ad: never for pass holders or the kids view", async () => {
  for (const c of ["rtt-adfree", "rtt-kids-mode"]) { const w = await hub(null, c); assert.equal(w.__loads, 0, c); assert.ok(!w.document.querySelector("#rtt-hub-top ins"), c); }
  const w = await hub((x) => { x.rttAdGate = () => {}; }); assert.equal(w.__loads, 0, "the gate says no");
});
console.log(n, "hub ads tests passed");
