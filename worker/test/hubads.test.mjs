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
console.log(n, "hub ads tests passed");
