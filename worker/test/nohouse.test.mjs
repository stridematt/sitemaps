// City guides carry no house ads (mediavine.js MV_NOHOUSE, Dec 18 2026)
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { mvInject, mvNoHouse, MV_OFF_PATHS } from "../src/mediavine.js";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const card = (i) => `<section class="rtt-pe-ride" id="ev-${i}"><h3>Event ${i}</h3></section>`;
const guide = `<html><head></head><body><main><aside class="rtt-ad rtt-ad--top rtt-ad--book"><a data-book-ad="x">Book</a></aside>${card(1)}${card(2)}${card(3)}<aside class="rtt-ad rtt-ad--mv mv-ad-slot" aria-label="Advertisement"></aside>${card(4)}<aside class="rtt-ad rtt-ad--city rtt-ad--book">Audible</aside>${card(5)}<aside class="rtt-ad rtt-ad--x"></aside><aside class="rtt-gift">Shop</aside>${card(6)}<aside class="rtt-ad rtt-ad--city rtt-ad--gg">Decor</aside><aside class="rtt-ad rtt-ad--mv mv-ad-slot"></aside>${card(7)}</main><aside class="rtt-sticky">Read my book</aside></body></html>`;

const out = mvInject(guide, "/illinois-events/chicago/best-christmas-activities");
assert.equal(out.split('id="rtt-mv-nohouse"').length, 2, "style once");
assert.equal(out.split('id="rtt-mv-nohouse-js"').length, 2, "script once");
assert.ok(out.indexOf('id="rtt-mv-nohouse"') < out.indexOf("</head>") && out.indexOf('id="rtt-mv-nohouse-js"') > out.indexOf("<body"), "style in head, script at the start of body");
assert.equal(mvNoHouse(out), out, "runs once");
// Dec 29 2026: every other page is without house ads too. Cards written in the page become Mediavine slots; none goes next to another
const ev = `<html><head></head><body><main><p id="a">x</p><section class="rvx-gift">Gift pick</section><p>y</p><aside class="rtt-ad rtt-ad--mv mv-ad-slot"></aside><aside class="rtt-ad rtt-ad--book">Book</aside><div class="rtt-house-ad">Banner</div><p>z</p></main></body></html>`;
for (const p of ["/christmas-events/the-nutcracker-chicago-il", "/blog/x"]) {
  const o = mvInject(ev, p); assert.equal(o.split('id="rtt-mv-nohouse"').length, 2, p); assert.equal(mvNoHouse(o, p), o, "runs once");
  const w = new JSDOM(o, { url: "https://www.rallytakesthetrain.com" + p, runScripts: "dangerously" }).window; await sleep(50);
  assert.deepEqual([...w.document.querySelectorAll("main > *")].map((e) => e.className || e.tagName), ["P", "rtt-ad rtt-ad--mv mv-ad-slot", "P", "rtt-ad rtt-ad--mv mv-ad-slot", "P"], p); w.close();
}
for (const p of ["/", "/ad-free", [...MV_OFF_PATHS][0]]) { const o = mvInject(ev, p); assert.ok(o.includes('id="rtt-mv-nohouse"') && !o.includes('id="rtt-mv-nohouse-js"'), p + ": hidden, no new slots"); }
// a page's own copy of the banner, and the gap it kept (Christmas Live), leave too; the styles around them stay
{ const o = mvInject(`<html><head><style>.keep{color:red}</style><script src="https://rally-house-ad.x.workers.dev/ad.js" data-after="aside.rtt-ad--top" defer></script> <style>aside.rtt-ad--top:not(.rtt-ha-in)::after{content:"";display:block;height:600px}aside.rtt-ad--top.rtt-ha-in::after{display:none}</style><style>.keep2{color:red}</style></head><body><main></main></body></html>`, "/christmas-live-around-the-world");
  assert.doesNotMatch(o, /rally-house-ad|rtt-ha-in|height:600px/); assert.ok(o.includes(".keep{") && o.includes(".keep2{")); }
// the scripts that drew them leave every page (SITE_DIET), and nothing in the Worker asks for the rally-house-ad Worker any more
{ const { siteDiet } = await import("../src/index.js");
  const inj = `<script data-cfasync="false">(function(){var p=location.pathname,d=document.documentElement;d.classList.add("rtt-ha-ftop");s.src="https://rally-house-ad.x.workers.dev/ad.js"})();</script><style>html.rtt-ha-ftop aside.rtt-ad.rtt-ad--ftop{height:0!important}</style>`
    + `<script>(function(){var m=location.pathname.match(/^\\/christmas-events\\/([^\\/]+)\\/?$/); if(!m)return;box.setAttribute('data-rtt-early','1')})();</script><script>function convertX(box){return false}</script><script>var PROMOS=[{k:'book'}]</script><style>.rtt-house:hover .g{color:red}</style><script>var KEEP=1</script>`;
  for (const p of ["/dogs-on-trains", "/museums/steamtown", "/christmas-events/the-nutcracker-chicago-il", "/blog/x", "/"]) {
    const o = siteDiet(`<html><head>${inj}</head><body><main><p>x</p></main></body></html>`, p);
    assert.ok(o.includes("var KEEP=1"), p); assert.doesNotMatch(o, /rally-house-ad|rtt-ha-ftop|convertX|data-rtt-early|PROMOS|rtt-house:hover/, p);
  } }
console.log("ok inject");

const dom = new JSDOM(out, { url: "https://www.rallytakesthetrain.com/illinois-events/chicago/best-christmas-activities", runScripts: "dangerously", pretendToBeVisual: true });
const d = dom.window.document;
await sleep(80);
// a house card added later by the site's own code is handled too (here it sits next to a Mediavine slot, so it just goes)
const late = d.createElement("aside"); late.className = "rtt-ad rtt-ad--city rtt-ad--book"; late.textContent = "Kindle"; d.getElementById("ev-6").after(late);
await sleep(80);
const kinds = [...d.querySelectorAll("main > *")].map((e) => e.tagName === "SECTION" ? "card" : e.className);
assert.equal(d.querySelectorAll("aside.rtt-ad--book,aside.rtt-ad--gg,aside.rtt-ad--x,aside.rtt-gift,aside.rtt-sticky").length, 0, "no house ads left");
assert.deepEqual(kinds, ["rtt-ad rtt-ad--mv mv-ad-slot", "card", "card", "card", "rtt-ad rtt-ad--mv mv-ad-slot", "card", "rtt-ad rtt-ad--mv mv-ad-slot", "card", "card", "rtt-ad rtt-ad--mv mv-ad-slot", "card"], JSON.stringify(kinds));
console.log("ok swap", JSON.stringify(kinds));
dom.window.close();
