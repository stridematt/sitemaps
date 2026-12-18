// City guides carry no house ads (mediavine.js MV_NOHOUSE, Dec 18 2026)
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { mvInject, mvNoHouse } from "../src/mediavine.js";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const card = (i) => `<section class="rtt-pe-ride" id="ev-${i}"><h3>Event ${i}</h3></section>`;
const guide = `<html><head></head><body><main><aside class="rtt-ad rtt-ad--top rtt-ad--book"><a data-book-ad="x">Book</a></aside>${card(1)}${card(2)}${card(3)}<aside class="rtt-ad rtt-ad--mv mv-ad-slot" aria-label="Advertisement"></aside>${card(4)}<aside class="rtt-ad rtt-ad--city rtt-ad--book">Audible</aside>${card(5)}<aside class="rtt-ad rtt-ad--x"></aside><aside class="rtt-gift">Shop</aside>${card(6)}<aside class="rtt-ad rtt-ad--city rtt-ad--gg">Decor</aside><aside class="rtt-ad rtt-ad--mv mv-ad-slot"></aside>${card(7)}</main><aside class="rtt-sticky">Read my book</aside></body></html>`;

const out = mvInject(guide, "/illinois-events/chicago/best-christmas-activities");
assert.equal(out.split('id="rtt-mv-nohouse"').length, 2, "style once");
assert.equal(out.split('id="rtt-mv-nohouse-js"').length, 2, "script once");
assert.ok(out.indexOf('id="rtt-mv-nohouse"') < out.indexOf("</head>") && out.indexOf('id="rtt-mv-nohouse-js"') > out.indexOf("<body"), "style in head, script at the start of body");
assert.equal(mvNoHouse(out), out, "runs once");
const ev = `<html><head></head><body><main><aside class="rtt-ad rtt-ad--top rtt-ad--book">Book</aside></main></body></html>`;
assert.ok(!mvInject(ev, "/christmas-events/the-nutcracker-chicago-il").includes("rtt-mv-nohouse"), "event pages keep house ads");
assert.ok(!mvInject(ev, "/blog/x").includes("rtt-mv-nohouse"), "other pages keep house ads");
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
