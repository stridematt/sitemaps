// Dec 21 2026: every page under /christmas-events/ has at least 5 Mediavine slots (src/mediavine.js, fill()).
import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { MV_JS, MV_CSS } from "../src/mediavine.js";

// jsdom has no layout: every block is as tall as its data-h, and stacked under the one before it
function layout(win) {
  const P = win.HTMLElement.prototype, kids = (e) => [...e.children];
  const h = (e) => (e.hasAttribute("data-h") ? +e.getAttribute("data-h") : kids(e).reduce((n, c) => n + h(c), 0));
  const top = (e) => { let t = 0, p = e; while (p.parentElement) { for (const s of kids(p.parentElement)) { if (s === p) break; t += h(s); } p = p.parentElement; } return t; };
  Object.defineProperty(P, "offsetHeight", { configurable: true, get() { return h(this); } });
  P.getClientRects = function () { return [{}]; };
  P.getBoundingClientRect = function () { return { top: top(this), width: 800, height: h(this) }; };
}
async function run(path, body, cls = "") {
  const dom = new JSDOM(`<!doctype html><html class="${cls}"><head>${MV_CSS}</head><body><main>${body}</main>${MV_JS}</body></html>`,
    { runScripts: "dangerously", pretendToBeVisual: true, url: "https://www.rallytakesthetrain.com" + path, beforeParse: layout });
  await new Promise((r) => dom.window.addEventListener("load", () => setTimeout(r, 1500)));
  return dom.window.document;
}
const slots = (d) => [...d.querySelectorAll("aside.mv-ad-slot")];
const AD = '<aside class="rtt-ad rtt-ad--1 rtt-as-off" aria-label="Advertisement"></aside>';
const sec = (h, t = "x") => `<section class="rvx-sec" data-h="${h}"><h2>${t}</h2></section>`;
const EVENT = `<article id="rvx"><div class="rvx-hero" data-h="976"></div>${sec(914)}${sec(848)}${sec(2415)}${AD}${sec(1054)}${sec(625)}${sec(199)}${AD}${sec(60)}${sec(432)}${sec(909)}${sec(382)}</article>`;

test("an event page with its two old slots gets at least five, none side by side or straight after the hero", async () => {
  const d = await run("/christmas-events/cookies-and-cocoa-dania-beach-fl", EVENT);
  assert.ok(slots(d).length >= 5, "slots: " + slots(d).length);
  for (const a of slots(d)) {
    assert.equal(a.parentElement.id, "rvx");
    assert.ok(!a.nextElementSibling || !a.nextElementSibling.matches("aside"));
    assert.notEqual(a.previousElementSibling.className, "rvx-hero");
  }
});
test("a city page with no events gets five between its headings, never between a heading and its text", async () => {
  const d = await run("/christmas-events/navidad-con-ninos-x", `<section class="h"><h2 data-h="130">t</h2>${'<h2 data-h="50">a</h2><p data-h="250">b</p><p data-h="250">c</p>'.repeat(8)}</section>`);
  assert.ok(slots(d).length >= 5);
  for (const a of slots(d)) assert.ok(!/^H\d$/.test(a.previousElementSibling.tagName));
});
test("a country page: slots inside its long list of regions, each in its own row", async () => {
  const d = await run("/christmas-events/navidad-con-ninos-espana", `<div class="rtt-post"><h2 data-h="50">a</h2><ul class="rtt-rcs">${'<li class="rtt-rc" data-h="200"></li>'.repeat(100)}</ul><h2 data-h="50">b</h2><p data-h="300"></p><h2 data-h="50">c</h2><p data-h="300"></p></div>`);
  assert.equal(slots(d).length, 10);
  const li = d.querySelectorAll("ul.rtt-rcs > li.rtt-mv-li > aside.mv-ad-slot");
  assert.ok(li.length >= 7); assert.equal(d.querySelectorAll("ul > aside").length, 0);
});
test("pass holders, the kids view, the organizer page and pages elsewhere are left alone", async () => {
  assert.equal(slots(await run("/christmas-events/x-fl", EVENT, "rtt-adfree")).length, 0);
  assert.equal(slots(await run("/christmas-events/x-fl", EVENT, "rtt-kids-mode")).length, 0);
  assert.equal(slots(await run("/christmas-events/organizer", EVENT)).length, 2);
  assert.equal(slots(await run("/trips/x", EVENT)).length, 2);
});
