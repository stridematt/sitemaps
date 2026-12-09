// One in-feed ad spot in a page's HTML (adspot.js, Dec 9 2026)
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { adSpot } from "../src/adspot.js";
let n = 0; const t = async (name, fn) => { await fn(); n++; console.log("ok", name); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const SPOT = adSpot({ id: "rtt-tr-ad", cls: "rtt-ad--trh", css: "margin:24px 0 0", event: "trains_top_ad" });
const open = async (cls, setup) => {
  const dom = new JSDOM(`<html${cls ? ` class="${cls}"` : ""}><head></head><body><div class="xn-ticket"></div>${SPOT}<section id="xm-results"></section></body></html>`, { runScripts: "dangerously", url: "https://www.rallytakesthetrain.com/christmas-train-rides", pretendToBeVisual: true,
    beforeParse(w) { w.__push = []; w.rttAdPush = (b) => w.__push.push(b.id); w.gtag = (a, name) => (w.__ev = w.__ev || []).push(name); setup && setup(w); } });
  await sleep(150); return dom.window;
};
await t("the spot: a label and room in the page, styles with it, no <ins> waiting", () => {
  assert.match(SPOT, /^<style id="rtt-tr-ad-css">aside\.rtt-ad--trh\{display:block;box-sizing:border-box;min-height:120px;text-align:left;margin:24px 0 0\}/);
  assert.ok(!/<ins/.test(SPOT.replace(/<script[\s\S]*?<\/script>/g, "")));
  assert.match(SPOT, /aside\.rtt-ad--trh:has\(ins\[data-ad-status="unfilled"\]\),html\.rtt-adfree aside\.rtt-ad--trh,html\.rtt-kids-mode aside\.rtt-ad--trh,aside\.rtt-ad--trh\[hidden\]\{display:none!important\}/);
});
await t("asked for after the page has loaded, once, with the in-feed unit; Google's script is added if it is not there", async () => {
  const w = await open(); const ins = w.document.querySelector("#rtt-tr-ad ins.adsbygoogle");
  assert.ok(ins && ins.getAttribute("data-ad-slot") === "8923300643" && ins.getAttribute("data-ad-format") === "fluid" && ins.getAttribute("data-ad-layout-key") === "-hh+z+68-1u-8p" && ins.getAttribute("data-ad-client") === "ca-pub-9969492367151468");
  assert.deepEqual(w.__push, ["rtt-tr-ad"]); assert.deepEqual(w.__ev, ["trains_top_ad"]);
  assert.equal(w.document.querySelectorAll('script[src*="adsbygoogle.js?client=ca-pub-9969492367151468"]').length, 1);
});
await t("waits until the spot is near the screen", async () => {
  let cb = null; const w = await open("", (x) => { x.IntersectionObserver = function (f, o) { cb = f; x.__io = o; this.observe = () => {}; this.disconnect = () => { x.__off = 1; }; }; });
  assert.ok(!w.document.querySelector("#rtt-tr-ad ins")); assert.equal(w.__io.rootMargin, "600px 0px");
  cb([{ isIntersecting: false }]); assert.ok(!w.document.querySelector("#rtt-tr-ad ins"));
  cb([{ isIntersecting: true }]); assert.ok(w.document.querySelector("#rtt-tr-ad ins")); assert.equal(w.__off, 1);
});
await t("never for pass holders or the kids view, or when the site's ad gate says no", async () => {
  for (const c of ["rtt-adfree", "rtt-kids-mode"]) { const w = await open(c); assert.ok(!w.document.querySelector("#rtt-tr-ad ins"), c); assert.deepEqual(w.__push, []); }
  const w = await open("", (x) => { x.rttAdGate = () => {}; }); assert.ok(!w.document.querySelector("#rtt-tr-ad ins"));
});
await t("Google's script never reaches the spot (an ad blocker): the room is given back", async () => {
  const w = await open("", (x) => { const st = x.setTimeout; x.setTimeout = (f, ms) => st(f, ms === 9000 ? 60 : ms); });
  await sleep(120); assert.equal(w.document.getElementById("rtt-tr-ad").hidden, true);
});
console.log(n, "ad spot tests passed");
